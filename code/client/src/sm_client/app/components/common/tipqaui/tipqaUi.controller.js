// LINT_TAG 2772369C3BB93B88B674CAAEE09E3DE82D3D39593D58C113D2694CEE4461B1D9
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
        let element = this.$parent.vm.element;
        if (element.ngChangeEvent) {
            element.ngChangeEvent(element.bindValue, element.id);
        }
    }
}

export default TipQaUiController;