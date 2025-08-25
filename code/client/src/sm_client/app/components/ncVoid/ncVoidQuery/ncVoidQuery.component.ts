// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { TipReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipReassigneeFindForm/tipReassigneeFindForm.component';import { TipWorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipWorkOrderFindForm/tipWorkOrderFindForm.component';import { TipPartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipPartNumberFindForm/tipPartNumberFindForm.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NcVoidQueryService } from './ncVoidQuery.service';
import {NcVoidDomain} from '../ncVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../components/common/enums-angular';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';

import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ReceiverFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';

import { uiLayoutUtils } from '../../../utils/uiLayoutUtils';
import { NonconformanceFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'nc-void-query',
	templateUrl: './ncVoidQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    CommonModule,
        TipCodeMaintenanceQueryButtonRowComponent,        TipReassigneeFindFormComponent,        TipWorkOrderFindFormComponent,        TipPartNumberFindFormComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    GenericCodeMaintenanceQueryComponent,
    QaUiComponent,
    WorkOrderFindFormComponent,
    PartNumberFindFormComponent,
    CommodityFindFormComponent,
    SupplierFindFormComponent,
    ReceiverFindFormComponent,
    ReassigneeFindFormComponent,
    NonconformanceFindFormComponent
  ],
    
  })
export class NcVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    ncVoidQueryService: NcVoidQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(TipQaUiComponent) tipQaUiComponent: TipQaUiComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent: WorkOrderFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(ReceiverFindFormComponent) receiverFindFormComponent: ReceiverFindFormComponent;
    @ViewChild(CommodityFindFormComponent) commodityFindFormComponent: CommodityFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindFormComponent: ReassigneeFindFormComponent;
    @ViewChild(NonconformanceFindFormComponent) nonconformanceFindFormComponent: NonconformanceFindFormComponent;

    criticalView?: TipQaUiElement[];
    constructor(ncVoidQueryService: NcVoidQueryService, angularDataService: AngularDataService, 
        ncVoidDomain: NcVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncVoidQuery", angularDataService, navigationService, ncVoidDomain, tipSharedService);
        
        this.ncVoidQueryService = ncVoidQueryService;
        this.angularDataService = angularDataService;
        this.domain = ncVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.domain.queryData.statusList = this.buildStatusList();
        this.allOpenNcStatus();
        this.defaultUiFields();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "QUERY_TAB_CLEAR_CLICKED", () => {
            this.defaultUiFields();
            this.domain.queryData.statusList = this.buildStatusList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params = Object.assign({}, this.domain.queryData, { "statusList": undefined });
        if (this.domain.queryData.ncStatus) {
            if ( Array.isArray(this.domain.queryData.ncStatus) ) {
                params.ncStatus = this.domain.queryData.ncStatus;
            } else {
                params.ncStatus = [ this.domain.queryData.ncStatus ];
            }
        } else {
            this.warningMessage = this.vari[0].MUST_SELECT_STATUS;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        this.ncVoidQueryService.runQuery(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("runQuery", data);
            if (data?.message) {
                this.warningMessage = this.getVariMessage(data.message);

            } else {
                this.domain.originalGridData = data?.list;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    defaultUiFields() {
        this.criticalView = [
            {
                "id":             "ncnumber",
                "elementType":    "searchableinput",
                "displayLabelID": "NC_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "ncnumber",
                "helpdoc_key":    "NC_NUMBER",
                "ngClickEvent":     this.openCaNumberFindForm.bind(this),
                "maxlength":      10
            },
            {
                "id":                "ncStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "NC_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.domain.queryData,
                "dropdownselection": "statusList",
                "bindValue":         "ncStatus",
                "allOpenEvent":      this.allOpenNcStatus.bind(this),
                "maxlength":         3,
                "clearEvent":        this.clearNcStatus.bind(this)
            },
            {
                "id":               "ncPn",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "ncPn",
                "ngClickEvent":     this.openPartNumberFindForm.bind(this),
                "helpdoc_key":      "PART_NUMBER",
                "maxlength":        50,
            },
            {
                "id":               "ncCommodity",
                "elementType":      "searchableinput",
                "displayLabelID":   "COMMODITY_CODE",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "ncCommodity",
                "ngClickEvent":     this.openCommodityFindForm.bind(this),
                "helpdoc_key":      "COMMODITY_CODE",
                "maxlength":        81
            },
            {
                "id":               "ncWhoResp",
                "elementType":      "mixedcasesearchableinput",
                "displayLabelID":   "ASSIGNED_TO",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "ncWhoResp",
                "ngClickEvent":     this.openPersonApprovalGroupFindForm.bind(this),
                "helpdoc_key":      "ASSIGNED_TO",
                "maxlength":        10
            },
            {
                "id":               "ncRecNum",
                "elementType":      "searchableinput",
                "displayLabelID":   "RECEIVER_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       this.domain.queryData,
                "bindValue":        "ncRecNum",
                "ngClickEvent":     this.openReceiverFindForm.bind(this),
                "helpdoc_key":      "RECEIVER_NUMBER",
                "maxlength":        50
            },
            {
                "id":             "ncPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "ncPo",
                "helpdoc_key":    "PO_NUMBER",
                "maxlength":      20
            },
            {
                "id":             "ncLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "ncLn",
                "helpdoc_key":    "PO_LINE_NUMBER",
                "maxlength":      10
            },
            {
                "id":               "ncSupplier",
                "elementType":      "searchableinput",
                "displayLabelID":   "SUPPLIER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":        this.domain.queryData,
                "bindValue":        "ncSupplier",
                "ngClickEvent":      this.openNcSupplierFindForm.bind(this),
                "helpdoc_key":      "SUPPLIER",
                "maxlength":        30
            },
            {
                "id":             "ncSupPn",
                "elementType":    "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "ncSupPn",
                "helpdoc_key":    "SUPPLIER_PART_NUMBER",
                "maxlength":      50
            },
            {
                "id":             "ncFailChain",
                "elementType":    "input",
                "displayLabelID": "FAIL_CHAIN",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "ncFailChain",
                "helpdoc_key":    "FAILURE_CHAIN",
                "maxlength":      7
            },
            {
                "id":             "ncReferenceDoc",
                "elementType":    "input",
                "displayLabelID": "REFERENCE_DOCUMENT",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.domain.queryData,
                "bindValue":      "ncReferenceDoc",
                "helpdoc_key":    "REFERENCE_DOCUMENT",
                "maxlength":      15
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
                "ngClickEvent":     this.openWorkOrderFindForm.bind(this),
                "helpdoc_key":      "WORK_ORDER",
                "maxlength":        50
            }
        ];
    }

    buildStatusList() {
        let list = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "SPR", "name": this.getVariMessage('SPR') },
            { "id": "WCA", "name": this.getVariMessage('WCA') },
            { "id": "WPD", "name": this.getVariMessage('WPD') },
            { "id": "WD", "name": this.getVariMessage('WD') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    openWorkOrderFindForm() {
        this.workOrderFindFormComponent.showFindForm();
    }

    workOrderFindFormClickedOk(data: WorkOrderFindFormEvent) {
        this.domain.queryData.workOrder = data.workOrder;
    }

    openNcSupplierFindForm() {
        this.supplierFindFormComponent.showFindForm();
    }

    supplierFindFormClickedOk(data) {
        this.domain.queryData.ncSupplier = data[0].supplierNumber;
    }

    openReceiverFindForm() {
        this.receiverFindFormComponent.showFindForm()
    }

    receiverFindFormClickedOk(data) {
        this.domain.queryData.ncRecNum = data[0].receiverNum;
    }

    openPersonApprovalGroupFindForm() {
        this.reassigneeFindFormComponent.showPersonApprovalFindForm();
    }

    approvalGroupFindFormGridClickOK(data) {
        if (data[0].apprGrp) {
            this.domain.queryData.ncWhoResp = data[0].apprGrp;
        } else if (data[0].loginId) {
            this.domain.queryData.ncWhoResp = data[0].loginId;
        }
    }

    openCommodityFindForm() {
        this.commodityFindFormComponent.showFindForm();
    }

    commodityFindFormClickedOk(data) {
        this.domain.queryData.ncCommodity = data[0].commRefNum;
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm();
    }

    partNumberFindFormClickedOk(data) {
        this.domain.queryData.ncPn = data[0].partNumber;
    }

    allOpenNcStatus(element?: any) {
        this.domain.queryData.ncStatus = this.domain.queryData.statusList.map(item => item.id);
        let index = this.domain.queryData.ncStatus.indexOf('CLS');
        this.domain.queryData.ncStatus.splice(index, 1);
    }

    clearNcStatus() {
        this.domain.queryData.ncStatus = [];
    }

    openCaNumberFindForm() {
        this.nonconformanceFindFormComponent.showFindForm();
    }

    nonconformanceFindFormGridClickOK(data) {
        if ( data && data[0].ncnumber) {
            this.domain.queryData.ncnumber = data[0].ncnumber;
        }
    }

}
