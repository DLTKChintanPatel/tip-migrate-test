// LINT_TAG 7037E5FA7943801E105CBB3D9678E448DB8A9176185EBEF0C0B02A764DD81089
'use strict';
import ChProcessReportTypeController from './chProcessReportType.controller'

class ChProcessReportTypeStateController extends ChProcessReportTypeController {
    constructor(dataService, chProcessReportTypeDomain, chProcessReportTypeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('chProcessReportType', chProcessReportTypeService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default ChProcessReportTypeStateController;
