// LINT_TAG CDC3F6CCFDFE917A8F85CAF61EB1878701E5B6A72F669BEB213CEA2CC07BBA18
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../ipSkipLot.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import GridController from './../../../grid/grid.controller';
import { initGridStateStoring, getGridInstance, getToolBarConfig } from './../../../grid/grid.controller';

class IpSkipLotFormViewController extends IpSkipLotController {
    constructor(ipSkipLotFormViewService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService) {
        super("ipSkipLotFormView", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.ipSkipLotFormViewService = ipSkipLotFormViewService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddFormVieweners(false);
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

        let self = this;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");

        this.ipSkipLotAuditTrailListGridContainer = this.enums.IP_SKIP_LOT_AUDIT_TRAIL_LIST_GRID_CONTAINER;
        this.ipSkipLotAuditTrailListGenericName = this.enums.IP_SKIP_LOT_AUDIT_TRAIL_LIST_GENERIC_NAME;

        this.record = {};

        if (this.domain.newRecord) {
            self.createNewIpSkipLotRecord();
        }

        if (!this.domain.newRecord && this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.formatRecordToView(this.domain.currentSelectedRecord));
        }

        $scope.$on('CREATE_DATA', function () {
            self.createNewIpSkipLotRecord();
        });

        $scope.$on('SAVE_DATA', function () {
            self.saveData();
        });

        $scope.$on('CANCEL_CHANGES', function () {
            self.record = angular.copy(self.formatRecordToView(self.domain.currentSelectedRecord));
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.record = angular.copy(self.formatRecordToView(self.domain.currentSelectedRecord));
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.messageDialogBoxService.show(self.vari[0].SAVE_DATA_WARNING, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    createNewIpSkipLotRecord() {
        this.record = {
            "qualLotsReq":  1,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };

        let nullableFields = [ "partNumber", "operationCode", "partRevision", "partGroup", "lotsSkipped", "qualLotsCompl", "currentSkipped", "lastInspection", "overrideDays", "lastSkipDate", "revision", "dateModified", "whoModified" ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });
    }

    saveData() {
        let recordToSave = this.formatRecordToSave(this.record);
        if (this.validateIpSkipLot(recordToSave)) {
            this.saveUpdateIpSkipLotRecord(recordToSave);
        }
    }

    validateIpSkipLot(record) {
        let valid = true;
        let message = '';

        if (record) {
            if ((this.isNullOrEmpty(record.partNumber) || this.isNullOrEmpty(record.operationCode)) && this.isNullOrEmpty(record.partGroup)) {
                message = this.getVariMessage('YOU_MUST_ENTER_PART_NUMBER_PART_REVISION_OPERATION_OR_PART_GROUP_TO_CONTINUE');
                valid = false;
            } else if (this.isNullOrUndefined(record.lotsSkipped)) {
                message = this.getVariMessage('PLEASE_ENTER_A_VALID_SKIP_FREQUENCY_BEFORE_CONTINUING');
                valid = false;
            }
        }

        if (!valid) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return valid;
    }

    saveUpdateIpSkipLotRecord(record) {
        if (this.domain.newRecord && record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', record.partNumber);
        }

        let params = {
            "newRecord":       this.domain.newRecord,
            "ipSkipLotRecord": record ? record : {},
            "businessUnit":    this.userData.businessUnit
        };

        this.ipSkipLotService.saveOrUpdateIpSkipLot(params).then(data => {
            if (data.message) {
                let message = data.message;
                if (message == 'CAN_NOT_CREATE_SKIP_LOT_RECORD_IN_LBU_USING_PART_GROUP_FROM_MBU' || message == 'DUPLICATE_PART_GROUP') {
                    this.focusInputFieldAfterShowingWarning(message, 'skipLotPartGroup');
                } else if (message == 'CAN_NOT_CREATE_SKIP_LOT_RECORD_IN_LBU_USING_PART_NUMBER_FROM_MBU' || message == 'DUPLICATE_PART_NUMBER_OPERATION_CODE') {
                    this.focusInputFieldAfterShowingWarning(message, 'skipLotPartNumber');
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.currentSelectedRecord = data.ipSkipLotRecord;
                let index = this.domain.originalGridData.findIndex(item => item.ipSkipLotPk == this.domain.currentSelectedRecord.ipSkipLotPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.gridVisibleItems.findIndex(item => item.ipSkipLotPk == this.domain.currentSelectedRecord.ipSkipLotPk);
                if (index != -1) {
                    this.domain.gridVisibleItems[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.gridVisibleItems.push(this.domain.currentSelectedRecord);
                }

                this.domain.saveCancel();
                this.record = angular.copy(this.formatRecordToView(this.domain.currentSelectedRecord));
            }
        });
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
            this.clearPartGroup();
            this.record.partNumber = rowData[0].partNumber;
            if (this.domain.ipGlobalSetup.ignorePartRev !== "T") {
                this.record.partRevision = rowData[0].partRevision;
            }
        }
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.unsetAll = true;
        openOperationFindForm(this, findFormParams);
        setTimeout(() => {
            angular.element("#OperationFind").modal("show");
        }, 0);
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        if (selectRow && selectRow.length > 0) {
            this.clearPartGroup();
            this.record.operationCode = selectRow[0].operationCode;
        }
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK(selectedRow) {
        angular.element('#partGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].partGroup) {
            this.partGroupChanged();
            this.record.partGroup = selectedRow[0].partGroup;
        }
    }

    clearPartGroup() {
        this.record.partGroup = "";
        this.domain.recordIsEdited();
    }

    partGroupChanged() {
        this.record.partNumber = "";
        this.record.operationCode = "";
        this.record.partRevision = "";
        this.domain.recordIsEdited();
    }

    focusInputFieldAfterShowingWarning(message, focusId) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(resp => {
            if (focusId) {
                $('#' + focusId).focus();
            }
        });
    }

    openAuditTrailModal() {
        this.ipSkipLotAuditTrailListGridData = [];
        angular.element("#ipSkipLotAuditTrailModal").modal("show");

        let params = {
            "ipSkipLotPk":  this.domain.currentSelectedRecord.ipSkipLotPk,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.ipSkipLotFormViewService.getIpSkipLotAuditTrail(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ipSkipLotAuditTrailListGridConfig = this.getIpSkipLotAuditTrailGridConfig(this);
                if (data.ipSkipLotAuditTrailList) {
                    this.ipSkipLotAuditTrailListGridData = data.ipSkipLotAuditTrailList;
                }

                let dataGrid = getGridInstance(this.ipSkipLotAuditTrailListGridContainer);
                dataGrid.refresh();
            }
        });
    }

    getIpSkipLotAuditTrailGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.ipSkipLotService.getListGridColumns(this.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.ipSkipLotAuditTrailListGridContainer, self.ipSkipLotAuditTrailListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.ipSkipLotAuditTrailListGridContainer, self.ipSkipLotAuditTrailListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    disableAuditTrail() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord) || !this.domain.currentSelectedRecord.ipSkipLotPk;
    }

    populatePartRevision() {
        if (this.domain.ipGlobalSetup.ignorePartRev !== "T" && !this.isNullOrEmpty(this.record.partNumber)) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "partNumber":   this.record.partNumber.toUpperCase()
            };
            this.dataService.getItemMaster(params).then(data => {
                $log.info('partValidateAndData: ', data);
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.record.partRevision = data.data.itemMaster.partRevision;
                }
            });
        }
    }
}

export default IpSkipLotFormViewController;
