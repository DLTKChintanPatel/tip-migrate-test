'use strict';

import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, OnDestroy, Inject, viewChild, signal, computed} from '@angular/core';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CaVoidQueryService } from './caVoidQuery.service';
import {CaVoidDomain} from '../caVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../components/common/enums-angular';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';

import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { CorrectiveActionFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';

interface CaVoidQueryData {
    canumber?: string;
    caStatus?: string[];
    caPn?: string;
    caCommodity?: string;
    caWhoResp?: string;
    caPo?: string;
    caLn?: number;
    caSupplier?: string;
    caSupPn?: string;
    modLinkFrom?: string;
    modLinkSn?: number;
    workOrder?: string;
    statusList?: Array<{id: string, name: string}>;
    modLinkFromList?: Array<{id: string, name: string}>;
    supplierSiteCodeMap?: { [key: string]: string[] };
}

@Component({
	selector: 'ca-void-query',
	templateUrl: './caVoidQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        TipQaUiComponent,
        WorkOrderFindFormComponent,
        PartNumberFindFormComponent,
        SupplierFindFormComponent,
        CommodityFindFormComponent,
        CorrectiveActionFindFormComponent,
        ReassigneeFindFormComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class CaVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    caVoidQueryService: CaVoidQueryService;
    angularDataService: AngularDataService;
    domain : CaVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    queryComponent = viewChild(GenericCodeMaintenanceQueryComponent);
    tipQaUiComponent = viewChild(TipQaUiComponent);
    workOrderFindForm = viewChild(WorkOrderFindFormComponent);
    partNumberFindForm = viewChild(PartNumberFindFormComponent);
    supplierFindForm = viewChild(SupplierFindFormComponent);
    commodityFindForm = viewChild(CommodityFindFormComponent);
    correctiveActionFindForm = viewChild(CorrectiveActionFindFormComponent);
    reassigneeFindForm = viewChild(ReassigneeFindFormComponent);

    query = signal<CaVoidQueryData>({});
    criticalView = computed<TipQaUiElement[]>(() => {
        const queryData = this.query();
        return this._buildCriticalView(queryData);
    });
    constructor(caVoidQueryService: CaVoidQueryService, angularDataService: AngularDataService,
        caVoidDomain: CaVoidDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef) {
        super("caVoidQuery", angularDataService, navigationService, caVoidDomain, tipSharedService, router);

        this.caVoidQueryService = caVoidQueryService;
        this.angularDataService = angularDataService;
        this.domain = caVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();

        const statusList = this.buildStatusList();
        const modLinkFromList = this.buildLinkedModuleList();
        this.query.set({
            statusList: statusList,
            caStatus: statusList.map(item => item.id),
            modLinkFromList: modLinkFromList,
            modLinkFrom: modLinkFromList[0].id
        });

        this.subscribeToEventQueueService(this.domain, "QUERY_TAB_CLEAR_CLICKED", () => {
            const statusList = this.buildStatusList();
            const modLinkFromList = this.buildLinkedModuleList();
            this.query.set({
                statusList: statusList,
                caStatus: statusList.map(item => item.id),
                modLinkFromList: modLinkFromList,
                modLinkFrom: modLinkFromList[0].id
            });
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params = Object.assign({}, this.query(), { "statusList": undefined, "modLinkFromList": undefined });
        if (this.query().caStatus && this.query().caStatus.length > 0) {
            params.caStatus = this.query().caStatus;
        } else {
            this.warningMessage = this.lang().MUST_SELECT_STATUS;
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
                this.queryComponent()?.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
            this.cdr.markForCheck();
        });
    }

    buildStatusList() {
        let list = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "WCA", "name": this.getVariMessage('WCA') },
            { "id": "WA", "name":  this.getVariMessage('WA')},
            { "id": "WFL", "name": this.getVariMessage('WFL') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];
        return list;
    }

    // buildStatusList() {
    //     let list = [
    //         { "id": "NEW", "name": this.getVariMessage('NEW') },
    //         { "id": "WCA", "name": this.getVariMessage('WCA') },
    //         { "id": "WA", "name": this.getVariMessage('WA') },
    //         { "id": "WFL", "name": this.getVariMessage('WFL') },
    //         { "id": "WCL", "name": this.getVariMessage('WCL') },
    //         { "id": "CLS", "name": this.getVariMessage('CLS') }
    //     ];
    //     return list;
    // }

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

    _buildCriticalView(queryData: CaVoidQueryData): TipQaUiElement[] {
        return [
            {
                "id":               "canumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "CA_NUMBER",
                "showLabel":        true,
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       queryData,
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
                "dataSource":        queryData,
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
                "dataSource":       queryData,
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
                "dataSource":       queryData,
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
                "dataSource":       queryData,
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
                "dataSource":     queryData,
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
                "dataSource":     queryData,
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
                "dataSource":       queryData,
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
                "dataSource":     queryData,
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
                "dataSource":        queryData,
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
                "dataSource":     queryData,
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
                "dataSource":       queryData,
                "bindValue":        "workOrder",
                "maxlength":        50,
                "ngClickEvent":     this.lookupWorkOrder.bind(this),
                "helpdoc_key":      "WORK_ORDER"
            }
        ];
    }

    openCaNumberFindForm() {
        this.correctiveActionFindForm()?.showFindForm();
    }

    correctiveActionFindFormClickOk(data) {
        if ( data && data[0].canumber) {
            this.query.update(q => ({ ...q, canumber: data[0].canumber }));
        }
    }

    lookupWorkOrder() {
        this.workOrderFindForm()?.showFindForm();
    }

    workOrderFindFormClickOk(data) {
        this.query.update(q => ({ ...q, workOrder: data.workOrder }));
    }

    lookupSupplier() {
        this.supplierFindForm()?.showFindForm();
    }

    supplierFindFormClickOk(data) {
        this.query.update(q => ({ ...q, caSupplier: data[0].supplierNumber }));
    }

    openPersonApprovalGroupFindForm() {
        this.reassigneeFindForm()?.showPersonApprovalFindForm();
    }

    approvalGroupFindFormGridClickOK(data) {
        if (data && data[0]) {
            if (data[0].apprGrp || data[0].description) {
                this.query.update(q => ({ ...q, caWhoResp: data[0].apprGrp }));
            } else if (data[0].loginId) {
                this.query.update(q => ({ ...q, caWhoResp: data[0].loginId }));
            }
        }
    }

    lookupCommodity() {
        this.commodityFindForm()?.showFindForm();
    }

    commodityFindFormClickOk(data) {
        this.query.update(q => ({ ...q, caCommodity: data[0].commRefNum }));
    }

    lookupPartNumber() {
        this.partNumberFindForm()?.showFindForm();
    }

    partNumberFindFormClickOk(data) {
        this.query.update(q => ({ ...q, caPn: data[0].partNumber }));
    }

    allOpenCaStatus(element?: any) {
        this.query.update(q => ({
            ...q,
            caStatus: q.statusList.map(item => item.id).filter(id => id !== 'CLS')
        }));
    }

    clearCaStatus(element?: any) {
        this.query.update(q => ({
            ...q,
            caStatus: []
        }));
    }

}
