/**
 * Type-safe interface for Category Code query data
 *
 * Note: Tri-state checkboxes use `boolean | undefined` instead of `boolean | null`
 * because DevExtreme's triStateCheckBoxToggled function uses `undefined` for the
 * indeterminate state.
 */
export interface CategoryCodeQueryData {
    /** Category code value */
    category: string | null;

    /** Category description */
    categoryDesc: string | null;

    /** Include child business units */
    usingChildren: boolean;

    /** Applies to CA module (tri-state: undefined=indeterminate, true=checked, false=unchecked) */
    appliesToCa: boolean | undefined;

    /** Applies to APQ module (tri-state) */
    appliesToApq: boolean | undefined;

    /** Applies to FME module (tri-state) */
    appliesToFme: boolean | undefined;

    /** Applies to RSK module (tri-state) */
    appliesToRsk: boolean | undefined;

    /** Applies to CM module (tri-state) */
    appliesToCm: boolean | undefined;

    /** Applies to SFE module (tri-state) */
    appliesToSfe: boolean | undefined;
}
