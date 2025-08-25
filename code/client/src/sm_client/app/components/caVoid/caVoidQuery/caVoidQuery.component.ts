// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { TipReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipReassigneeFindForm/tipReassigneeFindForm.component';import { TipWorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipWorkOrderFindForm/tipWorkOrderFindForm.component';import { TipPartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipPartNumberFindForm/tipPartNumberFindForm.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CaVoidQueryService } from './caVoidQuery.service';
import {CaVoidDomain} from '../caVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../components/common/enums-angular';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
// TODO: Fix hlog import - import $log from "hlog"; 

import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { CorrectiveActionFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'ca-void-query',
	templateUrl: './caVoidQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    CommonModule,
        TipCodeMaintenanceQueryButtonRowComponent,        TipReassigneeFindFormComponent,        TipWorkOrderFindFormComponent,        TipPartNumberFindFormComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    GenericCodeMaintenanceQueryComponent,
    QaUiComponent,
    WorkOrderFindFormComponent,
    PartNumberFindFormComponent,
    SupplierFindFormComponent,
    CommodityFindFormComponent,
    CorrectiveActionFindFormComponent,
    ReassigneeFindFormComponent
  ],
    
  })
export class CaVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    caVoidQueryService: CaVoidQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(TipQaUiComponent) tipQaUiComponent: TipQaUiComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindForm: WorkOrderFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindForm: PartNumberFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindForm: SupplierFindFormComponent;
    @ViewChild(CommodityFindFormComponent) commodityFindForm: CommodityFindFormComponent;
    @ViewChild(CorrectiveActionFindFormComponent) correctiveActionFindForm: CorrectiveActionFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;

    criticalView?: TipQaUiElement[];
    constructor(caVoidQueryService: CaVoidQueryService, angularDataService: AngularDataService, 
        caVoidDomain: CaVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("caVoidQuery", angularDataService, navigationService, caVoidDomain, tipSharedService);
        
        this.caVoidQueryService = caVoidQueryService;
        this.angularDataService = angularDataService;
        this.domain = caVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.defaultUiFields();
        this.domain.queryData.statusList = this.buildStatusList();
        this.domain.queryData.caStatus = this.domain.queryData.statusList.map(item => item.id);
        this.domain.queryData.modLinkFromList = this.buildLinkedModuleList();
        this.domain.queryData.modLinkFrom = this.domain.queryData.modLinkFromList[0].id;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "QUERY_TAB_CLEAR_CLICKED", () => {
            this.defaultUiFields();
            this.domain.queryData.statusList = this.buildStatusList();
            this.domain.queryData.caStatus = this.domain.queryData.statusList.map(item => item.id);
            this.domain.queryData.modLinkFromList = this.buildLinkedModuleList();
            this.domain.queryData.modLinkFrom = this.domain.queryData.modLinkFromList[0].id;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params = Object.assign({}, this.domain.queryData, { "statusList": undefined });
        if (this.domain.queryData.caStatus) {
            if ( Array.isArray(this.domain.queryData.caStatus) ) {
                params.caStatus = this.domain.queryData.caStatus;
            } else {
                params.caStatus = [ this.domain.queryData.caStatus ];
            }
        } else {
            this.warningMessage = this.vari[0].MUST_SELECT_STATUS;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        this.caVoidQueryService.getCaVoidList(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("runQuery", data);
            if (data?.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data?.list;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    buildStatusList() {
        let list = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "WCA", "name": this.getVariMessage('WCA') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WFL", "name": this.getVariMessage('WFL') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    buildLinkedModuleList() {
        let list = [
            {"id": "", "name": ""},
            {"id": "AM", "name": "AM"},
            {"id": "CH", "name": "CH"},
            {"id": "CM", "name": "CM"},
            {"id": "FME", "name": "FME"},
            {"id": "NC", "name": "NC"},
            {"id": "RSK", "name": "RSK"},
            {"id": "SPC", "name": "SPC"}
    ];
        return list;
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":               "canumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "CA_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "canumber",
                "maxlength":        10,
                "ngClickEvent":     this.openCaNumberFindForm.bind(this),
                "helpdoc_key":      "CA_NUMBER"
            },
            {
                "id":                "caStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "CA_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.domain.queryData,
                "dropdownselection": "statusList",
                "bindValue":         "caStatus",
                "allOpenEvent":      this.allOpenCaStatus.bind(this),
                "maxlength":         3,
                "clearEvent":        this.clearCaStatus.bind(this),
                "helpdoc_key":       "CA_STATUS"
            },
            {
                "id":               "caPn",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "caPn",
                "maxlength":        50,
                "ngClickEvent":     this.lookupPartNumber.bind(this),
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":               "caCommodity",
                "elementType":      "searchableinput",
                "displayLabelID":   "COMMODITY_CODE",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "caCommodity",
                "maxlength":        81,
                "ngClickEvent":     this.lookupCommodity.bind(this),
                "helpdoc_key":      "COMMODITY_CODE"
            },
            {
                "id":               "caWhoResp",
                "elementType":      "mixedcasesearchableinput",
                "displayLabelID":   "ASSIGNED_TO",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "caWhoResp",
                "maxlength":        10,
                "ngClickEvent":     this.openPersonApprovalGroupFindForm.bind(this),
                "helpdoc_key":      "ASSIGNED_TO"
            },
            {
                "id":             "caPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "maxlength":      20,
                "bindValue":      "caPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "caLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "caLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            },
            {
                "id":               "caSupplier",
                "elementType":      "searchableinput",
                "displayLabelID":   "SUPPLIER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "caSupplier",
                "maxlength":        30,
                "ngClickEvent":     this.lookupSupplier.bind(this),
                "helpdoc_key":      "CA_SUPPLIER"
            },
            {
                "id":             "caSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "maxlength":      50,
                "bindValue":      "caSupPn",
                "helpdoc_key":    "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                "modLinkFrom",
                "elementType":       "dropdown",
                "displayLabelID":    "LINKED_MODULE",
                "dropdownselection": "modLinkFromList",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.domain.queryData,
                "bindValue":         "modLinkFrom",
                "helpdoc_key":       "LINKED_MODULE"
            },
            {
                "id":             "modLinkSn",
                "elementType":    "number",
                "displayLabelID": "SEQUENCE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "modLinkSn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            },
            {
                "id":               "workOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "workOrder",
                "maxlength":        50,
                "ngClickEvent":     this.lookupWorkOrder.bind(this),
                "helpdoc_key":      "WORK_ORDER"
            }
        ];
    }

    openCaNumberFindForm() {
        this.correctiveActionFindForm.showFindForm();
    }

    correctiveActionFindFormClickOk(data) {
        if ( data && data[0].canumber) {
            this.domain.queryData.canumber = data[0].canumber;
        }
    }

    lookupWorkOrder() {
        this.workOrderFindForm.showFindForm();
    }

    workOrderFindFormClickOk(data) {
        this.domain.queryData.workOrder = data.workOrder;
    }

    lookupSupplier() {
        this.supplierFindForm.showFindForm();
    }

    supplierFindFormClickOk(data) {
        this.domain.queryData.caSupplier = data[0].supplierNumber;
    }

    openPersonApprovalGroupFindForm() {
        this.reassigneeFindForm.showPersonApprovalFindForm();
    }

    approvalGroupFindFormGridClickOK(data) {
        if (data && data[0]) {
            if (data[0].apprGrp || data[0].description) {
                this.domain.queryData.caWhoResp = data[0].apprGrp;
            } else if (data[0].loginId) {
                this.domain.queryData.caWhoResp = data[0].loginId;
            }
        }
    }

    lookupCommodity() {
        this.commodityFindForm.showFindForm();
    }

    commodityFindFormClickOk(data) {
        this.domain.queryData.caCommodity = data[0].commRefNum;
    }
    
    lookupPartNumber() {
        this.partNumberFindForm.showFindForm();
    }

    partNumberFindFormClickOk(data) {
        this.domain.queryData.caPn = data[0].partNumber;
    }

    allOpenCaStatus(element?: any) {
        this.domain.queryData.caStatus = this.domain.queryData.statusList.map(item => item.id);
        let index = this.domain.queryData.caStatus.indexOf('CLS');
        this.domain.queryData.caStatus.splice(index, 1);
    }

    clearCaStatus(element?: any) {
        this.domain.queryData.caStatus = [];
    }

}
