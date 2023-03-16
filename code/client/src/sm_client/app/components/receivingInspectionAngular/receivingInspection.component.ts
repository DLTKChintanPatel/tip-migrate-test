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

// import { openSourceCreateModal } from '../sourceInspection/sourceCreate/sourceCreate.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance } from '../grid/grid.controller';

import { openRIInventoryMasterModal } from './receivingInspectionModals/RIInventoryMaster/RIInventoryMaster.controller';
import { openRiSelectSIModal } from './receivingInspectionModals/riSelectSI/riSelectSI.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../attachmentBar/attachmentBar';
import moment from 'moment';
import _ from 'lodash';
import BaseComponentController from '../baseComponent.controller';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { ReceivingInspectionDomain } from './receivingInspection.domain';
import { ReceivingInspectionService } from './receivingInspection.service';
import { NotificationService } from '../../common/notification/notification.svc';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ReceivingInspectionCommonController } from './receivingInspectionCommonController';
import lodash from 'lodash';
import { dateToFrmtDate, dateToFrmtDateDetailed } from '../../utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from '../../utils/dxUtils/dxHtmlUtils';
import { isNullOrEmpty } from '../../utils/objectUtils';
import { TipGridConfig } from '../tipBasicComponents/grid/grid.types';
import { PartNumberFindFormComponent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WarehouseFindFormComponent } from '../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { PartGroupFindFormComponent } from '../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { CommodityFindFormComponent } from '../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { OperationFindFormComponent } from '../common/findFormAngular/operationFindForm/operationFindForm.component';
import { CustomerFindFormComponent } from '../common/findFormAngular/customerFindForm/customerFindForm.component';
import { SupplierFindFormComponent } from '../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent } from '../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { PartFamilyFindFormComponent } from '../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { TipDownloadFileComponent } from '../tipBasicComponents/tip-download-file/tip-download-file.component';
import { UpdateAssociatedInventoriesRequestDTO } from '../../common/dataservice/dto/updateAssociatedInventoriesRequestDTO.model';
import { firstValueFrom } from '../../utils/observableUtils';
import { RiTransactWithInventoriesDTO } from '../../common/dataservice/dto/riTransactWithInventoriesDTO.model';
import { TipGridDataSource } from '../tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { TipAttachmentBarComponent } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RITransactListRequestDTO } from '../../common/dataservice/dto/rITransactListRequestDTO.model';
import { RiTransactDTO } from '../../common/dataservice/dto/riTransactDTO.model';
import { DataSegmentFindFormComponent } from '../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
@Component({
    selector: 'receiving-inspection',
    templateUrl: './receivinginspection.html'
})
export class ReceivingInspection extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {

findFormLoaded:any;
RIPurchasingDetailsGridContainer: string;
keyDataGridContainer: string;
inspectionTypeList:any;
resolveInventoryPromise: any;
invalidInventoryListGridContainer:string;
riSubTierAssociationsToSave:any;
riSelectSIModalHasClosed: boolean;
isModifyKeyDataOkClicked: boolean;
validMatchingSiWithReceiver: boolean;
selectedSIRecord: any;
selectSIDefer: any;
autoFillWithSelectedSI: boolean;
skipUsingSourceInspection: boolean;
skipUsingCertifiedSupPart: boolean;
sourceInspectionUsed: string;
performNextStepParams: any;
keyDataGridDataSource: TipGridDataSource<RiTransactDTO>;
purchaseDetailsGridDataSource: TipGridDataSource<any>;
keyDataGridData: RiTransactDTO[];
keyDataModified: boolean;
keyDataModifiedRow: any;
keyDataSavedRow: any;
keyDataGridConfig: TipGridConfig<RiTransactDTO>;
receivingInspectionModifyKeyResultRowData: any[];
state: string;
@ViewChild('previewCriteria', { static: false }) previewCriteriaModal: ElementRef;
@ViewChild('modifyKeyDataModal', { static: false }) modifyKeyDataModal: ElementRef;
@ViewChild('purchasingDetails', { static: false }) purchasingDetails: ElementRef;
@ViewChild('RiProcessReportModal', { static: false }) riProcessReportModal: ElementRef;
@ViewChild('keyDataGrid') keyDataGridComponent: GridComponent;
@ViewChild('purchasingDetails') purchasingDetailsGridComponent: GridComponent;
@ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
    this.domain.partNumberFindForm.componentSetter(element);
}

@ViewChild(WarehouseFindFormComponent) set warehouseFindFormInit(element: WarehouseFindFormComponent) {
    this.domain.warehouseFindForm.componentSetter(element);
}

@ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(element: PartGroupFindFormComponent) {
    this.domain.partGroupFindForm.componentSetter(element);
}

@ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
    this.domain.commodityFindForm.componentSetter(element);
}

@ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
    this.domain.operationFindForm.componentSetter(element);
}

@ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
    this.domain.customerFindForm.componentSetter(element);
}

@ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
    this.domain.supplierFindForm.componentSetter(element);
}

@ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(element: ManufacturerFindFormComponent) {
    this.domain.manufacturerFindForm.componentSetter(element);
}

@ViewChild(PartFamilyFindFormComponent) set partFamilyFindFormInit(element: PartFamilyFindFormComponent) {
    this.domain.partFamilyFindForm.componentSetter(element);
}
@ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
    this.domain.dataSegmentFindForm.componentSetter(element);
}

@ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
@ViewChild("ClauseNoteEditor") clauseIdNotesHtmlEditorComponent: DxHtmlEditorComponent;   
@ViewChild("poLineTextEditor")poLineTextHtmlEditorComponent: DxHtmlEditorComponent;  
@ViewChild("poLineHeaderTextEditor") poLineHeaderTextHtmlEditorComponent: DxHtmlEditorComponent; 
@ViewChild("ClauseIdNotesAttachmentbar") clauseIdNotesAttachmentComponent: TipAttachmentBarComponent;
@ViewChild("poLineAttachmentbar") poLineAttachmentbarComponent: TipAttachmentBarComponent;
@ViewChild("poLineHeaderTextAttachmentbar") poLineHeaderTextAttachmentComponent: TipAttachmentBarComponent;



constructor( public receivingInspectionService: ReceivingInspectionService,  public receivingInspectionDomain : ReceivingInspectionDomain, 
    public notificationService: NotificationService, public tipShardService: TipSharedService) {
    super('receivingInpspection',  receivingInspectionService, receivingInspectionDomain, notificationService, tipShardService, false);
}

ngOnInit(): void {
super.onInit();
    this.findFormLoaded = {};
    this.RIPurchasingDetailsGridContainer = this.enums.RI_PURCHASING_DETAILS_GRID_CONTAINER;
    this.inspectionTypeList = [ 'F', 'L', 'P', 'E' ];
    this.keyDataGridContainer = this.enums.RI_MODIFY_KEY_DATA_GRID_CONTAINER;

    this.domain.currentKeyDataResults = [];
    this.domain.currentSelectedKeyDataIndex = 0;
    this.domain.currentSelectedKeyData = {};
    this.resolveInventoryPromise;
    this.invalidInventoryListGridContainer = this.enums.INVALID_INVENTORY_LIST_GRID_CONTAINER;
    this.riSubTierAssociationsToSave = [];
    this.riSelectSIModalHasClosed = false;
    this.isModifyKeyDataOkClicked = false;
    this.validMatchingSiWithReceiver = true;
    this.state = this.tipShardService.stateInfoService.stateInfo.currentState;
    this.activate();

}

ngAfterViewInit(): void {
    this.keyDataGridDataSource = new TipGridDataSource(
        this.domain.getOriginalKeyDataGridResult.bind(this.domain),
        this.domain.getCurrentKeyDataGridResult.bind(this.domain),
        this.domain.getCurrentKeyData.bind(this.domain),
        this.domain.getCurrentKeyDataIndex.bind(this.domain),
        this.domain.setCurrentKeyDataGridResult.bind(this.domain),
        this.domain.setCurrentKeyData.bind(this.domain),
        this.domain.setCurrentKeyDataIndex.bind(this.domain)
    );

    // this.purchaseDetailsGridDataSource = new TipGridDataSource(
    //     this.domain.getOriginalPurchaseDetailsGridResult.bind(this.domain),
    //     this.domain.getCurrentPurchaseDetailsGridResult.bind(this.domain),
    //     this.domain.getCurrentPurchaseDetails.bind(this.domain),
    //     this.domain.getCurrentPurchaseDetailsIndex.bind(this.domain),
    //     this.domain.setCurrentPurchaseDetailsGridResult.bind(this.domain),
    //     this.domain.setCurrentPurchaseDetails.bind(this.domain),
    //     this.domain.setCurrentPurchaseDetailsIndex.bind(this.domain)
    // );
}
ngOnDestroy(): void {
super.onDestroy();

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
    this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');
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
        this.domain.dispatchEvent('CANCEL_RECEIVING_INSPECTION_CHANGES');
    });
}

saveChanges() {
    let self = this;
    //todo 
    let promise = new Promise<string>((resolve)=>{});
    if (!self.tipSharedService.stateInfoService.stateInfo.currentState.includes('receivinginspectioncriteria')) {
        promise = saveAttachmentBars(self.domain.allAttachmentBarSettings);
    }
    promise.then(() => {
        let Promises = [];
        let preventCancelChanges = false;
        if (self.domain.isIdentificationTabEdited || self.domain.isResultsTabEdited) {
            let params = lodash.cloneDeep(self.domain.modifiedRiIdentRec);
            self.domain.suffixFocusId = '';
            self.saveFunction = self.saveChanges;
            params.riRecord.dateInsp = dateToFrmtDateDetailed(new Date(params.riRecord.dateInsp));
            params.riRecord.dateCreated = dateToFrmtDateDetailed(new Date(params.riRecord.dateCreated));
            params.calculatedShelfLifeExpirationDate = dateToFrmtDate(params.calculatedShelfLifeExpirationDate);
            _.forEach(params.transactList, item => {
                item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
            });
            let promise = new Promise((resolve, reject) => {
                self.receivingInspectionService.updateRiIdentificationRecord(params).subscribe(data => {
                    if (data.message) {
                        self.performNextStep = self.saveChanges;
                        self.handleValidationErrors(data.message, true);
                        preventCancelChanges = true;
                        resolve([]);
                    } else {
                        self.saveCustomElementsData().then(() => {
                            let oldMemo = self.domain.riIdentRec.riRecord.resultText;
                            self.domain.riIdentRec = lodash.cloneDeep(self.domain.modifiedRiIdentRec);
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
                setTimeout(()=>{
                    self.domain.cancelChanges();
                }, 0);
            }
            if (!preventCancelChanges) {
                self.domain.dispatchEvent('SAVE_RECEIVING_INSPECTION_CHANGES');
            }
        });
    });
}

openSkipLotModal() {
    this.findFormLoaded.riskiplotmodal = true;
setTimeout(() => {
        openRISkipLotModal();
    }, 0);
}

openInitiationModal() {
    this.lockRecord(this.domain.currentSelectedRI.risn).then(data => {
        if (this.domain.lockedSn == this.domain.currentSelectedRI.risn && !this.domain.lockedByOther) {
            if (this.tipShardService.stateInfoService.stateInfo.currentState.includes('receivinginspectionlist')) {
                let params: any = {};
                params.risn = this.domain.currentSelectedRI.risn;
                params.businessUnit = this.userData.businessUnit;
                this.receivingInspectionService.getRIIdent(params).subscribe(result => {
                    $log.info("getRIIdent results: ", result);
                    let data = result;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.tipShardService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let riRecord = data.riRecord;
                        // riRecord.dateInsp = riRecord.dateInsp ? new Date(riRecord.dateInsp) : null;
                        // riRecord.dateCreated = riRecord.dateCreated ? new Date(riRecord.dateCreated) : null;
                        riRecord.dateInsp = riRecord.dateInsp ? riRecord.dateInsp : null;
                        riRecord.dateCreated = riRecord.dateCreated ? riRecord.dateCreated : null;
                        this.domain.riIdentRec = data;
                        if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                            // this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                        }
                        this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
                    }
                });
            }
            this.domain.riAssociatedSubTierSuppliersGridData = [];
            this.riSelectSIModalHasClosed = false;
            this.findFormLoaded.riinitiationmodal = true;
            this.domain.initiationRecordsSavedLocally = true;
            this.domain.modifiedRiIdentRec.userAcceptedWarnings = [];
        setTimeout(() => {
                //todo
            // openRIInitiationModal(this);
            }, 0);
        } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
            this.tipShardService.messageDialogBoxAngularService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    });
}

cancelSerialModal() {
    this.unlockRecord(this.domain.currentSelectedRI.risn);
}

updateSiSerialList(data) {
    $log.info("updateSiSerialList");
    this.transactList = lodash.cloneDeep(data);
    this.saveRITransactList(true, true).then((res: any) => {
        if (res.yes) {
            this.reinspectRecord();
        }
        this.domain.modifiedRiIdentRec.transactList = res.transactList;
        this.domain.modifiedRiIdentRec.riRecord.isSerialized = (data.length) ? 'T' : 'F';
        this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (data.length) ? 'T' : 'F';
        //angular.element('#riserialnumber').modal('hide');
        this.saveRiRecord().then( () => {
            this.RIInitiationClickOK();
        });
    }).catch(err => {
        if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
            //angular.element('#riserialnumber').modal('hide');
        } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
            this.reinspectRecord();
        }
    });
}

openRiNcHistoryModal() {
    if (this.domain.riSetup.dispRiNcBthHst != 'N') {
        this.findFormLoaded.rinchistorymodal = true;
    setTimeout(() => {
            openRiNcHistoryModal();
        }, 0);
    }
}

integrateInventory() {
    return new Promise((resolve, reject) => {
        if (this.domain.riSetup.promptToAssociateInventory == 'F' || (this.domain.modifiedRiIdentRec.userAcceptedWarnings && this.domain.modifiedRiIdentRec.userAcceptedWarnings.length > 0)) {
            resolve("");
        } else {
            //Some reason riinventorymaster constructor is not getting call before calling openRIInventoryMasterModal
            // this.findFormLoaded.riinventorymaster = true;
            //setTimeout(() => {
                //todo
            //openRIInventoryMasterModal(this);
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
        currentTransact.shelfLifeExpire = dateToFrmtDateDetailed(currentTransact.shelfLifeExpire);
        const currentInventoryList = firstIndex === -1 ? [] : sortedInventories.splice(firstIndex, inventoriesToTake)
            .map(inventory => inventory.inventoryItemNumber);
        groupedInventories.push({ "transact": currentTransact, "inventoryList": currentInventoryList });
    });

    // const invalidRows = selectedRows
    //     ? selectedRows.filter(inventory => inventory.shelfLifeExpirationDate !== moment(self.domain.currentSelectedRI.shelfLifeExpire).format('MM/DD/YYYY'))
    //     : [];

    return new Promise((resolve, reject) => {
        if (qtySnError) {
            this.tipSharedService.messageDialogBoxAngularService.show(this.vari[0].MORE_INVENTORY_RECORDS_SELECTED, this.enums.MESSAGE_DIALOG_BOX.OK);
        // } else if (invalidRows.length > 0) {
        //     self.invalidInventories = invalidRows;
        //     self.invalidInventoryGridConfig = new GridController().getGridDefaultConfig();
        //     angular.element('#riinvalidinventories').modal('show');
        } else if (lessInventoryWarning) {
            self.tipSharedService.messageDialogBoxAngularService.show(this.vari[0].SELECTED_INVENTORIES_LESS_THAN_RECEIVER_QUANTITY, this.enums.MESSAGE_DIALOG_BOX.YESNO)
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
        //angular.element('#riinventorymastermodal').modal('hide');
        return self.resolveInventoryPromise();
    }
    self.validateAndGroupInventories(selectedRows)
        .then((groupedInventories:RiTransactWithInventoriesDTO[])  => {
            const params: UpdateAssociatedInventoriesRequestDTO = {
                "transactList": groupedInventories,
                "businessUnit": self.userData.businessUnit,
                "inspectedBy":  self.domain.currentSelectedRI.inspBy
            };
            self.receivingInspectionService.updateAssociatedInventories(params).subscribe(data=> {
                //For fetching updated RI transacts
                let paramsForRefetchingRiIdent: any = {};
                paramsForRefetchingRiIdent.risn = self.domain.currentSelectedRI.risn;
                paramsForRefetchingRiIdent.businessUnit = self.userData.businessUnit;
                self.receivingInspectionService.getRIIdent(paramsForRefetchingRiIdent).subscribe(data => {
                    $log.info("getRIIdent results: ", data);
                    if (data.message) {
                        self.warningMessage = self.getVariMessage(data.message);
                        //angular.element('#warningMessRiIdent').modal('show');
                        this.tipShardService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        self.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(data.transactList);
                    }
                    //angular.element('#riinventorymastermodal').modal('hide');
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
            resolve("");
        });
    }

    return this.validateAssociatedSubTierSuppliers().then(response => {
        if (response) {
            for (let i = 0; i < this.domain.currentSelectedAssociatedSubTierSuppliers.length; i++) {
                let associatedSubTier: any = {};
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
    this.selectSIDefer =  $.Deferred();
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
    let params: any = {};
    params.risn = this.selectedSIRecord.risn;
    params.businessUnit = this.userData.businessUnit;
    this.receivingInspectionService.getRIIdent(params).subscribe(data => {
        $log.info("getRIIdent results: ", data);
        if (data.message) {
            this.warningMessage = this.getVariMessage(data.message);
            //angular.element('#warningMessRiIdent').modal('show');
            this.tipShardService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            this.validMatchingSiWithReceiver = false;
            this.selectSIDefer.resolve([]);
        } else {
            let serialOrTraceabilityFailureMessage = this.validatingMatchingSiRecord(data.transactList);
            if (isNullOrEmpty(serialOrTraceabilityFailureMessage)) {
                this.validMatchingSiWithReceiver = true;
                this.selectSIDefer.resolve([]);
            } else {
                this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage(serialOrTraceabilityFailureMessage), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.validMatchingSiWithReceiver = false;
                    this.selectSIDefer.resolve([]);
                });
            }
        }
    });
}

compareSerialsNumbersWithMatchingSi(siRecTransactList) {
    let siSerials = siRecTransactList.map( siTrans => {
        if (!isNullOrEmpty(siTrans.beginningSn)) {
            return siTrans.beginningSn;
        }
    });

    let receiverTransactList = _.get(this.domain, 'modifiedRiIdentRec.transactList', []);

    let receiverSerials = receiverTransactList.map( receiverSerial => {
        if (!isNullOrEmpty(receiverSerial.beginningSn)) {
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
    if (isNullOrEmpty(warningMessage)) {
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
            this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage('AUTOFILL_RI_CRITERIA_WITH_SI_CRITERIA'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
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
        this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage('FAI_ON_FILE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.NO) {
                this.domain.initiationData.faiIncomplete = 'F';
            }
            this.actuallyDoInitiation(true);
        });
    } else {
        this.actuallyDoInitiation(true);
    }
}

actuallyDoInitiation (checkForAutomation) {
    this.domain.suffixFocusId = 'Initiation';
    this.skipUsingSourceInspection = false;
    this.skipUsingCertifiedSupPart = false;
    this.sourceInspectionUsed = null;

    let serialList = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
    serialList.forEach(item => {
        item.dateTransact = dateToFrmtDate(item.dateTransact);
        item.shelfLifeExpire = dateToFrmtDate(item.shelfLifeExpire);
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
    return this.receivingInspectionService.getRiCriteriaList(params).subscribe(data => {
        if (data.message) {
            if (data.message == 'RECEIPT_ELIGIBLE_FOR_CERTIFIED_PART') {
                this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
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
                this.tipShardService.messageDialogBoxAngularService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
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
                //promise = this.$q.resolve([]);
                promise = new Promise<any> ((resolve)=>{
                    resolve([]);
                })
            }
            if (this.selectedSIRecord) {
                promise = promise.then(() => this.updateSiRecord());
            }
            promise.then(() => {
                this.unlockRecord(this.domain.currentSelectedRI.risn);
                // this.domain.originalCriteriaGridData = data.riCriteriaRecords;
                // this.domain.RICriteriaListData = lodash.cloneDeep(data.riCriteriaRecords);
                // if (this.$state.current.name == "app.receivinginspection.receivinginspectioncriteria") {
                //     this.segmentScope.$broadcast('RELOAD_CRITERIA_TAB');
                // } else {
                this.tipShardService.uiRouter.stateService.go('app.receivinginspection.receivinginspectioncriteria', {}, { 'reload': 'app.receivinginspection.receivinginspectioncriteria' });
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
    return firstValueFrom(this.receivingInspectionService.getRiCriteriaList(params)).then(result => result).then(data => {
        let params1 = {
            "businessUnit": this.userData.businessUnit,
            "risn":         this.selectedSIRecord.risn
        };
        // We are reloading this as there appears to be issues with the output of getRiCriteriaList() on initiation.
        return firstValueFrom(this.receivingInspectionService.getRiCriteriaList(params1)).then(result => result).then(data1 => {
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
    return firstValueFrom(this.receivingInspectionService.updateSiRecordTotalQty(params)).then(result => result).then(data => {
        if (data.message) {
            this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    });
}

saveRiCriteria(rowData) {
    let deferred =  $.Deferred();
    if (!rowData || rowData.length == 0) {
        deferred.resolve([]);
        return deferred;
    }
    let saveInspectionRowRequestDTO: any = {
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
            saveInspectionRowRequestDTO.riCriteriaRecords.push(lodash.merge({}, saveChecks, rowData[i]));
        }
    }

    firstValueFrom(this.receivingInspectionService.riSaveRiCriteriaList(saveInspectionRowRequestDTO)).then(result => result).then(data => {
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
        params_ = lodash.merge({}, params_, params);
    } else {
        params_ = this.domain.skipLotParamsCashed;
        params_.userAcceptedAllWarnings = this.domain.savedDataConfirmMsgs.length == 0;
        params_ = lodash.merge({}, params_, params);
    }
    params_.skipUsingSourceInspection = this.skipUsingSourceInspection;
    params_.skipUsingCertifiedSupPart = this.skipUsingCertifiedSupPart;
    params_.sourceInspectionUsed = this.sourceInspectionUsed;
    $log.info("doSkipLot params: ", params_);
    this.domain.skipLotParamsCashed = params_;
    this.receivingInspectionService.skipRiInspect(params_).subscribe(result => {
        $log.info("skipRiInspect result: ", result);
        let data = result;
        if (data.message) {
            this.performNextStep = this.doSkipLot;
            this.handleValidationErrors(data.message);
        } else {
            //angular.element('#riskiplotmodal').modal('hide');
            this.hideRiInitiationModal();
            this.domain.riIdentRec = data;
            this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
            this.domain.recordIsEdited = false;
            if (this.tipShardService.stateInfoService.stateInfo.currentState == "app.receivinginspection.receivinginspectionidentification") {
                this.tipSharedService.uiRouter.stateService.go("app.receivinginspection.receivinginspectionidentification", {}, { "reload": 'app.receivinginspection.receivinginspectionidentification' });
            }
        }
        this.unlockRecord(this.domain.currentSelectedRI.risn);
    });
}

// Validation part

handleValidationErrors(message, isFromRiIdentificationSave?: any) {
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
        //angular.element('#riinspwarningmodal').modal('show');
        this.tipShardService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then((res:any)=>{
            if(res.OK){
                this.warningClickOk();
            }
        });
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
        // angular.element('#riinspwarningmodal').modal('show');
        this.tipShardService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then((res:any)=>{
            if(res.OK){
                this.warningClickOk();
            }
        });
            this.unlockRecord(this.domain.currentSelectedRI.risn);
        } else {
            // If there are Warnings, user must accept them to continue
            if (this.domain.savedDataConfirmMsgs && this.domain.savedDataConfirmMsgs.length > 0) {
                //ngular.element('#riconfirmmodal').modal('show');

                this.showNextWarningMessage();
            }
        }
        if (!isFromRiIdentificationSave) {
            this.domain.dispatchEvent('RECEIVING_INSPECTION_INITIALIZE_LAYOUT');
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
    //angular.element('#riconfirmmodal').modal('hide');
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
//angular.element('#riconfirmmodal').modal('hide');
    this.doFocus();
}

warningClickOk() {
    this.doFocus();
}

// Preview Criteria

openPreviewCriteriaModal() {
    //angular.element('#previewCriteria').modal('show');
    ($(this.previewCriteriaModal.nativeElement) as any).modal('show');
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

    let params = lodash.cloneDeep(this.previewCriteriaFields);

    params.risn = this.domain.currentSelectedRI.risn;
    params.businessUnit = this.userData.businessUnit;
    params.preview = true;

    this.receivingInspectionService.getRiCriteriaList(params).subscribe(data => {
        $log.info("previewCriteria results: ", data);
        if (data.message) {
            this.warningMessage = this.getVariMessage(data.message);
            //angular.element('#riinspwarningmodal').modal('show');
            this.tipShardService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then((res:any)=>{
                if(res.OK){
                    this.warningClickOk();
                }
            });
        } else {
            if (data.riCriteriaRecords && data.riCriteriaRecords.length > 0) {
                this.domain.previewCriteria = true;
                this.domain.originalCriteriaGridData = data.riCriteriaRecords;
                this.domain.RICriteriaListData = lodash.cloneDeep(data.riCriteriaRecords);
                if (this.tipSharedService.stateInfoService.stateInfo.currentState == "app.receivinginspection.receivinginspectioncriteria") {
                    this.domain.dispatchEvent('RELOAD_PREVIEW_CRITERIA_TAB');
                } else {
                    this.tipShardService.uiRouter.stateService.go('app.receivinginspection.receivinginspectioncriteria');
                }
            } else {
                this.warningMessage = this.vari[0].NO_CRIT_FOUND;
            // angular.element('#riinspwarningmodal').modal('show');
            this.tipShardService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then((res:any)=>{
                if(res.OK){
                    this.warningClickOk();
                }
            });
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
            this.domain.currentSelectedKeyData = {};
            this.domain.currentSelectedKeyDataIndex = 0;
            if (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.riRecord.risn == this.domain.currentSelectedRI.risn) {
                this.keyDataOriginalData = lodash.cloneDeep(this.domain.modifiedRiIdentRec.transactList);
                this.loadKeyDataGrid();
            } else {
                let params = {
                    "risn":         this.domain.currentSelectedRI.risn,
                    "businessUnit": this.userData.businessUnit
                };
                this.receivingInspectionService.getRIIdent(params).subscribe(data => {
                    if (data.message) {
                        this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.keyDataOriginalData = data.transactList ? data.transactList : [];
                        this.loadKeyDataGrid();
                    }
                });
            }
        } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
            this.tipShardService.messageDialogBoxAngularService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    });
}

loadKeyDataGrid() {
    let self = this;
    let data = this.keyDataOriginalData;
    this.domain.keyDataCurrentData = lodash.cloneDeep(data);
    this.keyDataModified = false;
    this.keyDataGridData = data;
    // this.keyDataMapSource = new DevExpress.data.DataSource({
    //     "store":    self.keyDataGridData.slice(),
    //     "paginate": false
    // });
    this.keyDataGridConfig = this.getKeyDataGridConfig();
    //angular.element('#modifyKeyDataModal').modal('show');
    ($(this.modifyKeyDataModal.nativeElement) as any).modal('show');
}

modifyKeyDataCancel() {
    this.isModifyKeyDataOkClicked = false;
    this.unlockRecord(this.domain.currentSelectedRI.risn);
}

createMapOfCorrespondingOldByNewSn() {
    let correspondingOldSnBySn = [];
    this.keyDataOriginalData.forEach(oldRow => {
        this.domain.keyDataCurrentData.forEach(newRow => {
            if (oldRow.riTransactPk == newRow.riTransactPk && oldRow.beginningSn != newRow.beginningSn) {
                correspondingOldSnBySn.push({ "oldSerialNum": oldRow.beginningSn, "newSerialNum": newRow.beginningSn });
            }
        });
    });
    return correspondingOldSnBySn;
}

modifyKeyDataClickOk() {
    let fromHost = false;
    for (let row of this.domain.keyDataCurrentData) {
        if (row.fromHost) {
            fromHost = true;
        }
    }
    if (fromHost) {
        this.warningMessage = this.vari[0].FROM_HOST_WARNING;
        this.tipShardService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.tipShardService.messageDialogBoxAngularService.show(this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.saveKeyDataToDb();
                //angular.element('#modifyKeyDataModal').modal('hide');
                });
            } else {
                this.unlockRecord(this.domain.currentSelectedRI.risn);
            }
        });
    } else {
        this.tipShardService.messageDialogBoxAngularService.show(this.vari[0].PLEASE_REVIEW_ANY_ADDITIONAL_RECORDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.saveKeyDataToDb();
            //angular.element('#modifyKeyDataModal').modal('hide');
        });
    }
}

getKeyDataGridConfig() {
    let gridConfig = GridComponent.getGridDefaultConfig(this.keyDataGridContainer); //Load default config from Grid Component
    let self = this;
    gridConfig.columns = this.receivingInspectionService.getModifyKeyDataColumns(this.vari[0]);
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
        this.keyDataGridDataSource.initializeSelectionOnContentReady(e.component, {
            changeRecordSelection: this.changeSelectedKeyData.bind(this),
            forceSelection: true
        });

        this.keyDataGridDataSource.applyFilterAndSortingChanges(e.component,{
            changeRecordSelection: this.changeSelectedKeyData.bind(this)
        });

    };

    gridConfig.onRowClick = (e) => {
        if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            this.domain.currentSelectedKeyData = e.data;
            this.domain.currentSelectedKeyDataIndex = this.domain.currentKeyDataResults.findIndex(row => row.riTransactPk == e.data.riTransactPk);
            this.changeSelectedKeyData();
        }
    };

    gridConfig.onRowUpdated = (e) => {
        this.keyDataModified = true;
    };

    gridConfig.onEditorPreparing = (e) => {
        if (e.row) {
            this.domain.currentSelectedKeyData = e.row.data;
            this.domain.currentSelectedKeyDataIndex = this.domain.currentKeyDataResults.findIndex(row => row.riTransactPk == e.row.data.riTransactPk);
            this.changeSelectedKeyData();
        }
    };
    return gridConfig;
}

changeSelectedKeyData() {
    let dataGrid = this.keyDataGridComponent.getGridInstance();
    dataGrid.selectRows([this.domain.currentSelectedKeyData], false);
}

allowKeyDataFirst() {
    return this.domain.currentSelectedKeyDataIndex != 0 && this.domain.currentKeyDataResults.length;
}

allowKeyDataPrev() {
    return this.domain.currentSelectedKeyDataIndex != 0 && this.domain.currentKeyDataResults.length;
}

allowKeyDataNext() {
    return this.domain.currentSelectedKeyDataIndex != this.domain.currentKeyDataResults.length - 1 && this.domain.currentKeyDataResults.length;
}

allowKeyDataLast() {
    return this.domain.currentSelectedKeyDataIndex != this.domain.currentKeyDataResults.length - 1 && this.domain.currentKeyDataResults.length;
}

canSaveKeyData() {
    return this.keyDataModified;
}

canCancelKeyData() {
    return this.keyDataModified;
}

firstKeyData() {
    this.domain.currentSelectedKeyDataIndex = 0;
    this.domain.currentSelectedKeyData = this.domain.currentKeyDataResults[this.domain.currentSelectedKeyDataIndex];
    this.changeSelectedKeyData();
}

prevKeyData() {
    this.domain.currentSelectedKeyDataIndex--;
    this.domain.currentSelectedKeyData = this.domain.currentKeyDataResults[this.domain.currentSelectedKeyDataIndex];
    this.changeSelectedKeyData();
}

nextKeyData() {
    this.domain.currentSelectedKeyDataIndex++;
    this.domain.currentSelectedKeyData = this.domain.currentKeyDataResults[this.domain.currentSelectedKeyDataIndex];
    this.changeSelectedKeyData();
}

lastKeyData() {
    this.domain.currentSelectedKeyDataIndex = this.domain.currentKeyDataResults.length - 1;
    this.domain.currentSelectedKeyData = this.domain.currentKeyDataResults[this.domain.currentSelectedKeyDataIndex];
    this.changeSelectedKeyData();
}

cancelKeyDataChanges() {
    if (this.canCancelKeyData()) {
        this.domain.currentSelectedKeyData = {};
        this.domain.currentSelectedKeyDataIndex = 0;
        this.loadKeyDataGrid();
    }
}

saveKeyDataToDb() {
    this.saveKeyDataToDbFunction = this.saveKeyDataToDb;
    this.isModifyKeyDataOkClicked = true;
    let params: RITransactListRequestDTO = {
        "risn":                         this.domain.currentSelectedRI.risn,
        "businessUnit":                 this.userData.businessUnit,
        "transactList":                 this.domain.keyDataCurrentData,
        "serialOnly":                   false,
        "userAcceptedWarnings":         this.userAcceptedWarnings ? this.userAcceptedWarnings : [],
        "riModifyKeyDataUpdateDTOList": this.createMapOfCorrespondingOldByNewSn()
    };
    this.receivingInspectionService.saveRITransactList(params).subscribe(data => {
        if ( data.message ) {
            this.handleTransactListValidation(data.message);
        } else {
            this.keyDataOriginalData = data.transactList;
            this.isModifyKeyDataOkClicked = false;
            this.cancelKeyDataChanges();
            this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');
        }
        this.unlockRecord(this.domain.currentSelectedRI.risn);
    });
}

// find forms

openPartNumberFindForm() {
    this.findFormLoaded.tippartnumberfindform = true;
setTimeout(() => {
    this.domain.partNumberFindForm.loadComponent().then((element)=>{
        element.showFindForm();
});
    }, 0);
}
partNumberFindFormGridClickOK(data) {
    this.previewCriteriaFields.partNumber = data[0].partNumber;
}

openPartGroupFindForm() {
    this.findFormLoaded.tippartgroupfindform = true;
setTimeout(() => {
    this.domain.partGroupFindForm.loadComponent().then((element)=>{
        element.showFindForm();
});
    }, 0);
}
partGroupFindFormGridClickOK(data) {
    this.previewCriteriaFields.partGroup = data[0].partGroup;
}

openCommodityFindForm() {
    this.findFormLoaded.tipcommodityfindform = true;
setTimeout(() => {
    this.domain.commodityFindForm.loadComponent().then((element)=>{
        element.showFindForm();
});
    }, 0);
}
commodityFindFormGridClickOK(data) {
    this.previewCriteriaFields.commRefNum = data[0].commRefNum;
}

openSupplierFindForm() {
    this.findFormLoaded.tipsupplierfindform = true;
setTimeout(() => {
        this.domain.supplierFindForm.loadComponent().then((element)=>{
            element.showFindForm();
    });
    }, 0);
}
supplierFindFormGridClickOK(data) {
    this.previewCriteriaFields.supplier = data.supplierNumber;
}
validateSupplierAndGetSiteCodes() {

}

openManufacturerFindForm() {
    this.findFormLoaded.tipmanufacturerfindform = true;
setTimeout(() => {
        this.fromKeyData = false;
        this.domain.manufacturerFindForm.loadComponent().then((element)=>{
            element.showFindForm(false);
    });
    }, 0);
}
manufacturerFindFormGridClickOK(data) {
    if (this.fromKeyData == true) {
        this.domain.currentSelectedKeyData.manufacturer = data[0].manufacturer;
        this.domain.currentSelectedKeyData.manufacturerDesc = data[0].manufacturerDesc;
    } else {
        this.previewCriteriaFields.manufacturer = data[0].manufacturer;
    }
}

openCustomerFindForm() {
    this.findFormLoaded.tipcustomerfindform = true;
setTimeout(() => {
    this.domain.customerFindForm.loadComponent().then((element)=>{
        element.showFindForm();
});
    }, 0);
}
customerFindFormGridClickOK(data) {
    this.previewCriteriaFields.customer = data[0].customer;
}

openWarehouseFindForm() {
    this.findFormLoaded.tipwarehousefindform = true;
setTimeout(() => {
    this.domain.warehouseFindForm.loadComponent().then((element)=>{
        element.showFindForm();
});
    }, 0);
}
warehouseFindFormGridClickOK(data) {
    this.previewCriteriaFields.warehouse = data.warehouse;
}

openPartFamilyFindForm() {
    this.findFormLoaded.tippartfamilyfindform = true;
setTimeout(() => {
        this.domain.partFamilyFindForm.loadComponent().then((element)=>{
                element.showFindForm();
        });
    }, 0);
}
partFamilyFindFormGridClickOK(data) {
    this.previewCriteriaFields.partFamily = data[0].partFamily;
}

openKeyDataManufacturerFindForm(index) {
    let data = this.domain.currentKeyDataResults[index];
    this.fromKeyData = true;
    this.domain.currentSelectedKeyData = data;
    this.domain.currentSelectedKeyDataIndex = index;
    this.changeSelectedKeyData();
    this.findFormLoaded.tipmanufacturerfindform = true;
setTimeout(() => {
        // openManufacturerFindForm(this);
        // angular.element('#manufacturerQuery').modal('show');
        this.domain.manufacturerFindForm.loadComponent().then((element)=>{
            element.showFindForm();
    });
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
    this.receivingInspectionService.riGetPurchasingDetail(params).subscribe(data => {
        if (data.message) {
            this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.clauseList = data.clauseList ? data.clauseList : [];
            this.riPoLineItem = data.riPoLineItem;
            this.purchasingDetailsConfig = this.getPurchasingDetailGridConfig();
        // angular.element('#purchasingDetails').modal('show');
        ($(this.purchasingDetails.nativeElement) as any).modal('show');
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
    let gridConfig =GridComponent.getGridDefaultConfig(this.RIPurchasingDetailsGridContainer);
    gridConfig.columns = this.receivingInspectionService.getPurchasingDetailsColumns(this.vari[0]);
    gridConfig.columnAutoWidth = true;
    gridConfig.onContentReady = (e) => {
        let dataGrid = this.purchasingDetailsGridComponent.getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length == 0) {
            e.component.selectRowsByIndexes([0]);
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
        setTimeout(() => {
                this.clauseIdNotesText = data;
            }, 0);
        }).catch(err => {
            this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        setTimeout(() => {
                this.poLineText = data;
            }, 0);
        }).catch(err => {
            this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        setTimeout(() => {
                this.poLineHeaderText = data;
            }, 0);
        }).catch(err => {
            this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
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
                this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).subscribe(data => {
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
        this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage('REVERSE_STARTED_WARN'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.reverseInspection();
            }
        });
    } else if (this.getInspStatus() == 'S') {
        let hasModifiedRiRecord = this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord ? true : false;
        let record = hasModifiedRiRecord ? this.domain.modifiedRiIdentRec.riRecord : this.domain.currentSelectedRI;
        if (record.qtyOpen != record.lotQty) {
            this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage('REVERSE_WAITING_ERR'), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage('REVERSE_WAITING_WARN'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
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
    this.receivingInspectionService.riReverseRiRecord(params).subscribe(data => {
        if (data.message) {
            this.tipShardService.messageDialogBoxAngularService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.domain.dispatchEvent('RECEIVING_INSPECTION_RECORD_CHANGED');
        }
    });
}

openSourceCreateModal() {
    this.findFormLoaded.tipsourcecreate = true;
setTimeout(() => {
        // openSourceCreateModal(this);
    }, 0);
}

siCreateCallback(siData) {
    if (this.domain.receivingInspectionListData) {
        this.domain.receivingInspectionListData.splice(0, 0, siData);
    } else {
        this.domain.receivingInspectionListData = [ siData ];
    }
    this.domain.currentRIIndex = this.domain.currentRIIndex || this.domain.currentRIIndex === 0 ? this.domain.currentRIIndex + 1 : 0;
    this.domain.dispatchEvent('ADD_SI_RECORD', siData);
}

getEditorConfigClauseNote() {
    let self = this;
    let editorConfig = getDefaultHtmlEditorConfig();
    editorConfig.height = 250;
    setHtmlConfigToComponent(this.clauseIdNotesHtmlEditorComponent, editorConfig);
}

getEditorConfigLineNotes() {
    let self = this;
    let editorConfig = getDefaultHtmlEditorConfig();
    editorConfig.height = 250;
    setHtmlConfigToComponent(this.poLineTextHtmlEditorComponent, editorConfig);

}

getEditorConfigHeaderNotes() {
    let self = this;
    let editorConfig = getDefaultHtmlEditorConfig();
    editorConfig.height = 250;
    setHtmlConfigToComponent(this.poLineHeaderTextHtmlEditorComponent, editorConfig);
}

getCurrentDate() {
    let currentDate: any = new Date();
    currentDate = dateToFrmtDateDetailed(currentDate);
    return currentDate;
}

hideRiInitiationModal() {
    this.domain.initiationRecordsSavedLocally = false;
    //angular.element('#riinitiationmodal').modal('hide');
}
openReportModal() {
    this.processReport = {
        'reportOption':               'selectedCurRi',
        'measurements':               'printWithCriteria',
        'includeDetailedMeasurement': true,
        'includeInspectionCriteria':  true,
        'includePurchasingDetail':    false,
        'includeToolNumbersList':     true,
        'includeImageOnHeader':       true,
        'printRelatedAttachments':    false,
        'printBarcodeForEachSN':      false,
        'showSqlQueryOnReport':       false
    };
    //.element('#RiProcessReportModal').modal('show');
    ($(this.riProcessReportModal.nativeElement) as any).modal('show');
}

downloadReport() {
    if (this.validateRequestData()) {
        let fields = this.prepParamsForReport();
        if (fields.risnList && fields.risnList > 0) {
            this.tipDownloadFileComponent.downloadFileFromServer({method: 'POST', name: 'ri/getRiReport', fields: fields});
        }
    }
}
}


