// LINT_TAG 1695383A97089F7273BB1CB542FB63ADB96A6A8AE685564B10F5F647320B8F66
'use strict';
import $log from 'hlog';
import ApqProcessReportTypeController from '../apqProcessReportType.controller';

class ApqProcessReportTypeGeneralController extends ApqProcessReportTypeController {
    constructor(apqProcessReportTypeGeneralService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, apqProcessReportTypeService, messageDialogBoxService) {
        super("apqProcessReportTypeGeneral", apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.apqProcessReportTypeGeneralService = apqProcessReportTypeGeneralService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let goingToState = super.getGoingToState();
                if (this.domain.recordEdited && (goingToState.includes("app.apqprocessreporttype.apqprocessreporttypelist") || !goingToState.includes("app.apqprocessreporttype"))) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            }
        }
        return doLogout;
    }
}

export default ApqProcessReportTypeGeneralController;