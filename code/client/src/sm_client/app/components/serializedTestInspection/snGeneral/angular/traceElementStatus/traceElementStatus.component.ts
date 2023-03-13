// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from 'hlog'
import {StateParams, UIRouter} from '@uirouter/angular';
import {TraceElementStatusService} from './traceElementStatus.service';
import {TraceElementStatusDomain} from './traceElementStatus.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'trace-element-status',
    templateUrl: './traceElementStatus.html'
  })
export class TraceElementStatus extends BaseComponentController implements OnInit, OnDestroy{
    traceElementStatusService: TraceElementStatusService;
    dataService: DataService;
    vari: any[];
    domain: TraceElementStatusDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    stateParams: StateParams;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    warningYesNoMessage: string;
    softWarningMessageClickYes : any;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(traceElementStatusService: TraceElementStatusService,
        traceElementStatusDomain: TraceElementStatusDomain, tipSharedService: TipSharedService) {
        super("traceElementStatus", tipSharedService.dataService, tipSharedService.uiRouter, traceElementStatusDomain, tipSharedService);

        this.domain = traceElementStatusDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.userData = this.dataService.getUser().getUserData();
        this.traceElementStatusService = traceElementStatusService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);

        if (this.stateParams && this.stateParams.accessType) { 
            this.domain.accessType = this.stateParams.accessType
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");

        var self = this;

        // $scope.checkBoxToggled = function (e) { //TODO
        //     $log.info(e);
        //     if (e.value == undefined) {
        //         /**
        //          * Return - in this case, else we get into a loop
        //          *  and go out of stack.
        //          */
        //         return;
        //     }
        //     if (e.previousValue) {
        //         /** Handles the case when the previous value is true */
        //         $("#" + e.element.context.id).dxCheckBox({
        //             "value": false
        //         });
        //     } else {
        //         if (e.previousValue === false) {
        //             /** Handles the case when the previous value is defined and is false */
        //             $("#" + e.element.context.id).dxCheckBox({
        //                 "value": undefined
        //             });
        //         } else {
        //             /** Handles the case when the previous value is undefined */
        //             $("#" + e.element.context.id).dxCheckBox({
        //                 "value": true
        //             });
        //         }
        //     }
        // };

        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            $log.info("traceElementStatusQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
            this.vari = this.dataService.returnLanguage();
        });

        if (!this.tipSharedService.rootScope.previousState.includes('traceelementstatus')) {
            //this.initializeVariables(); //TODO
        }

        this.domain.setCurrentGridResults(this.domain.originalGridData);

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, ()=> {
            this.createNewRecord();
        })

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, ()=> {
            this.saveDataToDb(false)
        })

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, ()=> {
            this.cancelEdit();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    createNewRecord() {
        // this.domain.recordCreationInProcess = true;
        // this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedRecord.snDevHistRptPk = 0;
        this.domain.currentSelectedRecord.isTextRevised = "F";
        this.domain.currentSelectedRecord.snRptType = "";
        this.domain.currentSelectedRecord.snRptTypeOrder = null;
        this.domain.currentSelectedRecord.listNc = "F";
        this.domain.currentSelectedRecord.listLinkedCa = "F";
        this.domain.currentSelectedRecord.listRiSummary = "F";
        this.domain.currentSelectedRecord.listIpSummary = "F";
        this.domain.currentSelectedRecord.listTiSummary = "F";
        this.domain.currentSelectedRecord.useDevHistOnly = "F";
        this.domain.currentSelectedRecord.showDevHistApproval = "F";
        this.domain.currentSelectedRecord.addPageFooter = "F";
        this.domain.currentSelectedRecord.pageFooterMtsn = 0;
        this.domain.currentSelectedRecord.businessUnit = this.userData.businessUnit;
        this.uiRouter.stateService.go(  "app.traceelementstatus.traceelementstatusformview", {},  { "reload": 'app.traceelementstatus.traceelementstatusformview' } );
        //this.domain.dataChanged = true;
    }

    cancelEdit() {
        // this.domain.saveDataDisable = true;
        // this.domain.createNewDisable = false;
        // this.domain.deleteDisable = false;
        // this.domain.dataChanged = false;
        // this.domain.recordCreationInProcess = false;
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
        this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

   


    /** GENERATED */

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TRACE_ELEMENT_STATUS);
        this.messageDialogBoxAngularService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        //this.deleteOrReactivateSelectedRecord(false);
        this.saveDataToDb(true);
    }
            

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // Add delete/reactivate logic here

        // Use following methods to remove row from grid and navigation
        this.headerButtonRowComponent.removeFromGrid();
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

    saveDataToDb (isDeleting) {
        $log.info( "saveDataToDb" );
        if (this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord.opdatetime = dateToFrmtDate(this.domain.currentSelectedRecord.opdatetime);
            if (this.domain.currentSelectedRecord.workOrder && (!isDeleting || this.domain.currentSelectedRecord.snTransCurrPk == 0)) {
                this.dataService.addMRUEntry('workOrderMRU', this.domain.currentSelectedRecord.workOrder);
            }
            if (this.domain.currentSelectedRecord.partNumber && (!isDeleting || this.domain.currentSelectedRecord.snTransCurrPk == 0)) {
                this.dataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.partNumber);
            }
            if (this.domain.currentSelectedRecord.workCenter && (!isDeleting || this.domain.currentSelectedRecord.snTransCurrPk == 0)) {
                this.dataService.addMRUEntry('workCenterMRU', this.domain.currentSelectedRecord.workCenter);
            }
            let params = {
                "snTransCurr":  this.domain.currentSelectedRecord,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "isUpdating":   !isDeleting && this.domain.currentSelectedRecord.snTransCurrPk > 0 ? true : false,
                "isDeleting":   isDeleting ? true : false,
            };
            if (!params.isUpdating && !params.isDeleting && !this.validateData()) {
                return;
            }
            this.traceElementStatusService.updateDelTraceElementStatus( params ).subscribe( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( params.isUpdating) {
                        let rowIndex = this.domain.originalGridData.findIndex( row => row.snTransCurrPk == this.domain.currentSelectedRecord.snTransCurrPk );
                        if ( rowIndex > -1 ) {
                            this.domain.originalGridData[rowIndex] = data.snTransCurr;
                        }
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.snTransCurr;
                    } else if (params.isDeleting) {
                        if ( this.domain.originalGridData && this.domain.originalGridData.length > 0 ) {
                            let rowIndex = this.domain.originalGridData.findIndex( row => row.snTransCurrPk == this.domain.currentSelectedRecord.snTransCurrPk );
                            if ( rowIndex > -1 ) {
                                this.domain.originalGridData.splice( rowIndex, 1 );
                            }
                        }
                        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                            //this.domain.currentGridResults.splice( currentRecordIndex, 1 ); //TODO
                            if (this.domain.currentGridResults.length > 0) {
                                // if (rowIndex > 0) {
                                //     this.domain.currentRecordIndex--;
                                // }
                                // this.setRecord(this.domain.currentGridResults[this.currentRecordIndex], this, false);
                            } else {
                                this.domain.currentSelectedRecord = null;
                                this.domain.originalSelectedRecord = null;
                            }
                        }
                        if (!this.domain.originalGridData || this.domain.originalGridData.length == 0 ) {
                            this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.QUERY)
                        }
                        this.domain.dispatchEvent('DELETE_RECORD');
                        return;
                    }
                    this.setRecord( data.snTransCurr);
                }
            });
        }
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    validateData() {
        if (!this.domain.currentSelectedRecord.serialnum) {
            this.warningMessage = this.vari[0].PLEASE_SERIALNUM;
            this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (!this.domain.currentSelectedRecord.partNumber) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_PART_NUMBER_BEFORE_CONTINUING;
            this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

}
