// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { CaVoidQueryService } from './caVoidQuery.service';
import {CaVoidDomain} from '../caVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../components/common/enums-angular';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipQaUiElement } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component';

@Component({
	selector: 'ca-void-query',
	templateUrl: './caVoidQuery.html'
  })
export class CaVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    caVoidQueryService: CaVoidQueryService;
    dataService: DataService;
    vari: any[];
    domain: CaVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(TipQaUiComponent) tipQaUiComponent: TipQaUiComponent;

    criticalView?: TipQaUiElement[];
    constructor(caVoidQueryService: CaVoidQueryService, dataService: DataService, 
        caVoidDomain: CaVoidDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caVoidQuery", dataService, uiRouter, caVoidDomain, tipSharedService);
        
        this.caVoidQueryService = caVoidQueryService;
        this.dataService = dataService;
        this.domain = caVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.defaultUiFields();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // Add your query logic here

        // Use following method to navigate to list tab
        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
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

    }

    lookupWorkOrder() {

    }

    lookupSupplier() {

    }

    openPersonApprovalGroupFindForm() {

    }

    lookupCommodity() {

    }
    
    lookupPartNumber() {

    }

    allOpenCaStatus() {

    }

    clearCaStatus() {

    }

}
