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
import { CharManagementService } from '../charManagement.service';
import { CustomerFindFormComponent, CustomerFindFormEvent } from '../../common/findFormAngular/customerFindForm/customerFindForm.component';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from '../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from '../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProcessFindFormComponent, ProcessFindFormEvent } from '../../common/findFormAngular/processFindForm/processFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PoNumberFindFormComponent } from '../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component';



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
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }
    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processFindFormInit(element: ProcessFindFormComponent) {
        this.processFindForm.componentSetter(element);
    }
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(element: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(element);
    }
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(element);
    }
    poNumberFindFormComponent = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindFormComponent.componentSetter(element);
    }

    supplierFindFormComponent = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindFormComponent.componentSetter(element);
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    constructor(charManagementQueryService: CharManagementQueryService, charManagementService: CharManagementService,
            charManagementDomain: CharManagementDomain, tipSharedService: TipSharedService) {
        super("charManagementQuery", charManagementService, tipSharedService.uiRouter, charManagementDomain, tipSharedService);
        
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
            "rStatus":        this.domain.queryData.active == true ? "A" : "I",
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
