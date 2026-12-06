import type { Channel, VersionArtifacts } from './types.ts';

function projectDir(major: number, channel: Channel): string {
  return channel === 'prerelease'
    ? `NSIS%20${major}%20Pre-release`
    : `NSIS%20${major}`;
}

export function fileUrl(
  version: string,
  major: number,
  channel: Channel,
  filename: string,
): string {
  return `https://downloads.sourceforge.net/project/nsis/${projectDir(major, channel)}/${version}/${filename}`;
}

// Candidate filenames per artifact; the first one SourceForge serves wins.
export const ARTIFACT_FILES: Record<
  keyof VersionArtifacts,
  (version: string) => string[]
> = {
  zip: (v) => [`nsis-${v}.zip`],
  sourceTarball: (v) => [`nsis-${v}-src.tar.bz2`],
  // 2.08–2.11 shipped the installer without the -setup suffix
  installer: (v) => [`nsis-${v}-setup.exe`, `nsis-${v}.exe`],
  logZip: (v) => [`nsis-${v}-log.zip`],
  strlen8192Zip: (v) => [`nsis-${v}-strlen_8192.zip`],
};

export function rssUrl(major: number, channel: Channel): string {
  const path = channel === 'prerelease'
    ? `/NSIS ${major} Pre-release`
    : `/NSIS ${major}`;
  return `https://sourceforge.net/projects/nsis/rss?path=${encodeURIComponent(path)}`;
}
