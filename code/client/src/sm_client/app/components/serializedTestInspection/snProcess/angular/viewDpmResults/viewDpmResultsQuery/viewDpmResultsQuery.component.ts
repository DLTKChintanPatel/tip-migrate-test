// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import $log from 'hlog'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { ViewDpmResultsQueryService } from './viewDpmResultsQuery.service';
import {ViewDpmResultsDomain} from '../viewDpmResults.domain';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';

@Component({
	selector: 'view-dpm-results-query',
	templateUrl: './viewDpmResultsQuery.html'
  })
export class ViewDpmResultsQuery extends BaseComponentController implements OnInit, OnDestroy {
    viewDpmResultsQueryService: ViewDpmResultsQueryService;
    dataService: DataService;
    vari: any[];
    domain: ViewDpmResultsDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;

    partNumberMRUValues: Map<string, string>;
    lookupParams: any;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    
    partGroupFindFormComponent= new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormComponentInit(e: PartGroupFindFormComponent) {
        this.partGroupFindFormComponent.componentSetter(e);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
	@ViewChild(OperationFindFormComponent) set operationFindFormInit(e: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(e);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    constructor(viewDpmResultsQueryService: ViewDpmResultsQueryService, 
            viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService) {
        super("viewDpmResultsQuery", tipSharedService.dataService, tipSharedService.uiRouter, viewDpmResultsDomain, tipSharedService);
        
        this.viewDpmResultsQueryService = viewDpmResultsQueryService;
        this.dataService = tipSharedService.dataService;
        this.domain = viewDpmResultsDomain;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;

        // if ($stateParams && $stateParams.accessType) {
        //     this.domain.accessType = $stateParams.accessType;
        // }
        this.domain.accessType = this.userData?.menuAccessMap?.SNfrmViewDPMResults5?.accessType;

        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        var self = this; 

        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            $log.info("viewDpmResultsQuery tip:logout");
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

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
            this.vari = this.dataService.returnLanguage();
        });

        if (!tipSharedService.rootScope.previousState.includes('viewdpmresults')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.originalGridData);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "partNumber":         this.domain.queryData.partNumber,
            "partGrp":            this.domain.queryData.partGrp,
            "operationCode":      this.domain.queryData.operationCode,
            "opportunities":      this.domain.queryData.opportunities,
            "defects":            this.domain.queryData.defects,
            "onePointDpm":        this.domain.queryData.onePointDpm,
            "threePointDpm":      this.domain.queryData.threePointDpm,
            "appliesToAll":       this.domain.queryData.appliesToAll == true ? "T" : "F",
            "appliesToIp":        this.domain.queryData.appliesToIp == true ? "T" : "F",
            "appliesToSn":        this.domain.queryData.appliesToSn == true ? "T" : "F",
            "dateCalculatedFrom": this.domain.queryData.dateCalculatedFrom ? dateToFrmtDate(this.domain.queryData.dateCalculatedFrom) : this.domain.queryData.dateCalculatedFrom,
            "dateCalculatedTo":   this.domain.queryData.dateCalculatedTo ? dateToFrmtDate(this.domain.queryData.dateCalculatedTo) : this.domain.queryData.dateCalculatedTo,
        };
        this.viewDpmResultsQueryService.getViewDpmResultsQueryResult(params).subscribe(data =>{
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.originalGridData = data.viewDpmResultsList || [];
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST)
            }
        });
    }

    initializeVariables() { //TODO
        this.domain.queryData.partNumber = "";
        this.domain.queryData.partGrp = "";
        this.domain.queryData.operationCode = "";
        this.domain.queryData.opportunities = null;
        this.domain.queryData.defects = null;
        this.domain.queryData.onePointDpm = null;
        this.domain.queryData.threePointDpm = null;
        this.domain.queryData.dateCalculatedFrom = null;
        this.domain.queryData.dateCalculatedTo = null;
        this.domain.queryData.appliesToAll = false;
        this.domain.queryData.appliesToIp = false;
        this.domain.queryData.appliesToSn = true;
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindFormModal() {
        this.partNumberFindForm.loadComponent().then(element => { 
            element.showFindForm(false);
        })
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.partNumber = selectedRows[0].partNumber;
        }
    }

    openPartGroupFindFormModal() { //TODO
        this.partGroupFindFormComponent.loadComponent().then(component => {
            component.showFindForm(true);
        });
    }

    partGroupFindFormGridClickOK(selectedRows: PartGroupFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.partGrp = selectedRows[0].partGroup;
        }
    }

    openOperationFindFormModal() {
        this.lookupParams = { "appliesTo": [] }
        this.operationFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    selectOperationFind(selectedRows: OperationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.operationCode = selectedRows[0].operationCode;
        }
    }



}
