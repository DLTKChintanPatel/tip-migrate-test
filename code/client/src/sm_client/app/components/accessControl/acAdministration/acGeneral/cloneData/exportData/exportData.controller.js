// LINT_TAG D93B6D98417DC39F74403A01074A342BFFD66D27C57D866A2F2579852899E459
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