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
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, ()=> {
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, ()=> {
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getSnSetUp () {
        this.dataService.getSnSetup().then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.snSetupObj = data.data.snSetup;
            }
        } );
    }

    getNcPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getNcPwAdmin(params).then(data => {
            $log.info('get pwadmin: ', data);
            if (data.data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ncPwAdmin = data.data.ncPwAdmin;
            }
        });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TRACEABLE_ELEMENT_TRANSACTIONS);
        this.messageDialogBoxAngularService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
            

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // Add delete/reactivate logic here

        // Use following methods to remove row from grid and navigation
        this.headerButtonRowComponent.removeFromGrid();
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }
}
