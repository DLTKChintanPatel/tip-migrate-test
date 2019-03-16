// LINT_TAG 7E88B716241F10C3738DB564F2EC3649A8E357229B79B8467C04DBD4B3AFA740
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
        this.disableOK = false;

        this.fieldName = ["BUSINESS_UNIT"];
        this.exportRequestData = {};
        this.exportRequestData.fieldName = "BUSINESS_UNIT";

    }

    clearExportRequestData(){
        this.exportRequestData = {};
        this.disableOK = false;
        this.exportRequestData.fieldName = "BUSINESS_UNIT";
    }

    exportData() {
        this.disableOK = true;
        this.exportStartMessage = this.vari[0].EXPORT_START_MESSAGE;
        angular.element("#exportStartModal").modal("show"); 
        let params = {
            connectionName: this.exportRequestData.connectionName,
            fieldName: this.exportRequestData.fieldName,
            fieldValue: this.exportRequestData.fieldValue,
            startingTableName: this.exportRequestData.startingTableName
        };
        this.exportDataService.cloneDataExport(params);
    }

}

export default exportDataController;