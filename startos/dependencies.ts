import { ExtendedVersion, T, VersionRange } from '@start9labs/start-sdk'
import { storeJson, type StoreShape } from './fileModels/store.json'
import { i18n } from './i18n'
import {
  filebrowserDescription,
  nextexplorerDescription,
} from './manifest/i18n'
import { sdk } from './sdk'

const usesNextexplorer = (s: StoreShape) =>
  s.consumeSource === 'nextexplorer' || s.storageSource === 'nextexplorer'

const filebrowser = sdk.Dependency.optional('filebrowser', {
  description: filebrowserDescription,
  metadata: {
    title: 'FileBrowser Quantum',
    icon: 'https://raw.githubusercontent.com/Start9Labs/filebrowser-quantum-startos/e936a6c85a97b930b43cad5e9c0dd4898a2df567/icon.svg',
  },
  versionRange: '>=#quantum:2.0.2-stable:3',
  kind: 'exists',
  enabled: async ({ effects }) =>
    (await storeJson
      .read(
        (s) =>
          s.consumeSource === 'filebrowser' ||
          s.storageSource === 'filebrowser',
      )
      .const(effects)) === true,
})

const nextexplorer = sdk.Dependency.optional('nextexplorer', {
  description: nextexplorerDescription,
  metadata: {
    title: 'NextExplorer',
    icon: 'https://raw.githubusercontent.com/Start9Labs/nextexplorer-startos/c0539454628fffa7873841cbd286b20174acd33b/icon.svg',
  },
  versionRange: '>=3.1.0:2 && <4.0.0:0',
  kind: 'exists',
  enabled: async ({ effects }) =>
    (await storeJson.read(usesNextexplorer).const(effects)) === true,
})

export const dependencies = sdk.Dependencies.of()
  .addDependency(filebrowser)
  .addDependency(nextexplorer)

const filebrowserRange = VersionRange.parse(filebrowser.base.versionRange)

export async function requireFilebrowserCopyTarget(effects: T.Effects) {
  const manifest = await sdk.getServiceManifest(effects, filebrowser.id).once()
  if (!manifest) throw new Error(i18n('Install FileBrowser Quantum first'))
  const versions = [manifest.version, ...(manifest.satisfies ?? [])]
  if (
    !filebrowserRange.satisfiedByRelease(versions.map(ExtendedVersion.parse))
  ) {
    throw new Error(
      i18n(
        'Update or switch to a supported version of FileBrowser Quantum first.',
      ),
    )
  }
}

// The provisional declaration must preserve dependencies for the saved folders.
export async function withNextexplorerLocation<R>(
  effects: T.Effects,
  location: string,
  save: () => Promise<R>,
): Promise<R> {
  if (!(await sdk.getInstalledPackages(effects)).includes(nextexplorer.id)) {
    throw new Error(i18n('Install NextExplorer first'))
  }
  const declared = await effects.getDependencies()
  const provisional = !declared.some(({ id }) => id === nextexplorer.id)
  try {
    if (provisional) {
      await effects.setDependencies({
        dependencies: [...declared, await nextexplorer.requirement(effects)],
      })
    }
    await sdk.action.run({
      effects,
      packageId: nextexplorer.id,
      actionId: 'add-location',
      input: () => ({ name: location }),
    })
    return await save()
  } catch (error) {
    if (provisional) {
      try {
        if (!(await storeJson.read(usesNextexplorer).once())) {
          const current = await effects.getDependencies()
          await effects.setDependencies({
            dependencies: current.filter(({ id }) => id !== nextexplorer.id),
          })
        }
      } catch (restoreError) {
        console.warn(
          'Could not remove the provisional NextExplorer dependency:',
          restoreError,
        )
      }
    }
    throw error
  }
}
