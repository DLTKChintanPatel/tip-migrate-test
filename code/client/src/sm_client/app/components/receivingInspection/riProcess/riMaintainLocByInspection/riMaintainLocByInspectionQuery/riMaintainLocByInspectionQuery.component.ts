'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { RiMaintainLocByInspectionQueryService } from './riMaintainLocByInspectionQuery.service';
import {RiMaintainLocByInspectionDomain} from '../riMaintainLocByInspection.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS} from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {ReceiverFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component";
import {PartNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {SupplierFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import {PoNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import {LocationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import {WarehouseFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import {FactoryFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import {RiMaintainLocByInspListRequestDTO} from "src/sm_client/app/common/dataservice/dto/riMaintainLocByInspListRequestDTO.model";
import {SupplierNameRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'ri-maintain-loc-by-inspection-queryData',
	templateUrl: './riMaintainLocByInspectionQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        LocationFindFormComponent,
        PartNumberFindFormComponent,
        PoNumberFindFormComponent,
        SupplierFindFormComponent,
        WarehouseFindFormComponent,
        FactoryFindFormComponent,
        ReceiverFindFormComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        CapitalizeDirective
    ]
})
export class RiMaintainLocByInspectionQuery extends BaseComponentController implements OnInit, OnDestroy {
    riMaintainLocByInspectionQueryService: RiMaintainLocByInspectionQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiMaintainLocByInspectionDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    partNumberMRUValues: string[];
    supplierMRUValues: string[];
    poNumberMRUValues: string[];
    locationMRUValues: string[];
    warehouseMRUValues: string[];
    factoryCodeMRUValues: string[];
    receiverNumberMRUValues: string[];
    siteCodes: string[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ReceiverFindFormComponent) receiverFindFormComponent: ReceiverFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent: PoNumberFindFormComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(WarehouseFindFormComponent) warehouseFindFormComponent: WarehouseFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;

    constructor(riMaintainLocByInspectionQueryService: RiMaintainLocByInspectionQueryService, angularDataService: AngularDataService, 
        riMaintainLocByInspectionDomain: RiMaintainLocByInspectionDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riMaintainLocByInspectionQuery", angularDataService, navigationService, riMaintainLocByInspectionDomain, tipSharedService, router);
        
        this.riMaintainLocByInspectionQueryService = riMaintainLocByInspectionQueryService;
        this.angularDataService = angularDataService;
        this.domain = riMaintainLocByInspectionDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.siteCodes = [''];
        this.updateSiteCode();
        this.partNumberMRUValues = this.angularDataService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.angularDataService.getMRUList('supplierMRU');
        this.poNumberMRUValues = this.angularDataService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.angularDataService.getMRUList('locationMRU');
        this.warehouseMRUValues = this.angularDataService.getMRUList('warehouseMRU');
        this.factoryCodeMRUValues = this.angularDataService.getMRUList('factoryCodeMRU');
        this.receiverNumberMRUValues = this.angularDataService.getMRUList('receiverNumberMRU');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        this.updateMRUs();
        let params : RiMaintainLocByInspListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "receiverNum":  this.domain.queryData.receiverNum,
            "poNumber":     this.domain.queryData.poNumber,
            "partNumber":   this.domain.queryData.partNumber,
            "supplier":     this.domain.queryData.supplier,
            "siteCode":     this.domain.queryData.siteCode,
            "location":     this.domain.queryData.location,
            "warehouse":    this.domain.queryData.warehouse,
            "factoryCode":  this.domain.queryData.factoryCode,
            "dateRecFrom":  dateToFrmtDate(this.domain.queryData.dateRecFrom),
            "dateRecTo":    dateToFrmtDate(this.domain.queryData.dateRecTo)
        };

        this.riMaintainLocByInspectionQueryService.getRiMaintainLocByInspList( params )
            .subscribe( data => {
                if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.riMaintainLocByInspList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    updateMRUs () {
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.queryData.supplier);
        }
        if (this.domain.queryData.poNumber) {
            this.angularDataService.addMRUEntry('poNumberMRU', this.domain.queryData.poNumber);
        }
        if (this.domain.queryData.location) {
            this.angularDataService.addMRUEntry('locationMRU', this.domain.queryData.location);
        }
        if (this.domain.queryData.warehouse) {
            this.angularDataService.addMRUEntry('warehouseMRU', this.domain.queryData.warehouse);
        }
        if (this.domain.queryData.factoryCode) {
            this.angularDataService.addMRUEntry('factoryCodeMRU', this.domain.queryData.factoryCode);
        }
        if (this.domain.queryData.receiverNum) {
            this.angularDataService.addMRUEntry('receiverNumberMRU', this.domain.queryData.receiverNum);
        }
    }

    updateSiteCode () {
        this.siteCodes = [ '' ];
        if (this.userData.restrictSupplier) {
            let supplier = this.domain.queryData.supplier;
            for (let i in this.userData.supplierSiteCodeMap[supplier]) {
                this.siteCodes.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
            if (this.siteCodes && this.domain.queryData.siteCode && this.siteCodes.indexOf(this.domain.queryData.siteCode) < 0) {
                this.domain.queryData.siteCode = "";
            }
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.queryData && this.domain.queryData.supplier) {
            let params : SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryData.supplier
            };
            this.riMaintainLocByInspectionQueryService.getSupplierName(params).subscribe(data => {
                this.siteCodes = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodes && this.domain?.queryData?.siteCode && this.siteCodes.indexOf(this.domain.queryData.siteCode) < 0) {
                    this.domain.queryData.siteCode = "";
                }
                this.siteCodes.sort();
            });
        }
    }

    openReceiverFindForm() {
        this.receiverFindFormComponent.showFindForm(this);
    }

    openPartFind() {
        this.partNumberFindFormComponent.showFindForm();
    }

    openSupplierFindForm() {
        this.supplierFindFormComponent.showFindForm(this);
    }

    openPoNumberFindForm() {
        this.poNumberFindFormComponent.showFindForm(this);
    }

    openLocationFindForm() {
        this.locationFindFormComponent.showFindForm();
    }

    openWarehouseFindForm() {
        this.warehouseFindFormComponent.showFindForm();
    }

    openFactoryFindForm() {
        this.factoryFindFormComponent.showFindForm();
    }

    /// click Ok methods
    receiverFindFormGridClickOK(rowData) {
        this.domain.queryData.receiverNum = rowData[0].receiverNum;
    }

    partNumberFindFormGridClickOK(rowData) {
        this.domain.queryData.partNumber = rowData[0].partNumber;
    }

    supplierFindFormGridClickOK(rowData) {
        this.domain.queryData.supplier = rowData[0].supplierNumber;
        this.updateSiteCode();
    }

    wareHouseFindFormGridClickOK(rowData) {
        this.domain.queryData.warehouse = rowData[0].warehouse;
    }

    poNumberFindFormGridClickOK(rowData) {
        this.domain.queryData.poNumber = rowData[0].poNumber;
    }

    locationFindFormGridClickOK(rowData) {
        this.domain.queryData.location = rowData[0].locateCode;
    }

    factoryFindFormGridClickOK(rowData){
        this.domain.queryData.factoryCode = rowData[0].factoryCode;
    }

}
