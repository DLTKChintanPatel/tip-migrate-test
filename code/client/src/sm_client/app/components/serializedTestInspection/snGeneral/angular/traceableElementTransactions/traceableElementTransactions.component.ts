// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from 'hlog';
import {UIRouter} from '@uirouter/angular';
import {TraceableElementTransactionsService} from './traceableElementTransactions.service';
import {TraceableElementTransactionsDomain} from './traceableElementTransactions.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { showFirstPane } from 'src/sm_client/app/components/splitter/splitter';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';

@Component({
	selector: 'traceable-element-transactions',
    templateUrl: './traceableElementTransactions.html'
  })
export class TraceableElementTransactions extends BaseComponentController implements OnInit, OnDestroy{
    traceableElementTransactionsService: TraceableElementTransactionsService;
    dataService: DataService;
    vari: any[];
    domain: TraceableElementTransactionsDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(traceableElementTransactionsService: TraceableElementTransactionsService,
        traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService) {
        super("traceableElementTransactions", tipSharedService.dataService, tipSharedService.uiRouter, traceableElementTransactionsDomain, tipSharedService);

        this.domain = traceableElementTransactionsDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.userData = this.dataService.getUser().getUserData();
        this.traceableElementTransactionsService = traceableElementTransactionsService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.isShopFloorTransaction = this.tipSharedService.rootScope.currentState.includes('shopfloorexecution')
        
        this.domain.allAttachmentBarSettings = [];
        this.activate();
        this.getSnSetUp();
        this.getNcPwadmin();
        this.validateUnAuthorizedAccess('SNfrmSnTransHist214');
        var self = this;
        this.subscribeToEventQueueService(this.domain, 'OPERATION_CHANGED', ()=> {
            // self.activate();
        });
        if ( self.domain.isShopFloorTransaction) {
            showFirstPane("ShopFloorSplitter");
        }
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

        if(!this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord = {};
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    createNewRecord() {
        // this.domain.recordCreationInProcess = true;
        // this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.domain.newRecord = true;

        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedRecord.rstatus = "A";
        this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;
        this.domain.currentSelectedRecord.gserialAssignPk = 0;
        this.domain.currentSelectedRecord.isTextRevised = "F";
        this.domain.currentSelectedRecord.revision = 1;
        this.domain.currentSelectedRecord.whoModified = this.userData.loginId;
        this.domain.currentSelectedRecord.dateModifiedString = null;
        this.domain.currentSelectedRecord.serialnum = "";
        this.domain.currentSelectedRecord.snsn = null;
        this.domain.currentSelectedRecord.dateCodeQuantity = null;
        this.domain.currentSelectedRecord.operator = this.userData.loginId;
        this.domain.currentSelectedRecord.dateCode = "";
        this.domain.currentSelectedRecord.heatCode = "";
        this.domain.currentSelectedRecord.queTimeHrs = null;
        this.domain.currentSelectedRecord.lotCode = "";
        this.domain.currentSelectedRecord.traceCode = "";
        this.domain.currentSelectedRecord.partRev = "";
        this.domain.currentSelectedRecord.partNumber = "";
        this.domain.currentSelectedRecord.inspectPartRevision = "";
        this.domain.currentSelectedRecord.workOrder = "";
        this.domain.currentSelectedRecord.operation = "";
        this.domain.currentSelectedRecord.opcodeRevision = 1;
        this.domain.currentSelectedRecord.prevWorkOrder = "";
        this.domain.currentSelectedRecord.opdatetime = null;
        this.domain.currentSelectedRecord.stepOrder = null;
        this.domain.currentSelectedRecord.stepOrderSub = null;
        this.domain.currentSelectedRecord.workShift = "";
        this.domain.currentSelectedRecord.workCenter = "";
        this.domain.currentSelectedRecord.opControlInspection = "F";
        this.domain.currentSelectedRecord.opControlManufacturing = "F";
        this.domain.currentSelectedRecord.opControlOsp = "F";
        this.domain.currentSelectedRecord.factoryCode = "";
        this.domain.currentSelectedRecord.nextOperation = "";
        this.domain.currentSelectedRecord.locateCode = "";
        this.domain.currentSelectedRecord.nextOperationStepOrder = null;
        this.domain.currentSelectedRecord.nextOperationStepOrderSub = null;
        this.domain.currentSelectedRecord.lineQty = null;
        this.domain.currentSelectedRecord.ncLetter = "";
        this.domain.currentSelectedRecord.accepted = "F";
        this.domain.currentSelectedRecord.ncnumber = "";
        this.domain.currentSelectedRecord.batchNumber = "";
        this.domain.currentSelectedRecord.retestInsp = "F";
        this.domain.currentSelectedRecord.defectnum = "";
        this.domain.currentSelectedRecord.defectQty = null;
        this.domain.currentSelectedRecord.component = "";
        this.domain.currentSelectedRecord.compvend = "";
        this.domain.currentSelectedRecord.siteCode = "";
        this.domain.currentSelectedRecord.designate = "";
        this.domain.currentSelectedRecord.operresp = "";
        this.domain.currentSelectedRecord.genNcNumber = "";
        this.domain.currentSelectedRecord.transHistMtsn = 0;
        this.domain.currentSelectedRecord.attachmentGrp = 0;
        this.domain.currentSelectedRecord.uidConfirmed = "F";
        this.domain.currentSelectedRecord.whoUidConfirmed = "";
        this.domain.currentSelectedRecord.dateUidConfirmed = null;
        this.domain.currentSelectedRecord.storedUid = "";
        this.domain.currentSelectedRecord.concatenatedUid = "";
        this.domain.currentSelectedRecord.overrideBy = "";
        this.domain.currentSelectedRecord.overrideMtsn = 0;
        this.domain.currentSelectedRecord.isCommentRevised = "F";
        this.domain.currentSelectedRecord.isAttachmentRevised = "F";
        this.domain.currentSelectedRecord.fromHost = "F";
        this.domain.currentSelectedRecord.reworkStep = "F";
        // this.domain.currentSelectedRecord.isCustSnTextRevised = "F";
        this.uiRouter.stateService.go( "app.traceableelementtransactions.traceableelementtransactionsformview", {},  { "reload": 'app.traceableelementtransactions.traceableelementtransactionsformview' } );
        //this.domain.dataChanged = true;
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            // this.domain.saveDataDisable = true;
            // this.domain.createNewDisable = false;
            // this.domain.deleteDisable = false;
            this.domain.clearFlags();
            // this.domain.recordCreationInProcess = false;
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);//TODO
        });
    }

    getSnSetUp () {
        this.traceableElementTransactionsService.getSnSetup().subscribe( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        } );
    }

    getNcPwadmin() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.traceableElementTransactionsService.getNcPwAdmin(params).subscribe(data => {
            $log.info('get pwadmin: ', data);
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ncPwAdmin = data.ncPwAdmin;
            }
        });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TRACEABLE_ELEMENT_TRANSACTIONS);
        this.messageDialogBoxAngularService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    //this.deleteOrReactivateSelectedRecord(true);
                    this.saveDataToDb(false, true);
                }
            });
    }

    deleteSelectedRecord() {
        //this.deleteOrReactivateSelectedRecord(false);
        this.saveDataToDb(true, false);
    }
            

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // Add delete/reactivate logic here

        // Use following methods to remove row from grid and navigation
        this.headerButtonRowComponent.removeFromGrid();
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

    saveDataToDb (isDeleting, isReactivating) {
        $log.info( "saveDataToDb" );
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            if (this.domain.currentSelectedRecord) {//TODO
                this.domain.currentSelectedRecord.opdatetime = dateToFrmtDate(this.domain.currentSelectedRecord.opdatetime);
                this.domain.currentSelectedRecord.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.currentSelectedRecord.commentText);
                if (this.domain.currentSelectedRecord.workOrder && (!isDeleting || this.domain.currentSelectedRecord.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('workOrderMRU', this.domain.currentSelectedRecord.workOrder);
                }
                if (this.domain.currentSelectedRecord.partNumber && (!isDeleting || this.domain.currentSelectedRecord.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.partNumber);
                }
                if (this.domain.currentSelectedRecord.prevWorkOrder && (!isDeleting || this.domain.currentSelectedRecord.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('workOrderMRU', this.domain.currentSelectedRecord.prevWorkOrder);
                }
                if (this.domain.currentSelectedRecord.workCenter && (!isDeleting || this.domain.currentSelectedRecord.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('workCenterMRU', this.domain.currentSelectedRecord.workCenter);
                }
                if (this.domain.currentSelectedRecord.component && (!isDeleting || this.domain.currentSelectedRecord.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.component);
                }
                if (this.domain.currentSelectedRecord.compvend && (!isDeleting || this.domain.currentSelectedRecord.snTransHistPk == 0)) {
                    this.dataService.addMRUEntry('supplierMRU', this.domain.currentSelectedRecord.compvend);
                }
                let params = {
                    "snTransHistRecord": this.domain.currentSelectedRecord,
                    "businessUnit":      this.domain.currentSelectedRecord.businessUnit,
                    "isReactivating":    isReactivating ? true : false,
                    "isUpdating":        !isDeleting && this.domain.currentSelectedRecord.snTransHistPk > 0 ? true : false,
                    "isCreating":        ( this.domain.currentSelectedRecord.snTransHistPk != 0 && this.domain.currentSelectedRecord.snTransHistPk > 0 ) ? false : true,
                    "isDeleting":        isDeleting ? true : false,
                };
                // if((params.isUpdating) && !this.validateData()){
                //     return;
                // }
                this.traceableElementTransactionsService.updateDelTraceElemTransactions( params ).subscribe( data =>{
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.message ) {
                        if (data.message != "NO_CHANGES_MADE") {
                            this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        if (params.isCreating) {
                            this.domain.originalGridData.push(data.snTransHistRecord);
                            this.domain.currentGridResults.push(data.snTransHistRecord);
                            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        } else if ( params.isUpdating && !params.isReactivating) {
                            let rowIndex = this.domain.originalGridData.findIndex(row => row.snTransHistPk == this.domain.currentSelectedRecord.snTransHistPk);
                            if ( rowIndex > -1 ) {
                                this.domain.originalGridData[rowIndex] = data.snTransHistRecord;
                            }
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.snTransHistRecord;
                        } else if (params.isDeleting || params.isReactivating) {
                            if ( this.domain.originalGridData && this.domain.originalGridData.length > 0 ) {
                                let rowIndex = this.domain.originalGridData.findIndex(row => row.snTransHistPk == this.domain.currentSelectedRecord.snTransHistPk);
                                if ( rowIndex > -1 ) {
                                    this.domain.originalGridData.splice( rowIndex, 1 );
                                }
                                this.domain.currentSelectedRecord = {};
                                this.domain.originalRecord = {};
                                this.uiRouter.stateService.go( "app.traceableelementtransactions.traceableelementtransactionslist", {},  { "reload": 'app.traceableelementtransactions.traceableelementtransactionslist' } );
                                return;
                            }
                            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                                this.domain.currentGridResults.splice( this.domain.currentRecordIndex, 1 );
                                if (this.domain.currentGridResults.length > 0) {
                                    if (this.domain.currentRecordIndex > 0) {
                                        this.domain.currentRecordIndex--;
                                    }
                                    this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex]
                                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                                } else {
                                    this.domain.currentSelectedRecord = {};
                                    this.domain.originalRecord = {};
                                }
                            }
                            if (!this.domain.originalGridData || this.domain.originalGridData.length == 0 ) {
                                this.uiRouter.stateService.go( 'app.traceableelementtransactions.traceableelementtransactionsquery' );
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
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        // this.domain.recordCreationInProcess = false;
        // this.domain.dataChanged = false;
        // this.domain.deleteDisable =  false;
        // this.domain.createNewDisable =  false;
        this.domain.newRecord = false;
        //this.domain.saveDataDisable = true;
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }
}
