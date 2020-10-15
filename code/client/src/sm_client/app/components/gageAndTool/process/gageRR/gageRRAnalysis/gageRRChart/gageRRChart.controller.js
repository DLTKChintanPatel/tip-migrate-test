// LINT_TAG D345542152B289922CF63D9583EA14151864D0BFDEC409F4B9833F15E97692EF
'use strict';
import $log from 'hlog';
import GageRRController from '../../gageRR.controller';

class GageRRChartController extends GageRRController {
    constructor(gageRRChartService, dataService, $state, gagerrdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('gageRRChart', dataService, gagerrdomain, gageRRChartService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.domain.dataChanged && !super.getGoingToState().includes("gagerr")) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default GageRRChartController;
