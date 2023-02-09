// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { CharManagementQueryService } from './charManagementQuery.service';
import {CharManagementDomain} from '../charManagement.domain';
import { CharManagementCommonController } from '../charManagementCommon.controller';
import { CharManagementQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/charManagementQueryRequestDTO.model';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceQueryComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS } from '../../common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { SupplierFindFormEvent } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { CustomerFindFormEvent } from '../../common/findFormAngular/customerFindForm/customerFindForm.component';
import { ManufacturerFindFormEvent } from '../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { ProcessFindFormEvent } from '../../common/findFormAngular/processFindForm/processFindForm.component';
import { OperationFindFormEvent } from '../../common/findFormAngular/operationFindForm/operationFindForm.component';


@Component({
	selector: 'char-management-query',
	templateUrl: './charManagementQuery.html'
  })
export class CharManagementQuery extends CharManagementCommonController implements OnInit, OnDestroy {
    charManagementQueryService: CharManagementQueryService;
    dataService: DataService;
    vari: any[];
    domain: CharManagementDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    queryDropDown: any;
    findFormParams: {};

    constructor(charManagementQueryService: CharManagementQueryService, 
            charManagementDomain: CharManagementDomain, tipSharedService: TipSharedService) {
        super("charManagementQuery", tipSharedService.dataService, tipSharedService.uiRouter, charManagementDomain, tipSharedService);
        
        this.charManagementQueryService = charManagementQueryService;
        this.dataService = tipSharedService.dataService;
        this.domain = charManagementDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.queryDropDown = {};
        this.initDropdownList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        let params : CharManagementQueryRequestDTO = {
            "rStatus":        this.domain.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "drawingNo":      this.domain.queryData.drawingNo,
            "drawingRev":     this.domain.queryData.drawingRev,
            "partNumber":     this.domain.queryData.partNumber,
            "partRevision":   this.domain.queryData.partRevision,
            "supplier":       this.domain.queryData.supplier,
            "siteCode":       this.domain.queryData.siteCode,
            "customerNumber": this.domain.queryData.customerNumber,
            "manufacturer":   this.domain.queryData.manufacturer,
            "poNumber":       this.domain.queryData.poNumber,
            "poLine":         this.domain.queryData.poLine,
            "operationCode":  this.domain.queryData.operationCode,
            "stepOrder":      this.domain.queryData.stepOrder,
            "processCode":    this.domain.queryData.processCode,
            "critStatus":     this.domain.queryData.critStatus,
            "critDesc":       this.domain.queryData.critDesc,
            "uomType":        this.domain.queryData.uomType,
            "units2":         this.domain.queryData.units2,
            "stepOrderSub":   this.domain.queryData.stepOrderSub,
            "isComplete":     this.domain.queryData.charManagementStatus,
            "critCode":       this.domain.queryData.critCode,
            "refLocation":    this.domain.queryData.refLocation
        };

        this.charManagementQueryService.queryCharManagement(params).subscribe(data => {
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.charManagementList ? data.charManagementList : [];
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = null;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    openPartNumberFindForm() {
        this.domain.partNumberFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partNumber = rowData[0].partNumber;
            this.domain.queryData.partRevision = rowData[0].partRevision;
        }
    }

    openSupplierFindForm() {
        this.domain.supplierFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        this.supplierUpdated();
        this.domain.queryData.supplier = supplierRowData[0].supplierNumber;
    }

    supplierUpdated() {
        this.domain.queryData.siteCodeList = [];
        if (this.userData.restrictSupplier) {
            this.domain.queryData.siteCodeList = this.domain.queryData.supplier ? [this.domain.queryData.supplier] : [];
            this.domain.queryData.siteCodeList.sort();
        }
    }

    openCustomerFindForm() {
        this.domain.customerFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent) {
        this.domain.queryData.customerNumber = selectedRow[0].customer;
    }

    openManufacturerFindForm() {
        this.domain.manufacturerFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    manufacturerFindFormGridClickOK(selectedRow: ManufacturerFindFormEvent) {
        this.domain.queryData.manufacturer = selectedRow[0].manufacturer;
    }

    insertPoNumber() {
        this.domain.poNumberFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    poNumberFindFormGridClickOK(selectedRow) {
        this.domain.queryData.poNumber = selectedRow[0].poNumber;
    }

    openOperationFindForm() {
        this.findFormParams = {};
        this.domain.operationFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    selectOperationFind(selectedRow: OperationFindFormEvent) {
        if (selectedRow && selectedRow[0]) {
            this.domain.queryData.operationCode = selectedRow[0].operationCode;
        }
    }

    openProcessCodeFindForm() {
        this.domain.processFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    processCodeFindFormGridClickOK(selectedRow: ProcessFindFormEvent) {
        this.domain.queryData.processCode = selectedRow[0].processCode;
    }

    initDropdownList() {
        this.queryDropDown.uomTypeList = [
            {
                "id":   "A",
                "name": "Any"
            },
            {
                "id":   "M",
                "name": "Metric"
            },
            {
                "id":   "I",
                "name": "Imperial"
            } ];

        this.queryDropDown.siteCodeList = [];
        this.queryDropDown.statusList = [
            {
                "id":   "N",
                "name": "NEW"
            },
            {
                "id":   "F",
                "name": "WIP"
            },
            {
                "id":   "T",
                "name": "CMP"
            } ];
    }

}
