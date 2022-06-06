import $log from 'hlog';

/**
         * Based on DevExtreme example to handle Tristate Checkbox from
         * https://supportcenter.devexpress.com/ticket/details/t482022/define-checkbox-with-three-state
         *
         * @param {*} e - value changed event
         */
 export function triStateCheckBoxToggled(e: any): void {
    $log.info(e);
    if (e.component.skipOnValueChanged) {
        e.component.skipOnValueChanged = false;
      return;
    }
    if (e.component.setUndefinedNextTime || e.previousValue == false) {
        e.component.setUndefinedNextTime = false;
      e.component.skipOnValueChanged = true;
      e.component.option("value", undefined);
      return;
    }
      if (e.value == false) {
        e.component.setUndefinedNextTime = true;
    }
}