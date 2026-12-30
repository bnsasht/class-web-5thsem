import { SetMetadata } from '@nestjs/common';

// The name of the label. The guard uses the same constant to look for it.
export const IS_PUBLIC_KEY = 'isPublic';

// @Public() sticks a label on a route: "no login needed".
// Today nobody reads the label, so it changes nothing yet. In a later lesson
// a guard closes every route and lets only the labelled ones stay open.
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);