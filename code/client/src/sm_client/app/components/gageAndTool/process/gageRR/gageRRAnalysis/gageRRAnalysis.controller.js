// LINT_TAG 7BDFFEE6D1C4FF7BBC32ACFF6E13CF6E5E96447D470C2B7932C412AD8762593A
'use strict';
import $log from 'hlog';
import GageRRController from '../gageRR.controller';

class GageRRAnalysisController extends GageRRController {
    constructor(gageRRAnalysisService, dataService, $state, gagerrdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('gageRRAnalysis', dataService, gagerrdomain, gageRRAnalysisService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.gageRRAnalysisService = gageRRAnalysisService;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.domain.dataChanged && !super.getGoingToState().includes("gagerranalysis")) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

}

export default GageRRAnalysisController;
