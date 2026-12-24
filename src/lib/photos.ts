// Many of the community photos carry a sponsor logo baked into one corner. When a card crops such a
// photo, anchor the crop to that corner so the logo stays whole instead of being sliced by the edge.
const logoCorners: Record<string, string> = {
  adventist: 'right bottom',
  'canary-center': 'right bottom',
  'caaray-cove-01': 'right bottom',
  'food-drive': 'right bottom',
  netaid: 'right bottom',
  sjgp: 'right bottom',
  'tour-guide': 'right bottom',
  'vision-clinic': 'right bottom',
  boca: 'left bottom',
  'canary-challenge': 'left bottom',
  'cancer-conference': 'left bottom',
  catholic: 'left bottom',
  'dolla-dive': 'left bottom',
  'hol-chan': 'left bottom',
  'canary-foundation': 'center bottom',
};

/**
 * Inline style for a cropped photo. The hover zoom grows from the same corner, so the logo is not
 * pushed out of the frame. Returns undefined for photos without a logo.
 */
export const photoCropStyle = (path: string): string | undefined => {
  const stem = path.split('/').pop()?.replace(/(-\d+x\d+)?\.\w+$/, '') ?? '';
  const corner = logoCorners[stem];
  return corner ? `object-position: ${corner}; transform-origin: ${corner}` : undefined;
};
