// LINT_TAG D5EB78279F3F871371BB6873A973CD92D490A2060D245CF5D945E41B1EBE85A7
'use strict';
import $log from 'hlog';

class AdminUIDrawerController {
    constructor($stateParams, $state, $q, $scope) {
        this.name = 'adminUiDrawer';
    }

    handleClicked(showPanel) {
        if (this.onHandleClicked) {
            this.onHandleClicked({ "showPanel": showPanel });
        }
    }
}

export default AdminUIDrawerController;