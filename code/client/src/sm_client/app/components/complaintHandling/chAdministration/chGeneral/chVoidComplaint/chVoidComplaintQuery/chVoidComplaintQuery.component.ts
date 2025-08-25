// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import moment from 'moment';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ChVoidComplaintQueryService } from './chVoidComplaintQuery.service';
import {ChVoidComplaintDomain} from '../chVoidComplaint.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GetChVoidComplaintRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getChVoidComplaintRequestDTO.model';

import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SourceCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/sourceCodeFindForm/sourceCodeFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { ComplaintFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/complaintFindForm/complaintFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'ch-void-complaint-query',
	templateUrl: './chVoidComplaintQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    GenericCodeMaintenanceQueryComponent,
    DateFieldComponent,
    PartNumberFindFormComponent,
    SourceCodeFindFormComponent,
    CustomerFindFormComponent,
    ComplaintFindFormComponent
  ],
    
  })
export class ChVoidComplaintQuery extends BaseComponentController implements OnInit, OnDestroy {
    chVoidComplaintQueryService: ChVoidComplaintQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ChVoidComplaintDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindForm: PartNumberFindFormComponent;
    @ViewChild(SourceCodeFindFormComponent) sourceCodeFindForm: SourceCodeFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindForm: CustomerFindFormComponent;
    @ViewChild(ComplaintFindFormComponent) complaintFindForm: ComplaintFindFormComponent;

    constructor(chVoidComplaintQueryService: ChVoidComplaintQueryService, angularDataService: AngularDataService, 
        chVoidComplaintDomain: ChVoidComplaintDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("chVoidComplaintQuery", angularDataService, navigationService, chVoidComplaintDomain, tipSharedService);
        
        this.chVoidComplaintQueryService = chVoidComplaintQueryService;
        this.angularDataService = angularDataService;
        this.domain = chVoidComplaintDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.customerMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.domain.chNumberMRUValues = this.angularDataService.getMRUList("chNumberMRU");
        this.selectAllOpenStatus();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "QUERY_TAB_CLEAR_CLICKED", () => {
            this.domain.toggleBtn = 1;
            this.selectAllOpenStatus();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info('queryData');
        if (this.objectIsEmpty(this.domain.queryData.selectedStatus)) {
            this.messageDialogBoxService.show(this.getVariMessage('YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING'), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let chDateAwareFrom = lodash.cloneDeep(this.domain.queryData.chDateAwareFrom);
        let chDateAwareTo = lodash.cloneDeep(this.domain.queryData.chDateAwareTo);
        let dateOfIncidentFrom = lodash.cloneDeep(this.domain.queryData.dateOfIncidentFrom);
        let dateOfIncidentTo = lodash.cloneDeep(this.domain.queryData.dateOfIncidentTo);

        if (chDateAwareFrom && !chDateAwareTo) {
            chDateAwareTo = chDateAwareFrom;
        } else if (!chDateAwareFrom && chDateAwareTo) {
            chDateAwareFrom = chDateAwareTo;
        }
        if (dateOfIncidentFrom && !dateOfIncidentTo) {
            dateOfIncidentTo = dateOfIncidentFrom;
        } else if (!dateOfIncidentFrom && dateOfIncidentTo) {
            dateOfIncidentFrom = dateOfIncidentTo;
        }

        chDateAwareTo = chDateAwareTo ? moment(new Date(chDateAwareTo)).add(1, 'days').subtract(1, 'second').toDate() : undefined;
        dateOfIncidentTo = dateOfIncidentTo ? moment(new Date(dateOfIncidentTo)).add(1, 'days').subtract(1, 'second').toDate() : undefined;

        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.customerNumber) {
            this.angularDataService.addMRUEntry("customerNumberMRU", this.domain.queryData.customerNumber);
        }
        if (this.domain.queryData.chnumber) {
            this.angularDataService.addMRUEntry("chNumberMRU", this.domain.queryData.chnumber);
        }

        let params : GetChVoidComplaintRequestDTO = {
            chnumber:           this.domain.queryData.chnumber,
            sourceCode:         this.domain.queryData.sourceCode,
            customerNumber:     this.domain.queryData.customerNumber,
            customerType:       this.domain.queryData.customerType,
            partNumber:         this.domain.queryData.partNumber,
            productModelNum:    this.domain.queryData.productModelNum,
            lotNumber:          this.domain.queryData.lotNumber,
            serialNum:          this.domain.queryData.serialNum,
            chDateAwareFrom:    chDateAwareFrom,
            chDateAwareTo:      chDateAwareTo,
            dateOfIncidentFrom: dateOfIncidentFrom,
            dateOfIncidentTo:   dateOfIncidentTo,
            selectedStatus:     this.domain.queryData.selectedStatus,
            businessUnit:       this.userData.businessUnit,
        };
        this.chVoidComplaintQueryService.chGetVoidComplaintList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('chVoidComplaintList: ', data);
                if (data?.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.complaintList.map(row => {
                        row.chDateAware = row.chDateAware ? new Date(row.chDateAware).toString() : row.chDateAware;
                        row.dateOfIncident = row.dateOfIncident ? new Date(row.dateOfIncident).toString() : row.dateOfIncident;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openComplaintFindForm() {
        this.complaintFindForm.showFindForm();
    }

    complaintFindFormClickOk(data) {
        this.domain.queryData.chnumber = data[0].chnumber;
    }

    openSourceCodeFindForm() {
        this.sourceCodeFindForm.showFindForm();
    }

    sourceCodeFindFormClickOk(data) {
        this.domain.queryData.sourceCode = data[0].sourceCode;
    }

    openCustomerFindForm() {
        this.customerFindForm.showFindForm();
    }

    customerFindFormClickOk(data) {
        this.domain.queryData.customerNumber = data[0].customer;
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.showFindForm();
    }

    partNumberFindFormClickOk(data) {
        this.domain.queryData.partNumber = data[0].partNumber;
    }

    dateChanged(dateField) {
        if ((this.domain.queryData.chDateAwareFrom && this.domain.queryData.chDateAwareTo && this.domain.queryData.chDateAwareFrom > this.domain.queryData.chDateAwareTo)
        || (this.domain.queryData.dateOfIncidentFrom && this.domain.queryData.dateOfIncidentTo && this.domain.queryData.dateOfIncidentFrom > this.domain.queryData.dateOfIncidentTo)) {
            this.domain.queryData[dateField] = null;
            let warningMessage = this.getVariMessage("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    selectAllOpenStatus() {
        if (this.domain.toggleBtn == 1) {
            this.domain.queryData.selectedStatus = [ "NEW", "WE", "WCA", "WA", "WCL" ];
            this.domain.toggleBtn = 0;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.toggleBtn = 1;
        }
    }
}
