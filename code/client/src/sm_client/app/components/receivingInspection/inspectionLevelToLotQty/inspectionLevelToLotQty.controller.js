// LINT_TAG C412646712E3D784902F3F75B8F55FB4530BC4EAF4B8D440725F6CB3438E68B2
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class InspectionLevelToLotQtyController extends ComponentController {
    constructor(name, riinspectionLevelToLotQtyService, dataService, $state, riinspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = riinspectionLevelToLotQtyDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.inspectionLevelToLotQtyService = riinspectionLevelToLotQtyService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("InspectionLevelToLotQty tip:logout");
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
        this.validateUnAuthorizedAccess("MDfrmInspLevelToLotQty953", "NOT_AUTHORIZED");
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('INSPECTION_LEVEL_RECORD_CHANGED');
    }

    firstRecord() {
        if (this.domain.inspectionLevelGridData && this.domain.inspectionLevelGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.inspectionLevelGridData[this.domain.currentRecordIndex]);
        }
    }

    prevRecord() {
        if (this.domain.inspectionLevelGridData && this.domain.inspectionLevelGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.inspectionLevelGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.inspectionLevelGridData && this.domain.inspectionLevelGridData.length > 1 && this.domain.currentRecordIndex < this.domain.inspectionLevelGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.inspectionLevelGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.inspectionLevelGridData && this.domain.inspectionLevelGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.inspectionLevelGridData.length - 1;
            this.setRecord(this.domain.inspectionLevelGridData[this.domain.currentRecordIndex]);
        }
    }

    loadInspectionLevelList() {
        const params = {
            "businessUnit": this.userData.businessUnit
        };

        return this.dataService.getInspectionLevelListForCodeMaintenance(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.inspectionLevelGridData = data.data.inspectionLevelList;
                if (this.domain.inspectionLevelGridData.length) {
                    this.domain.currentSelectedRecord = this.domain.inspectionLevelGridData[0];
                }
                this.Scope.$broadcast('UPDATED_INSPECTION_LEVEL_LIST');
            }
        });
    }
}

export default InspectionLevelToLotQtyController;