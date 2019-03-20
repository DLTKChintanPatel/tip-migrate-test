// LINT_TAG F34EFD1CCC9CE65BAFD1F01FCB6F788DC89593684631B5F002A6D11CF978EFCD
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
        if (this.importRequestData.fieldValue == null){
            this.importStartMessage = this.vari[0].ENTER_NEW_BUSINESS_UNIT;
            angular.element("#importStartModal").modal("show"); 
        } else {
            if (this.importRequestData.fileLocation == null){
                this.importStartMessage = this.vari[0].ENTER_FILE_LOCATION;
                angular.element("#importStartModal").modal("show");
            } else {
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
    }
}

export default importDataController;