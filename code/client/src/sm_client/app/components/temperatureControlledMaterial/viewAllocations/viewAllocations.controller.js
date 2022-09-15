// LINT_TAG AE223175AC91803A7093DA062F55253EEDA13462FAFD0BE295905AE4E2D15FEE
'use strict';
import $log from 'hlog';
import JsBarcode from 'jsbarcode';
import ComponentController from './../../components.controller';
import { downloadFileFromServer } from "../../common/downloadFile/downloadFile.controller";

class ViewAllocationsController extends ComponentController {
    constructor ( name, dataService, viewAllocationsDomain, viewAllocationsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, viewAllocationsDomain );
        this.domain = viewAllocationsDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.viewAllocationsService = viewAllocationsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.getPwAdmin();
        this.timeout = $timeout;
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("ViewAllocationsController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.screenIsViewOnly = true;
        if (this.userData.menuAccessMap.TCMfrmViewAllocations998 && this.userData.menuAccessMap.TCMfrmViewAllocations998.accessType == 'E') {
            this.screenIsViewOnly = false;
        }
    }

    prevRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.viewAllocationsListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.viewAllocationsListGridData && this.domain.viewAllocationsListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.viewAllocationsListGridData.length - 1;
            this.setRecord(this.domain.viewAllocationsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.viewAllocationsListGridData && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.viewAllocationsListGridData && this.domain.currentRecordIndex < ( this.domain.viewAllocationsListGridData.length - 1 ) ) ? true : false;
    }

    getPwAdmin(e) {
        const self = this;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'TCM'
        };

        this.dataService.getModuleSetupData(params)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.pwAdmin = data.data.tcmPwadmin;
                    self.timeout(() => {
                        e.component.option({
                            "disabled": !self.domain.pwAdmin.conditionalFormattingAllowance
                        });
                    }, 0);
                }
            });
    }

    prepareParamsForLabel() {
        let parentWorkOrderList = [];
        for (let index = 0 ; index < this.domain.currentSelectedRecordList.length ; index++) {
            if (this.domain.currentSelectedRecordList[index].workOrder != null) {
                parentWorkOrderList.push(this.domain.currentSelectedRecordList[index].workOrder);
            }
        }
        if (parentWorkOrderList != null) {
            let screenName = "viewAllocation";
            let params = {
                "parentWorkOrderList": parentWorkOrderList,
                "screenName":          screenName,
                "rStatus":             "A"
            };
            return params;
        } else {
            return null;
        }
    }

    printMultipleLabel() {
        if (this.domain.currentSelectedRecordList && this.domain.currentSelectedRecordList.length) {
            let params = this.prepareParamsForLabel();
            if (params) {
                return downloadFileFromServer('PUT', 'label/printViewAllocationsLabel', params);
            }
        }
    }

    allowViewOverride() {
        return this.domain.viewAllocationsListGridData && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.imMaterialAllocationPk;
    }

    showViewOverrideList() {
        this.segmentScope.$broadcast('VIEW_OVERRIDE');
    }
}

export default ViewAllocationsController;
