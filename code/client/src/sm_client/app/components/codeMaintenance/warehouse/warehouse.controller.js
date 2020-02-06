// LINT_TAG 9674C42D450A5D5B36C2953A519A969680A4C1D39BC598F8D21C125BFE472E85
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class WarehouseController extends ComponentController {
    constructor(name, warehouseService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = warehouseDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.warehouseService = warehouseService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        if (!this.$state.previousState.name.includes("app.codemaintenance.warehouse")) {
            this.domain.clear();
        }

        this.readOnly = this.userData.menuAccessMap.MDfrmWarehouse953.accessType == 'E' ? false : true;
        this.showPartNumberRelation = (this.userData.businessUnitObj.enableWarehouseItemRel == 'T');
    }

    shouldHideItem(groupName) {
        const { interfaceType, secInterfaceType } = this.userData.businessUnitObj;
        const itemInterfaceTypeMap = {
            "costpointQCInspection": 'DELTEK',
            "binLocation":           'ORACLE',
            "locationCodeDIT":       'ORACLE',
        };

        return !(interfaceType === itemInterfaceTypeMap[groupName] || secInterfaceType === itemInterfaceTypeMap[groupName]);
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentWarehouseGridResults && this.domain.currentWarehouseGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentWarehouseGridResults && this.domain.currentWarehouseGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentWarehouseGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentWarehouseGridResults && this.domain.currentWarehouseGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentWarehouseGridResults && this.domain.currentWarehouseGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentWarehouseGridResults.length - 1;
            this.setRecord(this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('WAREHOUSE_RECORD_CHANGED');
        this.domain.partNumberFilter = "";
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element("#cmWarningDelete").modal('show');
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].WAREHOUSE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    // this.scope.$broadcast('REACTIVATE_RECORD');
                    let params = {
                        "warehouseRecord": {
                            ...this.domain.currentSelectedRecord,
                            "costpointLeftpadRisn": this.domain.currentSelectedRecord.costpointLeftpadRisn ? 'T' : 'F',
                            "reqBaanAutomation":    this.domain.currentSelectedRecord.reqBaanAutomation ? 'T' : 'F',
                            "autoCompleteReceiver": this.domain.currentSelectedRecord.autoCompleteReceiver ? 'T' : 'F',
                            "rstatus":              'A'
                        },
                        "isNew": false
                    };

                    this.warehouseService.deleteOrReactivateWarehouseRecord(params).then(data => {
                        if (data.message) {
                            let message = data.message;
                            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            angular.element('#warningWarehouse').modal('show');
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "warehouseRecord": {
                ...this.domain.currentSelectedRecord,
                "costpointLeftpadRisn": this.domain.currentSelectedRecord.costpointLeftpadRisn ? 'T' : 'F',
                "reqBaanAutomation":    this.domain.currentSelectedRecord.reqBaanAutomation ? 'T' : 'F',
                "autoCompleteReceiver": this.domain.currentSelectedRecord.autoCompleteReceiver ? 'T' : 'F',
                "rstatus":              'I'
            },
            "isNew": false
        };

        this.warehouseService.deleteOrReactivateWarehouseRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningWarehouse').modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentWarehouseGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentWarehouseGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentWarehouseGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_WAREHOUSE_RECORD');
    }

    createNewWarehouse() {
        this.domain.newRecord = true;
        this.$state.go('app.codemaintenance.warehouse.warehouseformview');
        this.segmentScope.$broadcast('CREATE_WAREHOUSE_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_WAREHOUSE_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_WAREHOUSE_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        angular.element('#warningWarehouse').modal('show');
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningDepartment').modal('show');
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default WarehouseController;
