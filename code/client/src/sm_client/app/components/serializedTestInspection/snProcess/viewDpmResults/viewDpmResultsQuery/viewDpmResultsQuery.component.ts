'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import $log from 'hlog'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { ViewDpmResultsQueryService } from './viewDpmResultsQuery.service';
import {ViewDpmResultsDomain} from '../viewDpmResults.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ViewDPMResultsQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/viewDPMResultsQueryRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'view-dpm-results-query',
	templateUrl: './viewDpmResultsQuery.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceQueryComponent,
    PartNumberFindFormComponent,
    PartGroupFindFormComponent,
    OperationFindFormComponent
  ]
  })
export class ViewDpmResultsQuery extends BaseComponentController implements OnInit, OnDestroy {
    viewDpmResultsQueryService: ViewDpmResultsQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ViewDpmResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    partNumberMRUValues: string[];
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
            viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService, router: Router) {
        super("viewDpmResultsQuery", tipSharedService.angularDataService, tipSharedService.navigationService, viewDpmResultsDomain, tipSharedService, router);

        this.viewDpmResultsQueryService = viewDpmResultsQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = viewDpmResultsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;

        this.domain.accessType = this.userData?.menuAccessMap?.SNfrmViewDPMResults5?.accessType;
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");

        // Initialize lookupParams to prevent undefined errors
        this.lookupParams = {};
    }

    ngOnInit(): void {
        super.onInit();

        var self = this; 
        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            // TODO: Fix hlog usage - $log.info("viewDpmResultsQuery tip:logout");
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
            this.vari = this.angularDataService.returnLanguage();
        });

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('viewdpmresults')) {
            this.clearScreen();
        }

        this.domain.setCurrentGridResults(this.domain.originalGridData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        let params: ViewDPMResultsQueryRequestDTO = {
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
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.originalGridData = data.viewDpmResultsList || [];
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST)
            }
        });
    }

    clearScreen() {
        this.domain.clearQueryData();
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

    openPartGroupFindFormModal() {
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

    operationFindFormGridClickOK(selectedRows: OperationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.operationCode = selectedRows[0].operationCode;
        }
    }

}
