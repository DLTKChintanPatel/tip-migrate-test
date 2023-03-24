// LINT_TAG 6B3ADEAEAE1FF7A4634DDFF1A0189F055918BFDD5B4E624291B99A4F2757FF86
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from './receivingInspection.controller';
import { openRIInitiationModal } from './receivingInspectionModals/RIInitiation/RIInitiation.controller';
import { openRISkipLotModal } from './receivingInspectionModals/RISkipLot/RISkipLot.controller';
import { openRiNcHistoryModal } from "./receivingInspectionModals/RiNcHistory/RiNcHistory.controller";
import { openRISerialNumberModal } from './receivingInspectionModals/RISerialNumber/RISerialNumber.controller';

import { openPartNumberFindForm } from '../common/partNumberFindForm/partNumberFindForm.controller';
import { openPartGroupFindForm } from '../common/partGroupFindForm/partGroupFindForm.controller';
import { openCommodityFindForm } from '../common/commodityFindForm/commodityFindForm.controller';
import { openSupplierFindForm } from '../common/supplierFindForm/supplierFindForm.controller';
import { openManufacturerFindForm } from '../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openCustomerFindForm } from '../common/customerFindForm/customerFindForm.controller';
import { openWarehouseFindForm } from '../common/warehouseFindForm/warehouseFindForm.controller';
import { openPartFamilyFindForm } from '../common/partFamilyFindForm/partFamilyFindForm.controller';

import { openSourceCreateModal } from '../sourceInspection1/sourceCreate/sourceCreate.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance } from '../grid/grid.controller';

import { openRIInventoryMasterModal } from './receivingInspectionModals/RIInventoryMaster/RIInventoryMaster.controller';
import { openRiSelectSIModal } from './receivingInspectionModals/riSelectSI/riSelectSI.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';
import moment from 'moment';
import _ from 'lodash';

class ReceivingInspectionStateController extends ReceivingInspectionController {
    constructor(dataService, receivingInspectionDomain, receivingInspectionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, notificationService) {
        super('receivingInspection', receivingInspectionService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, true, notificationService);
        this.scope = $scope;
        this.timeout = $timeout;
        this.$compile = $compile;
        this.state = $state;
        this.findFormLoaded = {};
        this.RIPurchasingDetailsGridContainer = this.enums.RI_PURCHASING_DETAILS_GRID_CONTAINER;
        this.inspectionTypeList = [ 'F', 'L', 'P', 'E' ];
        this.keyDataGridContainer = this.enums.RI_MODIFY_KEY_DATA_GRID_CONTAINER;

        this.currentKeyDataResults = [];
        this.currentSelectedKeyDataIndex = 0;
        this.currentSelectedKeyData = 0;
        this.resolveInventoryPromise;
        this.invalidInventoryListGridContainer = this.enums.INVALID_INVENTORY_LIST_GRID_CONTAINER;
        this.riSubTierAssociationsToSave = [];
        this.riSelectSIModalHasClosed = false;
        this.isModifyKeyDataOkClicked = false;
        this.validMatchingSiWithReceiver = true;
        this.activate();
    }

    activate() {
        super.activate();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1 && this.domain.currentRIIndex > 0) {
            this.domain.currentRIIndex--;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1 && this.domain.currentRIIndex < this.domain.currentReceivingInspectionGridResults.length - 1) {
            this.domain.currentRIIndex++;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1) {
            this.domain.currentRIIndex = 0;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentReceivingInspectionGridResults && this.domain.currentReceivingInspectionGridResults.length > 1) {
            this.domain.currentRIIndex = this.domain.currentReceivingInspectionGridResults.length - 1;
            this.setRecord(this.domain.currentReceivingInspectionGridResults[this.domain.currentRIIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRI = record;
        this.domain.readOnlyRiRecord = this.isReadOnlyInspectionRecord();
        this.segmentScope.$broadcast('RECEIVING_INSPECTION_RECORD_CHANGED');
    }

    allowFirst() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentReceivingInspectionGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentReceivingInspectionGridResults.length;
    }

    allowNext() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentReceivingInspectionGridResults.length - 1 && this.domain.currentReceivingInspectionGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentReceivingInspectionGridResults.length - 1 && this.domain.currentReceivingInspectionGridResults.length;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited && !this.domain.readOnlyRiRecord;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited && !this.domain.readOnlyRiRecord;
    }

    canDownload() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentReceivingInspectionGridResults.length;
    }

    showPreviewCriteria() {
        return !this.objectIsEmpty(this.domain.currentSelectedRI);
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.cancelChanges();
            if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                this.unlockRecord(this.domain.currentSelectedRI.risn);
            }
            this.segmentScope.$broadcast('CANCEL_RECEIVING_INSPECTION_CHANGES');
        });
    }

    saveChanges() {
        let self = this;
        let promise = self.$q.resolve([]);
        if (!self.$state.current.name.includes('receivinginspectioncriteria')) {
            promise = saveAttachmentBars(self.domain.allAttachmentBarSettings);
        }
        promise.then(() => {
            let Promises = [];
            let preventCancelChanges = false;
            if (self.domain.isIdentificationTabEdited || self.domain.isResultsTabEdited) {
                let params = angular.copy(self.domain.modifiedRiIdentRec);
                self.domain.suffixFocusId = '';
                self.saveFunction = self.saveChanges;
                params.riRecord.dateInsp = self.dateToFrmtDateDetailed(new Date(params.riRecord.dateInsp));
                params.riRecord.dateCreated = self.dateToFrmtDateDetailed(new Date(params.riRecord.dateCreated));
                params.calculatedShelfLifeExpirationDate = self.dateToFrmtDate(params.calculatedShelfLifeExpirationDate);
                _.forEach(params.transactList, item => {
                    item.shelfLifeExpire = this.dateToFrmtDate(item.shelfLifeExpire);
                });
                let promise = self.$q((resolve, reject) => {
                    self.receivingInspectionService.updateRiIdentificationRecord(params).then(data => {
                        if (data.message) {
                            self.performNextStep = self.saveChanges;
                            self.handleValidationErrors(data.message, true);
                            preventCancelChanges = true;
                            resolve([]);
                        } else {
                            self.saveCustomElementsData().then(() => {
                                let oldMemo = self.domain.riIdentRec.riRecord.resultText;
                                self.domain.riIdentRec = angular.copy(self.domain.modifiedRiIdentRec);
                                self.domain.recordIsEdited = false;
                                if (self.domain.currentSelectedRI && self.domain.currentSelectedRI.risn > 0) {
                                    self.unlockRecord(self.domain.currentSelectedRI.risn);
                                }
                                self.domain.clearIdentificationTab();
                                self.domain.clearResultsTab();
                                self.domain.riIdentRec.riRecord.resultText = oldMemo;
                                resolve([]);
                            });
                        }
                    });
                });
                Promises.push(promise);
            }
            Promise.all(Promises).then(results => {
                if (self.domain.checkEditStatusForAllTab() && !preventCancelChanges) {
                    self.timeout(()=>{
                        self.domain.cancelChanges();
                    }, 0);
                }
                if (!preventCancelChanges) {
                    self.segmentScope.$broadcast('SAVE_RECEIVING_INSPECTION_CHANGES');
                }
            });
        });
    }

    openSkipLotModal() {
        this.findFormLoaded.riskiplotmodal = true;
        this.timeout(() => {
            openRISkipLotModal();
        }, 0);
    }

    openInitiationModal() {
        this.lockRecord(this.domain.currentSelectedRI.risn).then(data => {
            if (this.domain.lockedSn == this.domain.currentSelectedRI.risn && !this.domain.lockedByOther) {
                if (this.state.current.name.includes('receivinginspectionlist')) {
                    let params = {};
                    params.risn = this.domain.currentSelectedRI.risn;
                    params.businessUnit = this.userData.businessUnit;
                    this.dataService.getRIIdent(params).then(result => {
                        $log.info("getRIIdent results: ", result);
                        let data = result.data;
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            angular.element('#warningMessRiIdent').modal('show');
                        } else {
                            let riRecord = data.riRecord;
                            riRecord.dateInsp = riRecord.dateInsp ? new Date(riRecord.dateInsp) : null;
                            riRecord.dateCreated = riRecord.dateCreated ? new Date(riRecord.dateCreated) : null;
                            this.domain.riIdentRec = data;
                            if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                                this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                            }
                            this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                        }
                    });
                }
                this.domain.riAssociatedSubTierSuppliersGridData = [];
                this.riSelectSIModalHasClosed = false;
                this.findFormLoaded.riinitiationmodal = true;
                this.domain.initiationRecordsSavedLocally = true;
                this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];
                this.timeout(() => {
                    openRIInitiationModal(this);
                }, 0);
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelSerialModal() {
        this.unlockRecord(this.domain.currentSelectedRI.risn);
    }

    updateSiSerialList(data) {
        $log.info("updateSiSerialList");
        this.transactList = angular.copy(data);
        this.saveRITransactList(true, true).then(res => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (data.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (data.length) ? 'T' : 'F';
            angular.element('#riserialnumber').modal('hide');
            this.saveRiRecord().then( () => {
                this.RIInitiationClickOK();
            });
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#riserialnumber').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.reinspectRecord();
            }
        });
    }

    openRiNcHistoryModal() {
        if (this.domain.riSetup.dispRiNcBthHst != 'N') {
            this.findFormLoaded.rinchistorymodal = true;
            this.timeout(() => {
                openRiNcHistoryModal();
            }, 0);
        }
    }

    integrateInventory() {
        return new Promise((resolve, reject) => {
            if (this.domain.riSetup.promptToAssociateInventory == 'F' || (this.domain.modifiedRiIdentRec.userAcceptedWarnings && this.domain.modifiedRiIdentRec.userAcceptedWarnings.length > 0)) {
                resolve();
            } else {
                //Some reason riinventorymaster constructor is not getting call before calling openRIInventoryMasterModal
                // this.findFormLoaded.riinventorymaster = true;
                // this.timeout(() => {
                openRIInventoryMasterModal(this);
                this.resolveInventoryPromise = resolve;
                // }, 500);
            }
        });
    }

    validateAndGroupInventories(selectedRows) {
        const self = this;

        const sortedInventories = selectedRows.sort((item1, item2) => {
            if (item1.lotCode < item2.lotCode) {
                return -1;
            } else {
                return 1;
            }
        });

        const transactList = self.domain.riIdentRec.transactList;
        const groupedInventories = [];

        let qtySnError = false;
        let lessInventoryWarning = false;

        transactList.forEach(transact => {
            let currentTransact = transact;
            const firstIndex = _.findIndex(sortedInventories, [ 'lotCode', transact.lotCode ]);
            const lastIndex = _.findLastIndex(sortedInventories, [ 'lotCode', transact.lotCode ]);
            const inventoriesToTake = lastIndex - firstIndex + 1;
            if (transact.qtySn < inventoriesToTake) {
                qtySnError = true;
            }
            if (transact.qtySn > inventoriesToTake) {
                lessInventoryWarning = true;
            }
            currentTransact.shelfLifeExpire = self.dateToFrmtDateDetailed(currentTransact.shelfLifeExpire);
            const currentInventoryList = firstIndex === -1 ? [] : sortedInventories.splice(firstIndex, inventoriesToTake)
                .map(inventory => inventory.inventoryItemNumber);
            groupedInventories.push({ "transact": currentTransact, "inventoryList": currentInventoryList });
        });

        // const invalidRows = selectedRows
        //     ? selectedRows.filter(inventory => inventory.shelfLifeExpirationDate !== moment(self.domain.currentSelectedRI.shelfLifeExpire).format('MM/DD/YYYY'))
        //     : [];

        return new Promise((resolve, reject) => {
            if (qtySnError) {
                this.messageDialogBoxService.show(this.vari[0].MORE_INVENTORY_RECORDS_SELECTED, this.enums.MESSAGE_DIALOG_BOX.OK);
            // } else if (invalidRows.length > 0) {
            //     self.invalidInventories = invalidRows;
            //     self.invalidInventoryGridConfig = new GridController().getGridDefaultConfig();
            //     angular.element('#riinvalidinventories').modal('show');
            } else if (lessInventoryWarning) {
                self.messageDialogBoxService.show(this.vari[0].SELECTED_INVENTORIES_LESS_THAN_RECEIVER_QUANTITY, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve(groupedInventories);
                        }
                    });
            } else {
                resolve(groupedInventories);
            }
        });
    }

    riInventoryMasterClickOk(selectedRows) {
        const self = this;
        if (!selectedRows || (selectedRows && selectedRows.length === 0)) {
            angular.element('#riinventorymastermodal').modal('hide');
            return self.resolveInventoryPromise();
        }
        self.validateAndGroupInventories(selectedRows)
            .then(groupedInventories => {
                const params = {
                    "transactList": groupedInventories,
                    "businessUnit": self.userData.businessUnit,
                    "inspectedBy":  self.domain.currentSelectedRI.inspBy
                };
                self.dataService.updateAssociatedInventories(params).then(data=> {
                    //For fetching updated RI transacts
                    let paramsForRefetchingRiIdent = {};
                    paramsForRefetchingRiIdent.risn = self.domain.currentSelectedRI.risn;
                    paramsForRefetchingRiIdent.businessUnit = self.userData.businessUnit;
                    self.dataService.getRIIdent(paramsForRefetchingRiIdent).then(data => {
                        $log.info("getRIIdent results: ", data);
                        if (data.data.message) {
                            self.warningMessage = self.getVariMessage(data.data.message);
                            angular.element('#warningMessRiIdent').modal('show');
                        } else {
                            self.domain.modifiedRiIdentRec.transactList = angular.copy(data.data.transactList);
                        }
                        angular.element('#riinventorymastermodal').modal('hide');
                        self.resolveInventoryPromise();
                    });
                });
            });
    }

    riInventoryMasterClickCancel() {
        this.resolveInventoryPromise();
    }

    riAssocaitedSubTierSuppliersCLickOk() {
        this.riSubTierAssociationsToSave =  [];
        if ( !this.domain.saveRiSubTiersFromInitiation ) {
            return new Promise((resolve, reject) => {
                resolve();
            });
        }

        return this.validateAssociatedSubTierSuppliers().then(response => {
            if (response) {
                for (let i = 0; i < this.domain.currentSelectedAssociatedSubTierSuppliers.length; i++) {
                    let associatedSubTier = {};
                    associatedSubTier.riRecordPk = this.domain.currentSelectedRI.riRecordPk;
                    associatedSubTier.businessUnit = this.userData.businessUnit;
                    associatedSubTier.subTierName = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierName;
                    associatedSubTier.subTierNumber = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierNumber;
                    this.riSubTierAssociationsToSave.push(associatedSubTier);
                }
            }
        });
    }

    RIInitiationClickCancel() {
        this.unlockRecord(this.domain.currentSelectedRI.risn);
        this.hideRiInitiationModal();
    }

    RIInitiationClickOK() {
        this.riAssocaitedSubTierSuppliersCLickOk().then(() => {
            if (this.domain.modifiedRiIdentRec.riRecord.inspOrigin == "R") {
                this.selectSI().then(() => {
                    if (this.validMatchingSiWithReceiver) {
                        this.integrateInventory().then(() => {
                            if (this.domain.riSetup.skipactive == "T" && this.domain.modifiedRiIdentRec.riRecord.inspOrigin == "R"
                                && this.domain.skipMaster && this.domain.skipMaster.useAsSkipLot == "T") {
                                let qlotReq = (this.domain.skipMaster.qualLotsReq ? this.domain.skipMaster.qualLotsReq : 0);
                                let qlotComplete = (this.domain.skipMaster.qualLotsCompl ? this.domain.skipMaster.qualLotsCompl : 0);
                                let lotsSkipped = (this.domain.skipMaster.lotsSkipped ? this.domain.skipMaster.lotsSkipped : 0);
                                let skipLots = (this.domain.skipMaster.skipFrequency ? this.domain.skipMaster.skipFrequency : 0);
                                let dateInspected = this.domain.skipMaster.lastInspection ? this.domain.skipMaster.lastInspection : null;
                                let currentDate = new Date();
                                let differenceInTime = dateInspected ? (currentDate.getTime() - new Date(dateInspected).getTime()) : 0;
                                let differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));
                                let overrideDays = this.domain.skipMaster.overrideDays ? this.domain.skipMaster.overrideDays : 0;

                                if (qlotComplete >= qlotReq && lotsSkipped < skipLots && (dateInspected == null || overrideDays == null || overrideDays == 0 || differenceInDays <= overrideDays)) {
                                    // show skip lot screen
                                    this.openSkipLotModal();
                                // } else if (qlotComplete < qlotReq) {
                                //     // increment qualLotsCompl then initiate
                                //     qlotComplete++;
                                //     this.domain.skipMaster.qualLotsCompl = qlotComplete;
                                //     let params = {
                                //         "riMaster": this.domain.skipMaster
                                //     };
                                //     this.receivingInspectionService.saveRiMaster(params);
                                //     // this.openRiNcHistoryModal();
                                //     this.doInitiation();
                                } else {
                                    // this.openRiNcHistoryModal();
                                    this.doInitiation();
                                }
                            } else {
                                // need to inspect, initiate
                                // this.openRiNcHistoryModal();
                                this.doInitiation();
                            }
                        });
                    } else {
                        this.riSelectSIModalHasClosed = false;
                        this.validMatchingSiWithReceiver = true;
                    }
                });
            } else {
                this.doInitiation();
            }
        });
    }

    selectSI () {
        this.selectSIDefer = this.$q.defer();
        if (!this.riSelectSIModalHasClosed) {
            if (this.domain.riSetup.activateSrcInsp == 'T') {
                openRiSelectSIModal();
            } else {
                this.selectedSIRecord = null;
                this.autoFillWithSelectedSI = false;
                this.selectSIDefer.resolve([]);
            }
        } else {
            this.selectSIDefer.resolve([]);
        }
        return this.selectSIDefer.promise;
    }

    validateSiAndReceiverCombination() {
        let params = {};
        params.risn = this.selectedSIRecord.risn;
        params.businessUnit = this.userData.businessUnit;
        this.receivingInspectionService.getRIIdent(params).then(data => {
            $log.info("getRIIdent results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessRiIdent').modal('show');
                this.validMatchingSiWithReceiver = false;
                this.selectSIDefer.resolve([]);
            } else {
                let serialOrTraceabilityFailureMessage = this.validatingMatchingSiRecord(data.transactList);
                if (this.isNullOrEmpty(serialOrTraceabilityFailureMessage)) {
                    this.validMatchingSiWithReceiver = true;
                    this.selectSIDefer.resolve([]);
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(serialOrTraceabilityFailureMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.validMatchingSiWithReceiver = false;
                        this.selectSIDefer.resolve([]);
                    });
                }
            }
        });
    }

    compareSerialsNumbersWithMatchingSi(siRecTransactList) {
        let siSerials = siRecTransactList.map( siTrans => {
            if (!this.isNullOrEmpty(siTrans.beginningSn)) {
                return siTrans.beginningSn;
            }
        });

        let receiverTransactList = _.get(this.domain, 'modifiedRiIdentRec.transactList', []);

        let receiverSerials = receiverTransactList.map( receiverSerial => {
            if (!this.isNullOrEmpty(receiverSerial.beginningSn)) {
                return receiverSerial.beginningSn;
            }
        });

        if (siSerials.length == 0 || receiverSerials.length == 0) {
            return "";
        }

        return receiverSerials.every( serial => {
            return siSerials.includes(serial);
        } ) ? "" : "THE_RECEIVER_SERIALS_DOES_NOT_MATCH_WITH_LINKED_SI_SERIAL" ;
    }

    compareTraceabilityWithMatchingSi(siRecTransactList) {
        let receiverTransactList = _.get(this.domain, 'modifiedRiIdentRec.transactList', []);
        if (receiverTransactList.length == 0 || siRecTransactList.length == 0) {
            return "";
        }
        return receiverTransactList.every((receiverTrans) => {
            return siRecTransactList.some( (siRecTrans) => {
                return this.isMatchingTraceableRec(receiverTrans, siRecTrans);
            });
        }) ? "" : "THE_RECEIVER_TRACEABILITY_DOES_NOT_MATCH_WITH_LINKED_SI_TRACEABILITY";
    }

    isMatchingTraceableRec(receiverTrans, siRecordTrans) {
        return receiverTrans.beginningSn == siRecordTrans.beginningSn
                && receiverTrans.traceCode == siRecordTrans.traceCode
                && receiverTrans.heatCode == siRecordTrans.heatCode
                && receiverTrans.lotCode == siRecordTrans.lotCode
                && receiverTrans.dateCode == siRecordTrans.dateCode;
    }

    validatingMatchingSiRecord(siRecTransactList) {
        let warningMessage = this.compareSerialsNumbersWithMatchingSi(siRecTransactList);
        if (!this.isNullOrEmpty(warningMessage)) {
            return warningMessage;
        }
        warningMessage = this.compareTraceabilityWithMatchingSi(siRecTransactList);
        return warningMessage;
    }

    riSelectSIClickOk (siRecord) {
        this.riSelectSIModalHasClosed = true;
        this.selectedSIRecord = siRecord;
        if (siRecord) {
            if (this.domain.riSetup.autofillRcvrCrit == 'M') {
                this.messageDialogBoxService.show(this.getVariMessage('AUTOFILL_RI_CRITERIA_WITH_SI_CRITERIA'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    this.autoFillWithSelectedSI = choice == this.enums.MESSAGE_DIALOG_BOX.YES;
                });
            } else if (this.domain.riSetup.autofillRcvrCrit == 'A') {
                this.autoFillWithSelectedSI = true;
            } else {
                this.autoFillWithSelectedSI = false;
            }
            if (this.autoFillWithSelectedSI) {
                this.validateSiAndReceiverCombination();
            } else {
                this.selectSIDefer.resolve([]);
            }
        } else {
            this.autoFillWithSelectedSI = false;
            this.selectSIDefer.resolve([]);
        }
    }

    riSelectSIClickCancel () {
        this.riSelectSIModalHasClosed = true;
        this.selectedSIRecord = null;
        this.autoFillWithSelectedSI = false;
        this.selectSIDefer.resolve([]);
    }

    doInitiation() {
        if (this.domain.initiationData.faiIncomplete == 'T') {
            this.messageDialogBoxService.show(this.getVariMessage('FAI_ON_FILE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.domain.initiationData.faiIncomplete = 'F';
                }
                this.actuallyDoInitiation(true, false);
            });
        } else {
            this.actuallyDoInitiation(true, false);
        }
    }

    actuallyDoInitiation (checkForAutomation) {
        this.domain.suffixFocusId = 'Initiation';
        this.skipUsingSourceInspection = false;
        this.skipUsingCertifiedSupPart = false;
        this.sourceInspectionUsed = null;

        let serialList = angular.copy(this.domain.modifiedRiIdentRec.transactList);
        serialList.forEach(item => {
            item.dateTransact = this.dateToFrmtDate(item.dateTransact);
            item.shelfLifeExpire = this.dateToFrmtDate(item.shelfLifeExpire);
        });

        let params = {
            ...this.domain.initiationData,
            "serialList":               serialList,
            "initialize":               true,
            "businessUnit":             this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            "risn":                     this.domain.modifiedRiIdentRec.riRecord.risn,
            "userAcceptedWarnings":     this.domain.modifiedRiIdentRec.userAcceptedWarnings,
            "riSubTierAssociations":    this.riSubTierAssociationsToSave,
            "checkForAutomation":       checkForAutomation,
            "selectedSourceInspection": this.selectedSIRecord ? this.selectedSIRecord.risn : null,
            "reinspect":                this.domain.modifiedRiIdentRec.riRecord.reinspect
        };
        this.saveFunction = this.RIInitiationClickOK;
        return this.receivingInspectionService.getRiCriteriaList(params).then(data => {
            if (data.message) {
                if (data.message == 'RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART') {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.actuallyDoInitiation(false);
                        } else {
                            this.skipUsingCertifiedSupPart = true;
                            this.doSkipLot({}, false);
                        }
                    });
                } else if (data.message == 'MATCHING_SOURCE_INSPECTION_FOUND') {
                    let sourceInspection = (this.selectedSIRecord && this.selectedSIRecord.receiverNum) ? this.selectedSIRecord.receiverNum : data.sourceInspection;
                    let message = this.getVariMessage(data.message);
                    message = message.replace("%1%", sourceInspection);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                        if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.actuallyDoInitiation(false);
                        } else {
                            this.skipUsingSourceInspection = true;
                            this.sourceInspectionUsed = sourceInspection;
                            this.doSkipLot({}, false);
                        }
                    });
                } else {
                    this.performNextStep = this.actuallyDoInitiation;
                    this.performNextStepParams = [ checkForAutomation ];
                    this.handleValidationErrors(data.message);
                }
            } else {
                this.hideRiInitiationModal();
                this.openRiNcHistoryModal();
                this.domain.initiationCriteria = true;
                let promise;
                if (this.autoFillWithSelectedSI && this.selectedSIRecord) {
                    promise = this.populateRiCriteriaFromSI();
                } else {
                    promise = this.$q.resolve([]);
                }
                if (this.selectedSIRecord) {
                    promise = promise.then(() => this.updateSiRecord());
                }
                promise.then(() => {
                    this.unlockRecord(this.domain.currentSelectedRI.risn);
                    // this.domain.actualCriteriaGridData = data.riCriteriaRecords;
                    // this.domain.RICriteriaListData = angular.copy(data.riCriteriaRecords);
                    // if (this.$state.current.name == "app.receivinginspection.receivinginspectioncriteria") {
                    //     this.segmentScope.$broadcast('RELOAD_CRITERIA_TAB');
                    // } else {
                    this.$state.go('app.receivinginspection.receivinginspectioncriteria', {}, { 'reload': 'app.receivinginspection.receivinginspectioncriteria' });
                    // }
                });
            }
        });
    }

    populateRiCriteriaFromSI() {
        let params = {
            "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
        };
        return this.dataService.getRiCriteriaList(params).then(result => result.data).then(data => {
            let params1 = {
                "businessUnit": this.userData.businessUnit,
                "risn":         this.selectedSIRecord.risn
            };
            // We are reloading this as there appears to be issues with the output of getRiCriteriaList() on initiation.
            return this.dataService.getRiCriteriaList(params1).then(result => result.data).then(data1 => {
                let criteria = data.riCriteriaRecords;
                let siCriteria = new Map();
                for (let row of data1.riCriteriaRecords) {
                    siCriteria.set(`${row.critCode}:${row.critRev}`, { "passQty": row.passQty, "failQty": row.failQty, 'attribute': row.attribute });
                }
                for (let row of criteria) {
                    let key = `${row.critCode}:${row.critRev}`;
                    if (siCriteria.has(key)) {
                        let qtys = siCriteria.get(key);
                        row.passQty = row.sampleSize < qtys.passQty ? row.sampleSize : qtys.passQty;
                        row.failQty = row.sampleSize < qtys.failQty ? row.sampleSize : qtys.failQty;
                        row.attribute = qtys.attribute;
                        row.operationStatus = "SOURCE";
                    }
                }
                return this.saveRiCriteria(criteria);
            });
        });
    }

    updateSiRecord() {
        let params = {
            "businessUnit":   this.selectedSIRecord.businessUnit,
            "risn":           this.selectedSIRecord.risn,
            "totalQtyChange": this.domain.modifiedRiIdentRec.riRecord.lotQty
        };
        return this.dataService.updateSiRecordTotalQty(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    saveRiCriteria(rowData) {
        let deferred = this.$q.defer();
        if (!rowData || rowData.length == 0) {
            deferred.resolve([]);
            return deferred;
        }
        let saveInspectionRowRequestDTO = {
            "risn":                 this.domain.modifiedRiIdentRec.riRecord.risn,
            "businessUnit":         this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            "riCriteriaRecords":    [],
            "userAcceptedWarnings": [],
            "disableValidation":    true,
            "inspOrigin":           this.domain.modifiedRiIdentRec.riRecord.inspOrigin
        };
        let saveChecks = {
            "isNewCriteriaRow":             false,
            "isNewMeasurement":             false,
            "isTextRevised":                false,
            "isBlankInstRevised":           false,
            "isSuppressedCriteriaClearing": false
        };
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                rowData[i].isNewCriteriaRow = false;
                rowData[i].isNewMeasurement = false;
                rowData[i].isTextRevised = false;
                rowData[i].isBlankInstRevised = false;
                rowData[i].isSuppressedCriteriaClearing = false;
            }
        }
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                saveInspectionRowRequestDTO.isCriteriaRowSaving = true;
                saveInspectionRowRequestDTO.riCriteriaRecords.push(angular.merge({}, saveChecks, rowData[i]));
            }
        }

        this.dataService.riSaveRiCriteriaList(saveInspectionRowRequestDTO).then(result => result.data).then(data => {
            deferred.resolve(true);
        });
        return deferred.promise;
    }

    doSkipLot(params, useCashedParam = true) {
        let params_ = {
            ...this.domain.initiationData
        };
        if (!useCashedParam) {
            params.risn = this.domain.modifiedRiIdentRec.riRecord.risn;
            params.businessUnit = this.domain.modifiedRiIdentRec.riRecord.businessUnit;
            params.transactList = this.domain.modifiedRiIdentRec.transactList;
            params.userAcceptedAllWarnings = false;
            params_ = angular.merge({}, params_, params);
        } else {
            params_ = this.domain.skipLotParamsCashed;
            params_.userAcceptedAllWarnings = this.domain.savedDataConfirmMsgs.length == 0;
            params_ = angular.merge({}, params_, params);
        }
        params_.skipUsingSourceInspection = this.skipUsingSourceInspection;
        params_.skipUsingCertifiedSupPart = this.skipUsingCertifiedSupPart;
        params_.sourceInspectionUsed = this.sourceInspectionUsed;
        $log.info("doSkipLot params: ", params_);
        this.domain.skipLotParamsCashed = params_;
        this.dataService.skipRiInspect(params_).then(result => {
            $log.info("skipRiInspect result: ", result);
            let data = result.data;
            if (data.message) {
                this.performNextStep = this.doSkipLot;
                this.handleValidationErrors(data.message);
            } else {
                angular.element('#riskiplotmodal').modal('hide');
                this.hideRiInitiationModal();
                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                this.domain.recordIsEdited = false;
                if (this.state.current.name == "app.receivinginspection.receivinginspectionidentification") {
                    this.$state.go("app.receivinginspection.receivinginspectionidentification", {}, { "reload": 'app.receivinginspection.receivinginspectionidentification' });
                }
            }
            this.unlockRecord(this.domain.currentSelectedRI.risn);
        });
    }

    // Validation part

    handleValidationErrors(message, isFromRiIdentificationSave) {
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
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];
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
                    dkey = self.domain.displayLabelID[key] ? self.domain.displayLabelID[key] : key;
                    if (str) {
                        if (self.vari[0][dkey]) {
                            errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                        } else {
                            errorMsg += (str.replace("%1%", dkey.split(', ').map(part => self.vari[0][part]).join(', ')) + '\n');
                        }
                    } else {
                        errorMsg += `${ekey}\n`.replace("%1%", self.vari[0][dkey]);
                    }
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
                this.unlockRecord(this.domain.currentSelectedRI.risn);
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs && this.domain.savedDataConfirmMsgs.length > 0) {
                    angular.element('#riconfirmmodal').modal('show');
                    this.showNextWarningMessage();
                }
            }
            if (!isFromRiIdentificationSave) {
                this.scope.$broadcast('RECEIVING_INSPECTION_INITIALIZE_LAYOUT');
            }
        }
    }

    showNextWarningMessage() {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];
            let dkey = this.domain.displayLabelID[key] ? this.domain.displayLabelID[key] : key;
            let messageToReplace = this.generateMessageUsingMultipleKeys(dkey);
            this.domain.focusId = key;
            let createWarningMessage;
            if (this.vari[0][ekey]) {
                createWarningMessage = this.vari[0][ekey];
            } else {
                createWarningMessage = ekey ? ekey : 'undefined';
            }
            createWarningMessage = createWarningMessage.replace("%1%", messageToReplace);
            this.confirmMessage = createWarningMessage;
        } else {
            angular.element('#riconfirmmodal').modal('hide');
            this.domain.focusId = "";
            if (this.performNextStep) {
                if (this.objectIsEmpty(this.performNextStepParams)) {
                    this.performNextStepParams = [];
                }
                this.performNextStep(...this.performNextStepParams);
            }
        }
    }

    confirmModalClickYes() {
        var self = this;
        let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
            return element[0] == self.domain.focusId;
        });

        if (index > -1) {
            this.domain.savedDataConfirmMsgs.splice(index, 1);
            if (this.domain.modifiedRiIdentRec.userAcceptedWarnings) {
                this.domain.modifiedRiIdentRec.userAcceptedWarnings.push(this.domain.focusId);
            }
        }
        this.showNextWarningMessage();
    }

    confirmModalClickNo() {
        angular.element('#riconfirmmodal').modal('hide');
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
        if (this.previewCriteriaFields.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.previewCriteriaFields.partNumber);
        }

        let params = angular.copy(this.previewCriteriaFields);

        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        params.preview = true;

        this.receivingInspectionService.getRiCriteriaList(params).then(data => {
            $log.info("previewCriteria results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#riinspwarningmodal').modal('show');
            } else {
                if (data.riCriteriaRecords && data.riCriteriaRecords.length > 0) {
                    this.domain.previewCriteria = true;
                    this.domain.actualCriteriaGridData = data.riCriteriaRecords;
                    this.domain.RICriteriaListData = angular.copy(data.riCriteriaRecords);
                    if (this.$state.current.name == "app.receivinginspection.receivinginspectioncriteria") {
                        this.segmentScope.$broadcast('RELOAD_PREVIEW_CRITERIA_TAB');
                    } else {
                        this.$state.go('app.receivinginspection.receivinginspectioncriteria');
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
        this.lockRecord(this.domain.currentSelectedRI.risn).then(data => {
            if (this.domain.lockedSn == this.domain.currentSelectedRI.risn && !this.domain.lockedByOther) {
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
                    this.receivingInspectionService.getRIIdent(params).then(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.keyDataOriginalData = data.transactList ? data.transactList : [];
                            this.loadKeyDataGrid();
                        }
                    });
                }
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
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

    modifyKeyDataCancel() {
        this.isModifyKeyDataOkClicked = false;
        this.unlockRecord(this.domain.currentSelectedRI.risn);
    }

    createMapOfCorrespondingOldByNewSn() {
        let correspondingOldSnBySn = [];
        this.keyDataOriginalData.forEach(oldRow => {
            this.keyDataCurrentData.forEach(newRow => {
                if (oldRow.riTransactPk == newRow.riTransactPk && oldRow.beginningSn != newRow.beginningSn) {
                    correspondingOldSnBySn.push({ "oldSerialNum": oldRow.beginningSn, "newSerialNum": newRow.beginningSn });
                }
            });
        });
        return correspondingOldSnBySn;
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
                    this.messageDialogBoxService.show(this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.saveKeyDataToDb();
                        angular.element('#modifyKeyDataModal').modal('hide');
                    });
                } else {
                    this.unlockRecord(this.domain.currentSelectedRI.risn);
                }
            });
        } else {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.saveKeyDataToDb();
                angular.element('#modifyKeyDataModal').modal('hide');
            });
        }
    }

    getKeyDataGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.receivingInspectionService.getModifyKeyDataColumns(this.vari[0], this.$compile, this.scope);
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
                    self.receivingInspectionModifyKeyResultRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionModifyKeyResultRowData) {
                        this.currentSelectedKeyData = self.receivingInspectionModifyKeyResultRowData;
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
            if (e.row) {
                this.currentSelectedKeyData = e.row.data;
                this.currentSelectedKeyDataIndex = this.currentKeyDataResults.findIndex(row => row.riTransactPk == e.row.data.riTransactPk);
                this.changeSelectedKeyData();
            }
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
        this.saveKeyDataToDbFunction = this.saveKeyDataToDb;
        this.isModifyKeyDataOkClicked = true;
        let params = {
            "risn":                         this.domain.currentSelectedRI.risn,
            "businessUnit":                 this.userData.businessUnit,
            "transactList":                 this.keyDataCurrentData,
            "serialOnly":                   false,
            "userAcceptedWarnings":         this.userAcceptedWarnings ? this.userAcceptedWarnings : [],
            "riModifyKeyDataUpdateDTOList": this.createMapOfCorrespondingOldByNewSn()
        };
        this.receivingInspectionService.saveRITransactList(params).then(data => {
            if ( data.message ) {
                this.handleTransactListValidation(data.message);
            } else {
                this.keyDataOriginalData = data.transactList;
                this.isModifyKeyDataOkClicked = false;
                this.cancelKeyDataChanges();
                this.scope.$broadcast('RECEIVING_INSPECTION_RECORD_CHANGED');
            }
            this.unlockRecord(this.domain.currentSelectedRI.risn);
        });
    }

    // find forms

    openPartNumberFindForm() {
        this.findFormLoaded.tippartnumberfindform = true;
        this.timeout(() => {
            openPartNumberFindForm(this);
        }, 0);
    }
    partNumberFindFormGridClickOK(data) {
        this.previewCriteriaFields.partNumber = data[0].partNumber;
        angular.element('#partNumberQuery').modal('hide');
    }

    openPartGroupFindForm() {
        this.findFormLoaded.tippartgroupfindform = true;
        this.timeout(() => {
            angular.element('#partGroupQuery').modal('show');
            openPartGroupFindForm(this);
        }, 0);
    }
    partGroupFindFormGridClickOK(data) {
        this.previewCriteriaFields.partGroup = data[0].partGroup;
        angular.element('#partGroupQuery').modal('hide');
    }

    openCommodityFindForm() {
        this.findFormLoaded.tipcommodityfindform = true;
        this.timeout(() => {
            angular.element('#commodityQuery').modal('show');
            openCommodityFindForm(this);
        }, 0);
    }
    commodityFindFormGridClickOK(data) {
        this.previewCriteriaFields.commRefNum = data[0].commRefNum;
        angular.element('#commodityQuery').modal('hide');
    }

    openSupplierFindForm() {
        this.findFormLoaded.tipsupplierfindform = true;
        this.timeout(() => {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }
    supplierFindFormGridClickOK(data) {
        this.previewCriteriaFields.supplier = data.supplierNumber;
        angular.element('#supplierQuery').modal('hide');
    }
    validateSupplierAndGetSiteCodes() {

    }

    openManufacturerFindForm() {
        this.findFormLoaded.tipmanufacturerfindform = true;
        this.timeout(() => {
            this.fromKeyData = false;
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }, 0);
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
        this.findFormLoaded.tipcustomerfindform = true;
        this.timeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }
    customerFindFormGridClickOK(data) {
        this.previewCriteriaFields.customer = data[0].customer;
        angular.element('#customerQuery').modal('hide');
    }

    openWarehouseFindForm() {
        this.findFormLoaded.tipwarehousefindform = true;
        this.timeout(() => {
            angular.element('#warehouseQuery').modal('show');
            openWarehouseFindForm(this);
        }, 0);
    }
    warehouseFindFormGridClickOK(data) {
        this.previewCriteriaFields.warehouse = data.warehouse;
        angular.element('#warehouseQuery').modal('hide');
    }

    openPartFamilyFindForm() {
        this.findFormLoaded.tippartfamilyfindform = true;
        this.timeout(() => {
            angular.element('#partFamilyQuery').modal('show');
            openPartFamilyFindForm(this);
        }, 0);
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
        this.findFormLoaded.tipmanufacturerfindform = true;
        this.timeout(() => {
            openManufacturerFindForm(this);
            angular.element('#manufacturerQuery').modal('show');
        }, 0);
    }

    // Purchasing Details

    canViewPurchasingDetails() {
        return this.domain.currentSelectedRI && this.getInspStatus() && this.getInspStatus() != 'W' && this.domain.riSetup.activatePurchDetail != 'D';
    }

    openPurchasingDetail() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit
        };
        this.receivingInspectionService.riGetPurchasingDetail(params).then(data => {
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
                } else {
                    this.loadClauseIdNotes(null);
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
        gridConfig.columns = this.receivingInspectionService.getPurchasingDetailsColumns(this.vari[0]);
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
        if (clause) {
            this.getMemoText(clause.clauseMtsn).then(data => {
                this.timeout(() => {
                    this.clauseIdNotesText = data;
                }, 0);
            }).catch(err => {
                this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.clauseIdNotesText = '';
            });
            this.clauseAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          "RI",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        clause.businessUnit,
                "attachmentGrp":       clause.attachmentGrp,
                "viewingDoc":          false
            };
        } else {
            this.clauseIdNotesText = '';
            this.clauseAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          "RI",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        this.userData.businessUnit,
                "attachmentGrp":       0,
                "viewingDoc":          false
            };
        }
        this.setupAttachBars(this.clauseAttachSettings);
    }

    loadPoLineNotes() {
        if (this.riPoLineItem) {
            this.getMemoText(this.riPoLineItem.purchNotesMtsn).then(data => {
                this.timeout(() => {
                    this.poLineText = data;
                }, 0);
            }).catch(err => {
                this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.poLineText = '';
            });
            this.poLineAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          "RI",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        this.riPoLineItem.businessUnit,
                "attachmentGrp":       this.riPoLineItem.attachmentGrp,
                "viewingDoc":          false
            };
        } else {
            this.poLineText = '';
            this.poLineAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          "RI",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        this.userData.businessUnit,
                "attachmentGrp":       0,
                "viewingDoc":          false
            };
        }
        this.setupAttachBars(this.poLineAttachSettings);
    }

    loadPoHeaderNotes() {
        if (this.riPoLineItem) {
            this.getMemoText(this.riPoLineItem.purchHeaderNotesMtsn).then(data => {
                this.timeout(() => {
                    this.poLineHeaderText = data;
                }, 0);
            }).catch(err => {
                this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.poLineHeaderText = '';
            });
        } else {
            this.poLineHeaderText = '';
        }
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
                    this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).then(data => {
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
        return !this.domain.isScreenReadOnly && !this.domain.recordIsEdited && this.domain.riPwAdmin.alwInspReverse == 'T' && this.domain.currentSelectedRI
                    && this.domain.currentSelectedRI.risn && this.getInspStatus() != 'W' && !this.domain.readOnlyRiRecord;
    }

    clickReverseButton() {
        if (this.getInspStatus() == 'C') {
            this.messageDialogBoxService.show(this.getVariMessage('REVERSE_STARTED_WARN'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reverseInspection();
                }
            });
        } else if (this.getInspStatus() == 'S') {
            let hasModifiedRiRecord = this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord ? true : false;
            let record = hasModifiedRiRecord ? this.domain.modifiedRiIdentRec.riRecord : this.domain.currentSelectedRI;
            if (record.qtyOpen != record.lotQty) {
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
        this.receivingInspectionService.riReverseRiRecord(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.scope.$broadcast('RECEIVING_INSPECTION_RECORD_CHANGED');
            }
        });
    }

    openSourceCreateModal() {
        this.findFormLoaded.tipsourcecreate = true;
        this.timeout(() => {
            openSourceCreateModal(this);
        }, 0);
    }

    siCreateCallback(siData) {
        if (this.domain.receivingInspectionListData) {
            this.domain.receivingInspectionListData.splice(0, 0, siData);
        } else {
            this.domain.receivingInspectionListData = [ siData ];
        }
        this.domain.currentRIIndex = this.domain.currentRIIndex || this.domain.currentRIIndex === 0 ? this.domain.currentRIIndex + 1 : 0;
        this.segmentScope.$broadcast('ADD_SI_RECORD', siData);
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

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDateDetailed(currentDate);
        return currentDate;
    }

    hideRiInitiationModal() {
        this.domain.initiationRecordsSavedLocally = false;
        angular.element('#riinitiationmodal').modal('hide');
    }
}

export default ReceivingInspectionStateController;
