// LINT_TAG A8DF66F41591228F2F26D29D6192B7FE6D96CFEBB40A3758A9763F127C2D2CBB
'use strict';
import $log from 'hlog';
import RiMaintenanceController from './riMaintenance.controller';
import {
    openPartNumberFindForm
} from '../common/partNumberFindForm/partNumberFindForm.controller';
import {
    openPartGroupFindForm
} from '../common/partGroupFindForm/partGroupFindForm.controller';
import {
    openCommodityFindForm
} from '../common/commodityFindForm/commodityFindForm.controller';
import {
    openSupplierFindForm
} from '../common/supplierFindForm/supplierFindForm.controller';
import {
    openManufacturerFindForm
} from '../common/manufacturerFindForm/manufacturerFindForm.controller';
import {
    openCustomerFindForm
} from '../common/customerFindForm/customerFindForm.controller';
import {
    openWarehouseFindForm
} from '../common/warehouseFindForm/warehouseFindForm.controller';
import {
    openPartFamilyFindForm
} from '../common/partFamilyFindForm/partFamilyFindForm.controller';
import GridController from '../grid/grid.controller';
import {
    getGridInstance
} from '../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';

class RiMaintenanceStateController extends RiMaintenanceController {
    constructor(dataService, riMaintenanceDomain, riMaintenanceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super('riMaintenance', riMaintenanceService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.$compile = $compile;
        this.$state = $state;
        this.RIPurchasingDetailsGridContainer = this.enums.RI_PURCHASING_DETAILS_GRID_CONTAINER;
        this.inspectionTypeList = [ 'F', 'L', 'P', 'E' ];
        this.keyDataGridContainer = this.enums.RI_MODIFY_KEY_DATA_GRID_CONTAINER;

        this.currentKeyDataResults = [];
        this.currentSelectedKeyDataIndex = 0;
        this.currentSelectedKeyData = 0;

        this.activate();
    }

    activate() {
        super.activate();
    }

    prevRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1 && this.domain.currentRIIndex > 0) {
            this.domain.currentRIIndex--;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    nextRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1 && this.domain.currentRIIndex < this.domain.currentRiMaintenanceGridResults.length - 1) {
            this.domain.currentRIIndex++;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    firstRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1) {
            this.domain.currentRIIndex = 0;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    lastRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1) {
            this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.length - 1;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRI = record;
        this.initializeRiRecord();
        //this.segmentScope.$broadcast('RI_MAINTENANCE_RECORD_CHANGED');
    }

    allowFirst() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowNext() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentRiMaintenanceGridResults.length - 1 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentRiMaintenanceGridResults.length - 1 && this.domain.currentRiMaintenanceGridResults.length;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    showPreviewCriteria() {
        return !this.objectIsEmpty(this.domain.currentSelectedRI);
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.cancelChanges();
            this.segmentScope.$broadcast('CANCEL_RI_MAINTENANCE_CHANGES');
        });
    }

    saveChanges() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let Promises = [];
            if (this.domain.isIdentificationTabEdited || this.domain.isDateDetailTabEdited || this.domain.isTraceableCodesTabEdited) {
                let params = angular.copy(this.domain.modifiedRiIdentRec);
                if (params.deliveryDateDetail) {
                    for (let deliveryDateDetail of params.deliveryDateDetail) {
                        deliveryDateDetail.scheduleDate = deliveryDateDetail.scheduleDate ? this.dateToFrmtDate(deliveryDateDetail.scheduleDate) : null;
                        deliveryDateDetail.dateOrgPromised = deliveryDateDetail.dateOrgPromised ? this.dateToFrmtDate(deliveryDateDetail.dateOrgPromised) : null;
                    }
                }
                if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!params.riRecord.riComment || (params.riRecord.riComment == this.domain.riCommentOld))) {
                    this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.focusIdentificationField('riComment');
                        }, 100);
                    });
                    return;
                }
                if (params.riRecord.riComment !== this.domain.riCommentOld) {
                    console.log(`params.riRecord.riComment: ${params.riRecord.riComment}`);
                    params.riRecord.isTextRevised = 'T';
                    params.auditCommentsText = params.riRecord.riComment;
                } else {
                    params.riRecord.isTextRevised = 'F';
                    params.auditCommentsText = null;
                }
                params.riRecord.traceFromHost = null;
                if (params.trace.serialFromHost) {
                    params.riRecord.traceFromHost = 'SERIAL';
                }
                if (params.trace.lotFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',LOT' : 'LOT';
                }
                if (params.trace.dateFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',DATE' : 'DATE';
                }
                if (params.trace.heatFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',HEAT' : 'HEAT';
                }
                if (params.trace.traceFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',TRACE' : 'TRACE';
                }
                if (params.trace.systemLotFromHost) {
                    params.riRecord.traceFromHost = params.riRecord.traceFromHost ? params.riRecord.traceFromHost + ',SYSTEM' : 'SYSTEM';
                }
                delete params.riRecord.riComment;
                delete params.trace;
                this.domain.suffixFocusId = '';
                this.saveFunction = this.saveChanges;
                params.riRecord.dateRec = params.riRecord.dateRec ? this.dateToFrmtDate(new Date(params.riRecord.dateRec)) : null;
                params.riRecord.dateInsp = params.riRecord.dateInsp ? this.dateToFrmtDateDetailed(new Date(params.riRecord.dateInsp)) : null;
                params.riRecord.dateCompleted = params.riRecord.dateCompleted ? this.dateToFrmtDate(new Date(params.riRecord.dateCompleted)) : null;
                params.riRecord.dueDate = params.riRecord.dueDate ? this.dateToFrmtDate(new Date(params.riRecord.dueDate)) : null;
                params.riRecord.srcDateInserted = params.riRecord.srcDateInserted ? this.dateToFrmtDate(new Date(params.riRecord.srcDateInserted)) : null;
                params.riRecord.dateSourceInspDue = params.riRecord.srdateSourceInspDueDateInserted ? this.dateToFrmtDate(new Date(params.riRecord.dateSourceInspDue)) : null;
                params.riRecord.dateCreated = params.riRecord.dateCreated ? this.dateToFrmtDateDetailed(new Date(params.riRecord.dateCreated)) : null;
                params.calculatedShelfLifeExpirationDate = params.calculatedShelfLifeExpirationDate ? this.dateToFrmtDate(new Date(params.calculatedShelfLifeExpirationDate)) : null;
                let promise;
                if (params.riRecord.risn) {
                    promise = this.riMaintenanceService.updateRiIdentificationRecord(params).then(data => {
                        if (data.message) {
                            this.handleSaveError(data);
                        } else {
                            // this.domain.riIdentRec = angular.copy(this.domain.modifiedRiIdentRec);
                            this.domain.recordNew = false;
                            this.domain.clearTabs();
                            this.initializeRiRecordWithData( data );
                            // this.segmentScope.$broadcast('SAVE_RI_MAINTENANCE_CHANGES');
                        }
                    });
                } else {
                    params.riRecord.dateRec = !params.riRecord.dateRec ? this.dateToFrmtDate(new Date()) : params.riRecord.dateRec;
                    params.riRecord.dueDate = !params.riRecord.dueDate ? this.dateToFrmtDate(new Date()) : params.riRecord.dueDate;
                    promise = this.riMaintenanceService.createRiIdentificationRecord(params).then(data => {
                        if (data.message) {
                            this.handleSaveError(data);
                        } else {
                            // this.domain.riIdentRec = angular.copy(this.domain.modifiedRiIdentRec);
                            this.domain.recordNew = false;
                            this.domain.clearTabs();
                            this.initializeRiRecordWithData( data );
                            // this.segmentScope.$broadcast('SAVE_RI_MAINTENANCE_CHANGES');
                        }
                    });
                }
                // Promises.push(promise);
            }
            // Promise.all(Promises).then(results => {
            //     if (!this.domain.checkEditStatusForAllTab()) {
            //         this.timeout(()=>{
            //             this.domain.cancelChanges();
            //         },0);
            //     }
            // });
            // this.segmentScope.$broadcast('SAVE_RI_MAINTENANCE_CHANGES');
        });
    }

    deleteRecord () {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteOrReactivateRecord();
            }
        });
    }

    reactivateSelectedRecord () {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].RECEIVING_INSPECTION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteOrReactivateRecord(true);
            }
        });
    }

    doDeleteOrReactivateRecord (reactivate) {
        if (!this.domain.recordIsEdited && !this.domain.subrecordIsEdited) {
            let params = {
                "risn":         this.domain.currentSelectedRI.risn,
                "rStatus":      reactivate ? "A" : "I",
                "businessUnit": this.userData.businessUnit
            };
            this.riMaintenanceService.deleteOrReactivateRiRecord(params).then(data => {
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.vari[0][data.message], this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let visibleIndex = this.domain.currentRiMaintenanceGridResults.indexOf(this.domain.currentSelectedRI);
                    let index = this.domain.riMaintenanceListData.indexOf(this.domain.currentSelectedRI);
                    if (index != -1) {
                        this.domain.riMaintenanceListData.splice(index, 1);
                        if (visibleIndex != -1) {
                            if (this.$state.current.name.indexOf('list') == -1) {
                                this.domain.currentRiMaintenanceGridResults.splice(visibleIndex, 1);
                            }
                        } else {
                            visibleIndex = this.domain.currentRIIndex;
                        }
                        this.scope.$broadcast('RI_MAINTENANCE_RECORD_DELETED');
                        if (visibleIndex > 0) {
                            visibleIndex -= 1;
                            this.domain.currentRIIndex = visibleIndex;
                            this.setRecord(this.domain.currentRiMaintenanceGridResults[visibleIndex]);
                        } else if (visibleIndex == 0) {
                            if (this.$state.current.name.indexOf('list') == -1) {
                                this.setRecord(this.domain.currentRiMaintenanceGridResults[1]);
                            } else {
                                this.setRecord(this.domain.currentRiMaintenanceGridResults[0]);
                            }
                        }
                    }
                }
            });
        }
    }

    focusIdentificationField(id) {
        if (this.$state.current.name == 'app.rimaintenance.rimaintenanceidentification') {
            setTimeout(() => {
                $(`#${id}`).focus();
            }, 100);
        } else {
            this.$state.go('app.rimaintenance.rimaintenanceidentification', { "focusId": id });
        }
    }

    focusDateDetailField(id) {
        if (this.$state.current.name == 'app.rimaintenance.rimaintenancedatedetail') {
            setTimeout(() => {
                $(`#${id}`).focus();
            }, 100);
        } else {
            this.$state.go('app.rimaintenance.rimaintenancedatedetail', { "focusId": id });
        }
    }

    handleSaveError(data) {
        if (data.message == 'LOT_QUANTITY_CANNOT_BE_ZERO' || data.message == 'SUM_OF_QUANTITIES_MUST_EQUAL_LOT_QUANTITY') {
            this.messageDialogBoxService.show(this.vari[0][data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusIdentificationField('lotQty');
            });
        } else if (data.message == 'PLEASE_ENTER_A_RECEIVER_NUMBER' || data.message == 'DUPLICATE_INSPECTION_RECORD') {
            this.messageDialogBoxService.show(this.vari[0][data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusIdentificationField('receiverNum');
            });
        } else if (data.message == 'ENTER_VALID_PART_NUMBER') {
            this.messageDialogBoxService.show(this.vari[0][data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusIdentificationField('partNumber');
            });
        } else if (data.message == 'SUPPLIER_CAN_NOT_BE_LEFT_BLANK') {
            this.messageDialogBoxService.show(this.vari[0][data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusIdentificationField('supplier');
            });
        } else if (data.message == 'PLEASE_ENTER_A_DATE_RECEIVED_BEFORE_CONTINUING') {
            this.messageDialogBoxService.show(this.vari[0][data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusDateDetailField('dateRec');
            });
        } else if (data.message == 'PLEASE_ENTER_A_DATE_MRP_NEEDED_BEFORE_CONTINUING') {
            this.messageDialogBoxService.show(this.vari[0][data.message], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusDateDetailField('dueDate');
            });
        } else {
            this.handleValidationErrors(data.message);
        }
    }

    // Validation part

    handleValidationErrors(message) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            if (this.vari[0][message]) {
                this.warningMessage = this.vari[0][message];
            } else {
                this.warningMessage = message;
            }
            angular.element('#riinspwarningmodal').modal('show');
        } else {
            this.domain.focusId = "";
            this.validData = true;
            this.domain.savedDataConfirmMsgs = [];
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    self.validData = false;
                    self.domain.drawRedBorderRiIdent[key] = true;
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.domain.displayLabelID[key];
                    errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                    if (self.domain.focusId == "") {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#riinspwarningmodal').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
            this.scope.$broadcast('RI_MAINTENANCE_INITIALIZE_LAYOUT');
        }
    }

    showNextWarningMessage() {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];
            let dkey = this.domain.displayLabelID[key];

            this.domain.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            createWarningMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
            this.confirmMessage = createWarningMessage;
            angular.element('#riconfirmmodal').modal('show');
        } else {
            this.domain.focusId = "";
            this.saveFunction();
        }
    }

    confirmModalClickYes() {
        var self = this;
        let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
            return element[0] == self.domain.focusId;
        });

        if (index > -1) {
            this.domain.savedDataConfirmMsgs.splice(index, 1);
            this.domain.modifiedRiIdentRec.userAcceptedWarnings.push(this.domain.focusId);
        }
        this.showNextWarningMessage();
    }

    confirmModalClickNo() {
        this.doFocus();
    }

    warningClickOk() {
        this.doFocus();
    }

    // Preview Criteria

    openPreviewCriteriaModal() {
        angular.element('#previewCriteria').modal('show');
        this.clearPreviewCriteriaFields();
        this.previewCriteriaFields.receiverNum = this.domain.currentSelectedRI.receiverNum;
    }

    clearPreviewCriteriaFields() {
        this.previewCriteriaFields = {};
    }

    previewCriteria() {
        let params = angular.copy(this.previewCriteriaFields);

        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        params.preview = true;

        this.riMaintenanceService.getRiCriteriaList(params).then(data => {
            $log.info("previewCriteria results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#riinspwarningmodal').modal('show');
            } else {
                if (data.riCriteriaRecords && data.riCriteriaRecords.length > 0) {
                    this.domain.previewCriteria = true;
                    this.domain.actualCriteriaGridData = data.riCriteriaRecords;
                    this.domain.RICriteriaListData = angular.copy(data.riCriteriaRecords);
                    if (this.$state.current.name == "app.rimaintenance.rimaintenancecriteria") {
                        this.segmentScope.$broadcast('RELOAD_CRITERIA_TAB');
                    } else {
                        this.$state.go('app.rimaintenance.rimaintenancecriteria');
                    }
                } else {
                    this.warningMessage = this.vari[0].NO_CRIT_FOUND;
                    angular.element('#riinspwarningmodal').modal('show');
                }
            }
        });
    }

    // Modify key Data
    showModifyKeyData() {
        this.keyDataGridData = [];
        this.keyDataModified = false;
        this.keyDataModifiedRow = null;
        this.keyDataSavedRow = null;
        this.currentSelectedKeyData = {};
        this.currentSelectedKeyDataIndex = 0;
        if (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.riRecord.risn == this.domain.currentSelectedRI.risn) {
            this.keyDataOriginalData = angular.copy(this.domain.modifiedRiIdentRec.transactList);
            this.loadKeyDataGrid();
        } else {
            let params = {
                "risn":         this.domain.currentSelectedRI.risn,
                "businessUnit": this.userData.businessUnit
            };
            this.riMaintenanceService.getRIIdent(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.keyDataOriginalData = data.transactList ? data.transactList : [];
                    this.loadKeyDataGrid();
                }
            });
        }
    }

    loadKeyDataGrid() {
        let self = this;
        let data = this.keyDataOriginalData;
        this.keyDataCurrentData = angular.copy(data);
        this.keyDataModified = false;
        this.keyDataGridData = data;
        this.keyDataMapSource = new DevExpress.data.DataSource({
            "store":    self.keyDataGridData.slice(),
            "paginate": false
        });
        this.keyDataGridConfig = this.getKeyDataGridConfig();
        angular.element('#modifyKeyDataModal').modal('show');
    }

    modifyKeyDataClickOk() {
        let fromHost = false;
        for (let row of this.keyDataCurrentData) {
            if (row.fromHost) {
                fromHost = true;
            }
        }
        if (fromHost) {
            this.warningMessage = this.vari[0].FROM_HOST_WARNING;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.messageDialogBoxService.show(this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(res2 => {
                        if (res2 == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            this.saveKeyDataToDb();
                            angular.element('#modifyKeyDataModal').modal('hide');
                        }
                    });
                }
            });
        } else {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.saveKeyDataToDb();
                    angular.element('#modifyKeyDataModal').modal('hide');
                }
            });
        }
    }

    getKeyDataGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.riMaintenanceService.getModifyKeyDataColumns(this.vari[0], this.$compile, this.scope);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.keyDataGridContainer);

            if (this.keyDataCurrentData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.currentSelectedKeyData;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.riMaintenanceModifyKeyResultRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.riMaintenanceModifyKeyResultRowData) {
                        this.currentSelectedKeyData = self.riMaintenanceModifyKeyResultRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedKeyData();
                }

                self.keyDataMapSource.filter(filter ? filter : null);
                self.keyDataMapSource.sort(sortOptions ? sortOptions : null);

                self.currentKeyDataResults = self.keyDataMapSource.store()._array;

                if (filter || sortOptions) {
                    self.keyDataMapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.currentKeyDataResults = items;
                            if (!self.firstRITraceableResultLoad) {
                                self.currentSelectedKeyDataIndex = 0;
                                self.currentSelectedKeyData = self.currentKeyDataResults[self.currentSelectedKeyDataIndex];
                                self.changeSelectedKeyData();
                            } else {
                                self.firstRITraceableResultLoad = false;
                            }
                        });
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'manufacturer') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.manufacturer) {
                            container.append(`${options.data.manufacturer} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openKeyDataManufacturerFindForm(${options.rowIndex})"></i>`)(self.scope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.manufacturer,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openKeyDataManufacturerFindForm(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.scope));
                    };
                }
            });
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedKeyData = e.data;
                this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.data.riTransactPk);
                this.changeSelectedKeyData();
            }
        };
        gridConfig.onRowUpdated = (e) => {
            this.keyDataModified = true;
        };
        gridConfig.onEditorPreparing = (e) => {
            this.currentSelectedKeyData = e.row.data;
            this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.row.data.riTransactPk);
            this.changeSelectedKeyData();
        };
        return gridConfig;
    }

    changeSelectedKeyData() {
        let dataGrid = getGridInstance(this.keyDataGridContainer);
        dataGrid.selectRows(this.currentSelectedKeyData, false);
    }

    allowKeyDataFirst() {
        return this.currentSelectedKeyDataIndex != 0 && this.currentKeyDataResults.length;
    }

    allowKeyDataPrev() {
        return this.currentSelectedKeyDataIndex != 0 && this.currentKeyDataResults.length;
    }

    allowKeyDataNext() {
        return this.currentSelectedKeyDataIndex != this.currentKeyDataResults.length - 1 && this.currentKeyDataResults.length;
    }

    allowKeyDataLast() {
        return this.currentSelectedKeyDataIndex != this.currentKeyDataResults.length - 1 && this.currentKeyDataResults.length;
    }

    canSaveKeyData() {
        return this.keyDataModified;
    }

    canCancelKeyData() {
        return this.keyDataModified;
    }

    firstKeyData() {
        this.currentSelectedKeyDataIndex = 0;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    prevKeyData() {
        this.currentSelectedKeyDataIndex--;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    nextKeyData() {
        this.currentSelectedKeyDataIndex++;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    lastKeyData() {
        this.currentSelectedKeyDataIndex = this.currentKeyDataResults.length - 1;
        this.currentSelectedKeyData = this.currentKeyDataResults[this.currentSelectedKeyDataIndex];
        this.changeSelectedKeyData();
    }

    cancelKeyDataChanges() {
        if (this.canCancelKeyData()) {
            this.currentSelectedKeyData = {};
            this.currentSelectedKeyDataIndex = 0;
            this.loadKeyDataGrid();
        }
    }

    saveKeyDataToDb() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit,
            "transactList": this.keyDataCurrentData,
            "serialOnly":   false
        };
        this.riMaintenanceService.saveRITransactList(params).then(data => {
            if (!data.message) {
                this.keyDataOriginalData = data.transactList;
                this.cancelKeyDataChanges();
                this.scope.$broadcast('RI_MAINTENANCE_RECORD_CHANGED');
            }
        });
    }

    // find forms

    openPartNumberFindForm() {
        openPartNumberFindForm(this);
    }
    partNumberFindFormGridClickOK(data) {
        this.previewCriteriaFields.partNumber = data[0].partNumber;
        angular.element('#partNumberQuery').modal('hide');
    }

    openPartGroupFindForm() {
        angular.element('#partGroupQuery').modal('show');
        openPartGroupFindForm(this);
    }
    partGroupFindFormGridClickOK(data) {
        this.previewCriteriaFields.partGroup = data[0].partGroup;
        angular.element('#partGroupQuery').modal('hide');
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }
    commodityFindFormGridClickOK(data) {
        this.previewCriteriaFields.commRefNum = data[0].commRefNum;
        angular.element('#commodityQuery').modal('hide');
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }
    supplierFindFormGridClickOK(data) {
        this.previewCriteriaFields.supplier = data.supplierNumber;
        angular.element('#supplierQuery').modal('hide');
    }
    validateSupplierAndGetSiteCodes() {

    }

    openManufacturerFindForm() {
        this.fromKeyData = false;
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }
    manufacturerFindFormGridClickOK(data) {
        if (this.fromKeyData == true) {
            this.currentSelectedKeyData.manufacturer = data[0].manufacturer;
            this.currentSelectedKeyData.manufacturerDesc = data[0].manufacturerDesc;
        } else {
            this.previewCriteriaFields.manufacturer = data[0].manufacturer;
        }
        angular.element('#manufacturerQuery').modal('hide');
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }
    customerFindFormGridClickOK(data) {
        this.previewCriteriaFields.customer = data[0].customer;
        angular.element('#customerQuery').modal('hide');
    }

    openWarehouseFindForm() {
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }
    warehouseFindFormGridClickOK(data) {
        this.previewCriteriaFields.warehouse = data.warehouse;
        angular.element('#warehouseQuery').modal('hide');
    }

    openPartFamilyFindForm() {
        angular.element('#partFamilyQuery').modal('show');
        openPartFamilyFindForm(this);
    }
    partFamilyFindFormGridClickOK(data) {
        this.previewCriteriaFields.partFamily = data[0].partFamily;
        angular.element('#partFamilyQuery').modal('hide');
    }

    openKeyDataManufacturerFindForm(index) {
        let data = this.currentKeyDataResults[index];
        this.fromKeyData = true;
        this.currentSelectedKeyData = data;
        this.currentSelectedKeyDataIndex = index;
        this.changeSelectedKeyData();
        openManufacturerFindForm(this);
        angular.element('#manufacturerQuery').modal('show');
    }

    // Purchasing Details

    canViewPurchasingDetails() {
        return this.domain.currentSelectedRI.inspStatus && this.domain.currentSelectedRI.inspStatus != 'W' && this.domain.riSetup.activatePurchDetail != 'D';
    }

    openPurchasingDetail() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit
        };
        this.riMaintenanceService.riGetPurchasingDetail(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.clauseList = data.clauseList ? data.clauseList : [];
                this.riPoLineItem = data.riPoLineItem;
                this.purchasingDetailsConfig = this.getPurchasingDetailGridConfig();
                angular.element('#purchasingDetails').modal('show');
                this.loadPoLineNotes();
                this.loadPoHeaderNotes();
                if (this.clauseList[0]) {
                    this.loadClauseIdNotes(this.clauseList[0]);
                }
            }
        });

        this.disableAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };
    }

    getPurchasingDetailGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.riMaintenanceService.getPurchasingDetailsColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.onContentReady = (e) => {
            let dataGrid = getGridInstance(this.RIPurchasingDetailsGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadClauseIdNotes(e.data);
            }
        };
        gridConfig.height = 200;
        return gridConfig;
    }

    loadClauseIdNotes(clause) {
        this.getMemoText(clause.clauseMtsn).then(data => {
            this.timeout(() => {
                this.clauseIdNotesText = data;
            }, 0);
        }).catch(err => {
            this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    loadPoLineNotes() {
        this.getMemoText(this.riPoLineItem.purchNotesMtsn).then(data => {
            this.timeout(() => {
                this.poLineText = data;
            }, 0);
        }).catch(err => {
            this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    loadPoHeaderNotes() {
        this.getMemoText(this.riPoLineItem.purchHeaderNotesMtsn).then(data => {
            this.timeout(() => {
                this.poLineHeaderText = data;
            }, 0);
        }).catch(err => {
            this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.riMaintenanceService.getMemoText(riMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    // Reverse Function

    canReverse() {
        return !this.domain.isScreenReadOnly && !this.domain.recordIsEdited && this.domain.riPwAdmin.alwInspReverse == 'T' && this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn && this.getInspStatus() != 'W';
    }

    clickReverseButton() {
        if (this.domain.currentSelectedRI.inspStatus == 'C') {
            this.messageDialogBoxService.show(this.getVariMessage('REVERSE_STARTED_WARN'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reverseInspection();
                }
            });
        } else if (this.domain.currentSelectedRI.inspStatus == 'S') {
            if (this.domain.currentSelectedRI.qtyOpen != this.domain.currentSelectedRI.lotQty) {
                this.messageDialogBoxService.show(this.getVariMessage('REVERSE_WAITING_ERR'), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('REVERSE_WAITING_WARN'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.reverseInspection();
                    }
                });
            }
        }
    }

    reverseInspection() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit
        };
        this.riMaintenanceService.riReverseRiRecord(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.initializeRiRecord();
            }
        });
    }

    getEditorConfigClauseNote() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.clauseIdNotesText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigLineNotes() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.poLineText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigHeaderNotes() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.poLineHeaderText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default RiMaintenanceStateController;
