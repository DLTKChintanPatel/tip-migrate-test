// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from 'hlog'
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {TraceElementStatusService} from './traceElementStatus.service';
import {TraceElementStatusDomain} from './traceElementStatus.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TraceElementStatusUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceElementStatusUpdateDeleteRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'trace-element-status',
    templateUrl: './traceElementStatus.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class TraceElementStatus extends BaseComponentController implements OnInit, OnDestroy{
    traceElementStatusService: TraceElementStatusService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TraceElementStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    warningYesNoMessage: string;
    softWarningMessageClickYes : any;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(traceElementStatusService: TraceElementStatusService,
        traceElementStatusDomain: TraceElementStatusDomain, tipSharedService: TipSharedService) {
        super("traceElementStatus", tipSharedService.angularDataService, tipSharedService.navigationService, traceElementStatusDomain, tipSharedService);

        this.domain = traceElementStatusDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.traceElementStatusService = traceElementStatusService;
        this.vari = this.angularDataService.returnLanguage();
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.accessType = this.userData.menuAccessMap.SNfrmSnItemStatus214?.accessType;
        this.userData = this.angularDataService.getUser().getUserData();

        var self = this;
        if ( !this.vari ) {
            this.initLanguage();
        }

        this.validateUnAuthorizedAccess('SNfrmSnItemStatus214');

        super.activate();

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', function ( ) {
            self.vari = self.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'tip:logout', ( ) => {
            // TODO: Fix hlog usage - $log.info("TraceElementStatusController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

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
        this.navigationService.goToState(  "app.traceelementstatus.traceelementstatusformview", {},  { "reload": 'app.traceelementstatus.traceelementstatusformview' } );
    }

    cancelEdit() {
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.originalSelectedRecord);
        this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    deleteSelectedRecord() {
        this.saveDataToDb(true);
    }       

    saveDataToDb (isDeleting) {
        // TODO: Fix hlog usage - $log.info( "saveDataToDb" );
        if (this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord.opdatetime = dateToFrmtDate(this.domain.currentSelectedRecord.opdatetime);
            if (this.domain.currentSelectedRecord.workOrder && (!isDeleting || this.domain.currentSelectedRecord.snTransCurrPk == 0)) {
                this.angularDataService.addMRUEntry('workOrderMRU', this.domain.currentSelectedRecord.workOrder);
            }
            if (this.domain.currentSelectedRecord.partNumber && (!isDeleting || this.domain.currentSelectedRecord.snTransCurrPk == 0)) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.partNumber);
            }
            if (this.domain.currentSelectedRecord.workCenter && (!isDeleting || this.domain.currentSelectedRecord.snTransCurrPk == 0)) {
                this.angularDataService.addMRUEntry('workCenterMRU', this.domain.currentSelectedRecord.workCenter);
            }
            let params: TraceElementStatusUpdateDeleteRequestDTO = {
                "snTransCurr":  this.domain.currentSelectedRecord,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "isUpdating":   !isDeleting && this.domain.currentSelectedRecord.snTransCurrPk > 0 ? true : false,
                "isDeleting":   isDeleting ? true : false,
            };
            if (!params.isUpdating && !params.isDeleting && !this.validateData()) {
                return;
            }
            this.traceElementStatusService.updateDelTraceElementStatus( params ).subscribe( data =>{
                // TODO: Fix hlog usage - $log.info( "saveDataToDb result: ", data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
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
                            let rowIndex = this.domain.originalGridData.findIndex( row => row.snTransCurrPk == this.domain.currentSelectedRecord.snTransCurrPk );
                            this.domain.currentGridResults.splice( this.domain.currentRecordIndex, 1 );
                            if (this.domain.currentGridResults.length > 0) {
                                if (rowIndex > 0) {
                                    this.domain.currentRecordIndex--;
                                }
                                this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                            } else {
                                this.domain.currentSelectedRecord = {};
                                this.domain.originalSelectedRecord = {};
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
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (!this.domain.currentSelectedRecord.partNumber) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_PART_NUMBER_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }
}
