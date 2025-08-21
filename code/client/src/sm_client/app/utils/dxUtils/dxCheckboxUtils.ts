// TODO: Fix hlog import - import $log from "hlog";// TODO: Replace with proper logging service
// TODO: Fix hlog declaration removed
import { isNullOrUndefined } from '../objectUtils';
import * as lodash from "lodash";

/**
         * Based on DevExtreme example to handle Tristate Checkbox from
         * https://supportcenter.devexpress.com/ticket/details/t482022/define-checkbox-with-three-state
         *
         * @param {*} e - value changed event
         */
 export function triStateCheckBoxToggled(e: any, shouldSkipUndefined?: boolean): void {
    // TODO: Fix hlog usage - $log.info(e);
    if (e.component.skipOnValueChanged) {
        e.component.skipOnValueChanged = false;
    } else if (!shouldSkipUndefined && (e.component.setUndefinedNextTime || e.previousValue == false)) {
        e.component.setUndefinedNextTime = false;
        e.component.skipOnValueChanged = true;
        e.component.option("value", undefined);
    } else if (e.value == false) {
        e.component.setUndefinedNextTime = true;
    }
}

/** 
 * Prepares tristate checkbox values to 
 * "T" if true, 
 * "F" is false,
 * null if undefined
 */
export function prepareCheckboxParams(dataSource: any, fieldName: string): string | null {
  return !isNullOrUndefined(dataSource[fieldName])
  ? (lodash.isString(dataSource[fieldName])
          ? dataSource[fieldName] : (dataSource[fieldName] == true ? "T" : "F") )
  : null
}