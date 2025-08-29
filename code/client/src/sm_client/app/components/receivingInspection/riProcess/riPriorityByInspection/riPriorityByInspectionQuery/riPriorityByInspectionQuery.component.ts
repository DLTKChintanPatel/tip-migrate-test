// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { RiPriorityByInspectionQueryService } from './riPriorityByInspectionQuery.service';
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
@Component({
	selector: 'ri-priority-by-inspection-query',
	templateUrl: './riPriorityByInspectionQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    SupplierFindFormComponent,
    PartNumberFindFormComponent,
    PoNumberFindFormComponent,
    ReceiverFindFormComponent,
    LoginIdFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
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
        riPriorityByInspectionDomain: RiPriorityByInspectionDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("riPriorityByInspectionQuery", angularDataService, navigationService, riPriorityByInspectionDomain, tipSharedService);
        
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
        this.domain.userData.receiverNum = data[0].receiverNum;
    }

    openPoNumberFindForm() {
        this.poNumberFindFormComponent.showFindForm();
    }

    poNumberFindFormClickOk(data) {
        this.domain.userData.poNumber = data[0].poNumber;
    }

    openPartFind() {
        this.partNumberFindFormComponent.showFindForm();
    }

    partFindFormGridClickOk(data) {
        this.domain.userData.partNumber = data[0].partNumber;
    }

    openSupplierFindForm() {
        this.supplierFindFormComponent.showFindForm();
    }

    supplierFindFormGridClickOk(data) {
        this.domain.userData.supplier = data[0].supplierNumber;
        this.updateSiteCode();
    }

    queryData(){
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        if (this.domain.userData.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.userData.supplier);
        }
        if (this.domain.userData.poNumber) {
            this.angularDataService.addMRUEntry('poNumberMRU', this.domain.userData.poNumber);
        }
        if (this.domain.userData.receiverNum) {
            this.angularDataService.addMRUEntry('receiverNumberMRU', this.domain.userData.receiverNum);
        }

        let params : RiPriorityByInspListRequestDTO = {
            businessUnit: this.userData.businessUnit,
            receiverNum:  this.domain.userData.receiverNum,
            poNumber:     this.domain.userData.poNumber,
            lineNumber:   this.domain.userData.lineNumber,
            partNumber:   this.domain.userData.partNumber,
            supplier:     this.domain.userData.supplier,
            siteCode:     this.domain.userData.siteCode,
            inspPriority: this.domain.userData.inspPriority,
            inspStatus:   this.domain.userData.inspStatus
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
            let supplier = this.domain.userData.supplier;
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                this.siteCodes.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
            if (this.siteCodes && this.domain.userData.siteCode && this.siteCodes.indexOf(this.domain.userData.siteCode) < 0) {
                this.domain.userData.siteCode = "";
            }
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.userData && this.domain.userData.supplier) {
            let params : SupplierNameRequestDTO = {
                businessUnit: this.userData.businessUnit,
                supplier:     this.domain.userData.supplier
            };
            this.riPriorityByInspectionQueryService.getSupplierName(params).subscribe(data => {
                this.siteCodes = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodes && this.domain.userData.siteCode && this.siteCodes.indexOf(this.domain.userData.siteCode) < 0) {
                    this.domain.userData.siteCode = "";
                }
                this.siteCodes.sort();
            });
        }
    }

}
