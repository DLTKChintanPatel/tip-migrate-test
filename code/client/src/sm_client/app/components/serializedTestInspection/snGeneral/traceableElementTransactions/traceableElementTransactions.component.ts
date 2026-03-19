'use strict';
import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {TraceableElementTransactionsService} from './traceableElementTransactions.service';
import {TraceableElementTransactionsDomain} from './traceableElementTransactions.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import * as lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
@Component({
	selector: 'traceable-element-transactions',
    templateUrl: './traceableElementTransactions.html',
    standalone: true,
    imports: [
        FormsModule,
        RouterModule,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TraceableElementTransactions extends BaseComponentController {
    traceableElementTransactionsService: TraceableElementTransactionsService;
    angularDataService: AngularDataService;
    domain: TraceableElementTransactionsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

	// ViewChild as signal
	headerButtonRowComponent = viewChild<GenericCodeMaintenanceHeaderButtonRowComponent>(GenericCodeMaintenanceHeaderButtonRowComponent);

    constructor(traceableElementTransactionsService: TraceableElementTransactionsService, traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService, router: Router) {
        super("traceableElementTransactions", tipSharedService.angularDataService, tipSharedService.navigationService, traceableElementTransactionsDomain, tipSharedService, router);

        this.domain = traceableElementTransactionsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.traceableElementTransactionsService = traceableElementTransactionsService;
        // Initialize objects to prevent undefined errors
        if (!this.domain.currentSelectedRecord()) {
            this.domain.currentSelectedRecord.set({});
        }
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.isShopFloorTransaction.set(this.tipSharedService.stateInfoService.getCurrentState().includes('shopfloorexecution'));
        this.domain.updateTabInfo();
        this.domain.allAttachmentBarSettings.set([]);
        this.activate();
        this.getSnSetUp();
        this.getNcPwadmin();
        if(this.domain.isShopFloorTransaction()){
            this.validateUnAuthorizedAccess('SFEfrmSfeProcess822');
        }else{
            this.validateUnAuthorizedAccess('SNfrmSnTransHist214');
        }
       
        var self = this;
        this.subscribeToEventQueueService(this.domain, 'OPERATION_CHANGED', ()=> {
             // self.activate();
        });
        super.activate();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, ()=> {
            this.createNewRecord();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, ()=> {
            this.cancelEdit();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, ()=> {
            this.saveDataToDb(false, false);
        });

        this.subscribeToEventQueueService(this.domain, 'UPDATE_RECORD_AND_SAVE', ()=> {
            this.saveDataToDb(false, false);
        });

        if(!this.domain.currentSelectedRecord()) {
            this.domain.currentSelectedRecord.set({});
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    createNewRecord() {
        this.domain.createNewDisable.set(true);
        this.domain.newRecord.set(true);

        const newRecord = {
            rstatus: "A",
            businessUnit: this.userData.businessUnit,
            gserialAssignPk: 0,
            isTextRevised: "F",
            revision: 1,
            whoModified: this.userData.loginId,
            dateModifiedString: null,
            serialnum: "",
            snsn: null,
            dateCodeQuantity: null,
            operator: this.userData.loginId,
            dateCode: "",
            heatCode: "",
            queTimeHrs: null,
            lotCode: "",
            traceCode: "",
            partRev: "",
            partNumber: "",
            inspectPartRevision: "",
            workOrder: "",
            operation: "",
            opcodeRevision: 1,
            prevWorkOrder: "",
            opdatetime: null,
            stepOrder: null,
            stepOrderSub: null,
            workShift: "",
            workCenter: "",
            opControlInspection: "F",
            opControlManufacturing: "F",
            opControlOsp: "F",
            factoryCode: "",
            nextOperation: "",
            locateCode: "",
            nextOperationStepOrder: null,
            nextOperationStepOrderSub: null,
            lineQty: null,
            ncLetter: "",
            accepted: "F",
            ncnumber: "",
            batchNumber: "",
            retestInsp: "F",
            defectnum: "",
            defectQty: null,
            component: "",
            compvend: "",
            siteCode: "",
            designate: "",
            operresp: "",
            genNcNumber: "",
            transHistMtsn: 0,
            attachmentGrp: 0,
            uidConfirmed: "F",
            whoUidConfirmed: "",
            dateUidConfirmed: null,
            storedUid: "",
            concatenatedUid: "",
            overrideBy: "",
            overrideMtsn: 0,
            isCommentRevised: "F",
            isAttachmentRevised: "F",
            fromHost: "F",
            reworkStep: "F"
        };

        this.domain.currentSelectedRecord.set(newRecord);
        this.navigate(['/app/traceableelementtransactions/traceableelementtransactionsformview'], {});
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings()).then(() => {
            this.domain.createNewDisable.set(false);
            this.domain.clearFlags();
            this.domain.currentSelectedRecord.set(lodash.cloneDeep(this.domain.originalRecord()));
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
        });
    }

    getSnSetUp () {
        this.traceableElementTransactionsService.getSnSetup().subscribe( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.snSetupObj.set(data.snSetup);
            }
        } );
    }

    getNcPwadmin() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.traceableElementTransactionsService.getNcPwAdmin(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ncPwAdmin.set(data.ncPwAdmin);
            }
        });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().TRACEABLE_ELEMENT_TRANSACTIONS);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.saveDataToDb(false, true);
                }
            });
    }

    deleteSelectedRecord() {
        this.saveDataToDb(true, false);
    }

    saveDataToDb (isDeleting, isReactivating) {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings()).then(() => {
            const currentRecord = this.domain.currentSelectedRecord();
            if (currentRecord) {
                currentRecord.opdatetime = dateToFrmtDate(currentRecord.opdatetime);
                currentRecord.commentText = this.removeHeadAndBodyTagsFromHTML(currentRecord.commentText);
                if (currentRecord.workOrder && (!isDeleting || currentRecord.snTransHistPk == 0)) {
                    this.angularDataService.addMRUEntry('workOrderMRU', currentRecord.workOrder);
                }
                if (currentRecord.partNumber && (!isDeleting || currentRecord.snTransHistPk == 0)) {
                    this.angularDataService.addMRUEntry('partNumberMRU', currentRecord.partNumber);
                }
                if (currentRecord.prevWorkOrder && (!isDeleting || currentRecord.snTransHistPk == 0)) {
                    this.angularDataService.addMRUEntry('workOrderMRU', currentRecord.prevWorkOrder);
                }
                if (currentRecord.workCenter && (!isDeleting || currentRecord.snTransHistPk == 0)) {
                    this.angularDataService.addMRUEntry('workCenterMRU', currentRecord.workCenter);
                }
                if (currentRecord.component && (!isDeleting || currentRecord.snTransHistPk == 0)) {
                    this.angularDataService.addMRUEntry('partNumberMRU', currentRecord.component);
                }
                if (currentRecord.compvend && (!isDeleting || currentRecord.snTransHistPk == 0)) {
                    this.angularDataService.addMRUEntry('supplierMRU', currentRecord.compvend);
                }
                let params = {
                    "snTransHistRecord": currentRecord,
                    "businessUnit":      currentRecord.businessUnit,
                    "isReactivating":    isReactivating ? true : false,
                    "isUpdating":        !isDeleting && currentRecord.snTransHistPk > 0 ? true : false,
                    "isCreating":        ( currentRecord.snTransHistPk != 0 && currentRecord.snTransHistPk > 0 ) ? false : true,
                    "isDeleting":        isDeleting ? true : false,
                };
                // if((params.isUpdating) && !this.validateData()){
                //     return;
                // }
                this.traceableElementTransactionsService.updateDelTraceElemTransactions( params ).subscribe( data =>{
                    if ( data.message ) {
                        if (data.message != "NO_CHANGES_MADE") {
                            this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        if (params.isCreating) {
                            this.domain.originalGridData.push(data.snTransHistRecord);
                            this.domain.currentGridResults.update(arr => [...arr, data.snTransHistRecord]);
                            this.domain.currentRecordIndex = this.domain.currentGridResults().length - 1;
                        } else if ( params.isUpdating && !params.isReactivating) {
                            let rowIndex = this.domain.originalGridData.findIndex(row => row.snTransHistPk == this.domain.currentSelectedRecord().snTransHistPk);
                            if ( rowIndex > -1 ) {
                                this.domain.originalGridData[rowIndex] = data.snTransHistRecord;
                            }
                            this.domain.currentGridResults.update(arr => {
                                const newArr = [...arr];
                                newArr[this.domain.currentRecordIndex] = data.snTransHistRecord;
                                return newArr;
                            });
                        } else if (params.isDeleting || params.isReactivating) {
                            if ( this.domain.originalGridData && this.domain.originalGridData.length > 0 ) {
                                let rowIndex = this.domain.originalGridData.findIndex(row => row.snTransHistPk == this.domain.currentSelectedRecord().snTransHistPk);
                                if ( rowIndex > -1 ) {
                                    this.domain.originalGridData.splice(rowIndex, 1);
                                }
                                this.domain.currentSelectedRecord.set({});
                                this.domain.originalRecord.set({});
                                this.navigate(['/app/traceableelementtransactions/traceableelementtransactionslist'], {});
                                return;
                            }
                            if ( this.domain.currentGridResults() && this.domain.currentGridResults().length > 0 ) {
                                this.domain.currentGridResults.update(arr => {
                                    const newArr = [...arr];
                                    newArr.splice(this.domain.currentRecordIndex, 1);
                                    return newArr;
                                });
                                if (this.domain.currentGridResults().length > 0) {
                                    if (this.domain.currentRecordIndex > 0) {
                                        this.domain.currentRecordIndex--;
                                    }
                                    this.domain.currentSelectedRecord.set(this.domain.currentGridResults()[this.domain.currentRecordIndex]);
                                    this.domain.originalRecord.set(lodash.cloneDeep(this.domain.currentSelectedRecord()));
                                } else {
                                    this.domain.currentSelectedRecord.set({});
                                    this.domain.originalRecord.set({});
                                }
                            }
                            if (!this.domain.originalGridData || this.domain.originalGridData.length == 0 ) {
                                this.navigate(['/app/traceableelementtransactions/traceableelementtransactionsquery'], {});
                            }
                            this.domain.dispatchEvent('DELETE_RECORD');
                            return;
                        }
                        this.setRecord( data.snTransHistRecord);
                    }
                });
            }
        });
    }

    setRecord(record) {
        this.domain.currentSelectedRecord.set(record);
        this.domain.originalRecord.set(lodash.cloneDeep(record));
        this.domain.createNewDisable.set(false);
        this.domain.newRecord.set(false);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }
}
