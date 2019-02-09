// LINT_TAG D2119A5B731714097FF0B370E9DEEF92BCAFD98708218B0DB6C4F67BC28A23E0
'use strict';
import cloneDataController from '../cloneData.controller';
class exportDataController extends cloneDataController {
    constructor(exportDataService, dataService, $state, clonedatadomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('exportData', dataService, clonedatadomain, exportDataService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = clonedatadomain;
        this.exportDataService = exportDataService;
        this.userData = this.dataService.getUser().getUserData();

        this.fieldName = ["BUSINESS_UNIT"];
        this.exportRequestData = {};
        this.exportRequestData.fieldName = "BUSINESS_UNIT";

    }

    clearExportRequestData(){
        this.exportRequestData = {};
        this.exportRequestData.fieldName = "BUSINESS_UNIT";
    }

    exportData() {
        let params = {
            connectionName: this.exportRequestData.connectionName,
            fieldName: this.exportRequestData.fieldName,
            fieldValue: this.exportRequestData.fieldValue
        };
        this.exportDataService.cloneDataExport(params);
    }

}

export default exportDataController;