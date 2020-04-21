// LINT_TAG ED71795AA9D5524216F8C5655AF6EBBCE780BE9F4B02CF989B8D82687DC5FDD7
'use strict';
import $log from 'hlog';

class TipQaUiController {
    constructor ( $stateParams, $state, $q, $scope ) {
        this.name = 'tipqaUi';
    }

    checkBoxToggled (e) {
        $log.info(e);
        if (e.value == undefined || !e.event) {
            /**
             * Return - in this case, else we get into a loop
             *  and go out of stack.
             */
            return;
        }
        if (e.previousValue) {
            /** Handles the case when the previous value is true */
            $("#" + e.element.context.id).dxCheckBox({
                "value": false
            });
        } else {
            if (e.previousValue === false) {
                /** Handles the case when the previous value is defined and is false */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": undefined
                });
            } else {
                /** Handles the case when the previous value is undefined */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": true
                });
            }
        }
        if (this.element.ngChangeEvent) {
            this.element.ngChangeEvent(this.element.bindValue, this.element.id);
        }
    }
}

export default TipQaUiController;