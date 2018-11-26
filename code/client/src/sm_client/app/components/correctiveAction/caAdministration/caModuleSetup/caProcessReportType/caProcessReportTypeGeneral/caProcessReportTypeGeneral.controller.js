// LINT_TAG C23021AFE50ED80EC6554DC1133DDEBE76D7834FE8105466A6C100352B1AD390
'use strict';
import $log from 'hlog';
import CaProcessReportTypeController from '../caProcessReportType.controller'

class CaProcessReportTypeGeneralController extends CaProcessReportTypeController {
    constructor(caProcessReportTypeGeneralService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, caProcessReportTypeService, messageDialogBoxService) {
        super("caProcessReportTypeGeneral", caProcessReportTypeService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caProcessReportTypeGeneralService = caProcessReportTypeGeneralService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let goingToState = super.getGoingToState();
                if (this.domain.recordEdited && goingToState.includes("app.caprocessreporttype.caprocessreporttypelist")) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CaProcessReportTypeGeneralController;