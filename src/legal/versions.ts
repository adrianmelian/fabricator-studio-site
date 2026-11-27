// The version registry for the licence agreements (2026-11-26).
//
// Every version a customer has accepted stays reachable at <base>v<version>/, rendered from
// its own frozen file in this folder (armature-eula-v1.0.md and so on). Those files are the
// texts of record for accepted versions: never edit one. A new version gets a new file and a
// new entry here, and `current` moves to it.
//
// The current page (<base>) still renders the unversioned file (armature-eula.md,
// pipeline-eula.md). The current page lists every archived version except the current one,
// and each archive page names the current one, both from this file, so moving `current` is
// the only edit those lines need.

export interface LegalVersion {
  version: string;
  // As the page states it: "Version <version>, effective <effective>."
  effective: string;
}

export interface LegalDoc {
  // The archive page's middle sentence for a version that is no longer current: what that
  // version still governs. Pipeline's points at section 22, which is where the agreement
  // itself says how an earlier version keeps applying.
  continues: string;
  base: string;
  current: string;
  archived: LegalVersion[];
}

export const ARMATURE_EULA: LegalDoc = {
  continues: 'It continues to govern the versions of Armature you accepted it with.',
  base: '/armature/eula/',
  current: '1.2',
  archived: [
    // Live 2026-07-30 to 2026-09-02, site commit 693d7c8. Byte-identical to
    // Armature/App/2026-07-30_armature-launch-dispatch/EULA-FINAL-v1.0.md.
    { version: '1.0', effective: '1 August 2026' },
    { version: '1.1', effective: '2 September 2026' },
    { version: '1.2', effective: '26 November 2026' },
  ],
};

export const PIPELINE_EULA: LegalDoc = {
  continues:
    'It continues to govern the versions of the Studio Pipeline, and the subscriptions, accepted under it, as section 22 of the current version explains.',
  base: '/tools/eula/',
  current: '2.1',
  archived: [
    // The text as it stood at the close of 2.0 (last edited 0fa18ae, 2026-09-03). Versions of
    // the toolset before 2.0 were under the Business Source License 1.1, whose text the site
    // never carried; it lived in the toolset repository.
    { version: '2.0', effective: 'on the release of Studio Pipeline 2.0' },
    { version: '2.1', effective: '26 November 2026' },
  ],
};

export const archiveHref = (doc: LegalDoc, version: string) => `${doc.base}v${version}/`;

export const earlierVersions = (doc: LegalDoc) =>
  doc.archived.filter((a) => a.version !== doc.current);
