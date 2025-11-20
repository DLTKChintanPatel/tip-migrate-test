'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AmSpecificCriteriaQueryService } from './amSpecificCriteriaQuery.service';
import {AmSpecificCriteriaDomain} from '../amSpecificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AuditTypeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/auditTypeFindForm/auditTypeFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { AmSpecificCriteriaCommonController } from '../amSpecificCriteriaCommon.controller';
import { ProcessFindFormComponent, ProcessFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from 'devextreme-angular';
@Component({
	selector: 'am-specific-criteria-query',
	templateUrl: './amSpecificCriteriaQuery.html',
    standalone: true,
    imports: [
    FormsModule,
    CommonModule,
    TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    PartNumberFindFormComponent,
    SupplierFindFormComponent,
    LocationFindFormComponent,
    AuditTypeFindFormComponent,
    ProcessFindFormComponent
  ]
  })
export class AmSpecificCriteriaQuery extends AmSpecificCriteriaCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: AmSpecificCriteriaDomain;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(AuditTypeFindFormComponent) auditTypeFindFormComponent: AuditTypeFindFormComponent;
	@ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
	@ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
	@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processFindFormInit(e: ProcessFindFormComponent) {
        this.processFindForm.componentSetter(e);
    }
    siteCodeList: string[];

    constructor(private amSpecificCriteriaQueryService: AmSpecificCriteriaQueryService, angularDataService: AngularDataService, 
        amSpecificCriteriaDomain: AmSpecificCriteriaDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("amSpecificCriteriaQuery", angularDataService, navigationService, amSpecificCriteriaDomain, tipSharedService, router);
        
        this.angularDataService = angularDataService;
        this.domain = amSpecificCriteriaDomain;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.siteCodeList = [];
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.domain.siteCodeMRUValues = this.angularDataService.getMRUList('siteCodeMRU');
        this.domain.processCodeMRUValues = this.angularDataService.getMRUList('processCodeMRU');
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'query' );
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.supplierNumber) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.queryData.supplierNumber);
        }
        if ( this.domain.queryData.siteCode ) {
            this.angularDataService.addMRUEntry( "siteCodeMRU", this.domain.queryData.siteCode );
        }
        if ( this.domain.queryData.processCode ) {
            this.angularDataService.addMRUEntry( "processCodeMRU", this.domain.queryData.processCode );
        }

        let params = {
            "businessUnit": this.userData.businessUnit,
            "critCode":     this.domain.queryData.critCode,
            "partNumber":   this.domain.queryData.partNumber,
            "supplier":     this.domain.queryData.supplierNumber,
            "siteCode":     this.domain.queryData.siteCode,
            "location":     this.domain.queryData.locationCode,
            "auditType":    this.domain.queryData.auditType,
            "orderBy":      this.domain.queryData.orderBy,
            "rStatus":      this.domain.queryData.active ? 'A' : 'I',
            "queryLbu":     this.domain.queryData.usingChildren,
            "processCode":  this.domain.queryData.processCode,
        };
        this.amSpecificCriteriaQueryService.queryAmSpecificCriteria(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'amSpecificCriteriaList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.amCriteriaList;
                    this.domain.originalGridData.forEach(item => {
                        item.critDate = dateToFrmtDateYyyyMmDd(frmtDateToDate(item.critDate));
                    });
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.record = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    updatedSupplier() {
        this.domain.queryData.siteCode = "";
        this.validateSupplierAndGetSiteCodes();
    }

    validateSupplierAndGetSiteCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.domain.queryData.supplierNumber
        };
        this.amSpecificCriteriaQueryService.getSupplierName(params)
            .subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodeList && this.siteCodeList.length == 1) {
                    this.domain.queryData.siteCode = this.siteCodeList[0];
                }
            });
    }

    openAuditTypeFindForm() {
        this.auditTypeFindFormComponent.showFindForm();
    }
     
    auditTypeFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        this.domain.queryData.auditType = rows[0].auditTypeCode;
    }

    openLocationFindForm() {
        this.locationFindFormComponent.showFindForm({moduleType: 'AM'});
    }
     
    locationFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        this.domain.queryData.locationCode = rows[0].locateCode;
    }

    openSupplierFindForm() {
        this.supplierFindFormComponent.showFindForm();
    }
     
    supplierFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        this.domain.queryData.supplierNumber = rows[0].supplierNumber;
        this.updatedSupplier();
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm();
    }
     
    partNumberFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        this.domain.queryData.partNumber = rows[0].partNumber;
    }

    openProcessFindForm() {
        this.processFindForm.loadComponent().then(component => {
            component.showFindForm({name: 'amspecificcriteriaquery'});
        });  
    }
     
    processFindFormGridClickOK(rows: ProcessFindFormEvent) {
        this.domain.queryData.processCode = rows[0].processCode;
    }
}
