// LINT_TAG 70983EC61AD1885225C2C267B9564049C240191773B3CA93D4020BB9D491BA09
'use strict';
import cloneDataController from '../cloneData.controller';
class importDataController extends cloneDataController {
    constructor(importDataService, dataService, $state, clonedatadomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('importData', dataService, clonedatadomain, importDataService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = clonedatadomain;
        this.importDataService = importDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.disableOK = false;

        this.importRequestData = {};
    }

    clearImportRequestData(){
        this.disableOK = false;
        this.importRequestData = {};
    }

    importData() {
        this.disableOK = true;
        this.importStartMessage = this.vari[0].IMPORT_START_MESSAGE;
        angular.element("#importStartModal").modal("show");
        this.importRequestData.fileLocation = this.importRequestData.fileLocation.replace(/\\/g, "\\\\");
        let params = {
            connectionName: this.importRequestData.connectionName,
            fieldValue: this.importRequestData.fieldValue,
            fileLocation: this.importRequestData.fileLocation
        };
        this.importDataService.cloneDataImport(params);
    }

}

export default importDataController;