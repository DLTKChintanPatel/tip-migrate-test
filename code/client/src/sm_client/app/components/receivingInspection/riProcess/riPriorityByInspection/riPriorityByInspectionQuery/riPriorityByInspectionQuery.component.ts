'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { RiPriorityByInspectionQueryService } from './riPriorityByInspectionQuery.service';
import {RiPriorityByInspectionDomain} from '../riPriorityByInspection.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { RiPriorityByInspListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityByInspListRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';

import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ReceiverFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
    selector: 'ri-priority-by-inspection-query',
    templateUrl: './riPriorityByInspectionQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        SupplierFindFormComponent,
        PartNumberFindFormComponent,
        PoNumberFindFormComponent,
        ReceiverFindFormComponent,
        LoginIdFindFormComponent,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class RiPriorityByInspectionQuery extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByInspectionQueryService: RiPriorityByInspectionQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiPriorityByInspectionDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent : SupplierFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent : PoNumberFindFormComponent;
    @ViewChild(ReceiverFindFormComponent) receiverFindFormComponent : ReceiverFindFormComponent;

    siteCodes?: string[] = [ '' ];
    inspStatuses?: string[] = [ '', 'W', 'S', 'C' ];
    inspPriorities?: string[] = [ '', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];

    partNumberMRUValues?: string[];
    supplierMRUValues?: string[];
    poNumberMRUValues?: string[];
    receiverNumberMRUValues?: string[];
    constructor(riPriorityByInspectionQueryService: RiPriorityByInspectionQueryService, angularDataService: AngularDataService, 
        riPriorityByInspectionDomain: RiPriorityByInspectionDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riPriorityByInspectionQuery", angularDataService, navigationService, riPriorityByInspectionDomain, tipSharedService, router);
        
        this.riPriorityByInspectionQueryService = riPriorityByInspectionQueryService;
        this.angularDataService = angularDataService;
        this.domain = riPriorityByInspectionDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.partNumberMRUValues = this.angularDataService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.angularDataService.getMRUList('supplierMRU');
        this.poNumberMRUValues = this.angularDataService.getMRUList('poNumberMRU');
        this.receiverNumberMRUValues = this.angularDataService.getMRUList('receiverNumberMRU');

        this.updateSiteCode();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openReceiverFindForm() {
        this.receiverFindFormComponent.showFindForm();
    }

    receiverFindFormClickOk(data) {
        this.domain.queryData.receiverNum = data[0].receiverNum;
    }

    openPoNumberFindForm() {
        this.poNumberFindFormComponent.showFindForm();
    }

    poNumberFindFormClickOk(data) {
        this.domain.queryData.poNumber = data[0].poNumber;
    }

    openPartFind() {
        this.partNumberFindFormComponent.showFindForm();
    }

    partFindFormGridClickOk(data) {
        this.domain.queryData.partNumber = data[0].partNumber;
    }

    openSupplierFindForm() {
        this.supplierFindFormComponent.showFindForm();
    }

    supplierFindFormGridClickOk(data) {
        this.domain.queryData.supplier = data[0].supplierNumber;
        this.updateSiteCode();
    }

    queryData(){
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.queryData.supplier);
        }
        if (this.domain.queryData.poNumber) {
            this.angularDataService.addMRUEntry('poNumberMRU', this.domain.queryData.poNumber);
        }
        if (this.domain.queryData.receiverNum) {
            this.angularDataService.addMRUEntry('receiverNumberMRU', this.domain.queryData.receiverNum);
        }

        let params : RiPriorityByInspListRequestDTO = {
            businessUnit: this.userData.businessUnit,
            receiverNum:  this.domain.queryData.receiverNum,
            poNumber:     this.domain.queryData.poNumber,
            lineNumber:   this.domain.queryData.lineNumber,
            partNumber:   this.domain.queryData.partNumber,
            supplier:     this.domain.queryData.supplier,
            siteCode:     this.domain.queryData.siteCode,
            inspPriority: this.domain.queryData.inspPriority,
            inspStatus:   this.domain.queryData.inspStatus
        };
        this.riPriorityByInspectionQueryService.getRiPriorityByInspList(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data?.riPriorityByInspList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST); 
            }
        });
    }

    updateSiteCode () {
        this.siteCodes = [ '' ];
        if (this.userData.restrictSupplier) {
            let supplier = this.domain.queryData.supplier;
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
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
                businessUnit: this.userData.businessUnit,
                supplier:     this.domain.queryData.supplier
            };
            this.riPriorityByInspectionQueryService.getSupplierName(params).subscribe(data => {
                this.siteCodes = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodes && this.domain.queryData.siteCode && this.siteCodes.indexOf(this.domain.queryData.siteCode) < 0) {
                    this.domain.queryData.siteCode = "";
                }
                this.siteCodes.sort();
            });
        }
    }

}
