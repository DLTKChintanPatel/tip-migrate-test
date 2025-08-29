// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import $log from 'hlog'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { ViewDpmResultsQueryService } from './viewDpmResultsQuery.service';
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

@Component({
	selector: 'view-dpm-results-query',
	templateUrl: './viewDpmResultsQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    PartNumberFindFormComponent,
    PartGroupFindFormComponent,
    OperationFindFormComponent,
    GenericCodeMaintenanceQueryComponent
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
            viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService) {
        super("viewDpmResultsQuery", tipSharedService.angularDataService, tipSharedService.navigationService, viewDpmResultsDomain, tipSharedService);
        
        this.viewDpmResultsQueryService = viewDpmResultsQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = viewDpmResultsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;

        this.domain.accessType = this.userData?.menuAccessMap?.SNfrmViewDPMResults5?.accessType;
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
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
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        let params: ViewDPMResultsQueryRequestDTO = {
            "businessUnit":       this.userData.businessUnit,
            "partNumber":         this.domain.userData.partNumber,
            "partGrp":            this.domain.userData.partGrp,
            "operationCode":      this.domain.userData.operationCode,
            "opportunities":      this.domain.userData.opportunities,
            "defects":            this.domain.userData.defects,
            "onePointDpm":        this.domain.userData.onePointDpm,
            "threePointDpm":      this.domain.userData.threePointDpm,
            "appliesToAll":       this.domain.userData.appliesToAll == true ? "T" : "F",
            "appliesToIp":        this.domain.userData.appliesToIp == true ? "T" : "F",
            "appliesToSn":        this.domain.userData.appliesToSn == true ? "T" : "F",
            "dateCalculatedFrom": this.domain.userData.dateCalculatedFrom ? dateToFrmtDate(this.domain.userData.dateCalculatedFrom) : this.domain.userData.dateCalculatedFrom,
            "dateCalculatedTo":   this.domain.userData.dateCalculatedTo ? dateToFrmtDate(this.domain.userData.dateCalculatedTo) : this.domain.userData.dateCalculatedTo,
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
            this.domain.userData.partNumber = selectedRows[0].partNumber;
        }
    }

    openPartGroupFindFormModal() {
        this.partGroupFindFormComponent.loadComponent().then(component => {
            component.showFindForm(true);
        });
    }

    partGroupFindFormGridClickOK(selectedRows: PartGroupFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.partGrp = selectedRows[0].partGroup;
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
            this.domain.userData.operationCode = selectedRows[0].operationCode;
        }
    }

}
