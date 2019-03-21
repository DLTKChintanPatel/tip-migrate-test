// LINT_TAG B0C01D939C9DB2B12A961142FE54B5F08C748292BC1A1F25C8C37A7C0C408781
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
        if (this.exportRequestData.fieldName == null){
            this.exportStartMessage = this.vari[0].ENTER_FIELD_NAME;
            angular.element("#exportStartModal").modal("show"); 
        } else {
            if (this.exportRequestData.fieldValue == null){
                this.exportStartMessage = this.vari[0].ENTER_FIELD_VALUE;
                angular.element("#exportStartModal").modal("show"); 
            } else {
                if (this.exportRequestData.fileLocation == null){
                    this.exportStartMessage = this.vari[0].ENTER_FILE_LOCATION;
                    angular.element("#exportStartModal").modal("show");
                } else {
                    this.disableOK = true;
                    this.exportStartMessage = this.vari[0].EXPORT_START_MESSAGE;
                    angular.element("#exportStartModal").modal("show"); 
                    this.exportRequestData.fileLocation = this.exportRequestData.fileLocation.replace(/\\/g, "\\\\");
                    let params = {
                        connectionName: this.exportRequestData.connectionName,
                        fieldName: this.exportRequestData.fieldName,
                        fieldValue: this.exportRequestData.fieldValue,
                        startingTableName: this.exportRequestData.startingTableName,
                        fileLocation: this.exportRequestData.fileLocation
                    };
                    this.exportDataService.cloneDataExport(params);
                }
            }
        }
        
    }

}

export default exportDataController;