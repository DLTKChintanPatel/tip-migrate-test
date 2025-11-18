'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RiSpecificCriteriaQueryService } from './riSpecificCriteriaQuery.service';
import {RiSpecificCriteriaDomain} from '../riSpecificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { RiSpecificCriteriaCommonController } from '../riSpecificCriteriaCommon.controller';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import * as lodash from 'lodash';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { RiSpecCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecCritQueryRequestDTO.model';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { TipQaUiLabelComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.component';
import { TipQaUiDropDownComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-drop-down/tip-qa-ui-drop-down.component';
import { ValidationSetupComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/validation-setup/validation-setup.component';

@Component({
	selector: 'specific-criteria-query',
	templateUrl: './riSpecificCriteriaQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        LoginIdFindFormModule,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        PartNumberFindFormComponent,
        SupplierFindFormComponent,
        CustomerFindFormComponent,
        ManufacturerFindFormComponent,
        LoginIdFindFormComponent,
        SkillLevelFindFormComponent,
        TipQaUiComponent,
        TipQaUiLabelComponent,
        TipQaUiDropDownComponent,
        ValidationSetupComponent
    ]
})
export class RiSpecificCriteriaQuery extends RiSpecificCriteriaCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiSpecificCriteriaDomain;
    riSpecificCriteriaQueryService: RiSpecificCriteriaQueryService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    siteCodeList: string[];
    drawRedBorder: boolean;
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(e: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(e);
    }
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(e: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(e);
    }
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }
    @ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(e: ManufacturerFindFormComponent) {
        this.manufacturerFindForm.componentSetter(e);
    }
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(e: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(e);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    critStatusArray: string[];
    accountabilityArray: string[];

    constructor(riSpecificCriteriaQueryService: RiSpecificCriteriaQueryService, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService, router: Router) {
        super("riSpecificCriteriaQuery", riSpecificCriteriaDomain, tipSharedService, riSpecificCriteriaQueryService, router);
        this.riSpecificCriteriaQueryService = riSpecificCriteriaQueryService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = riSpecificCriteriaDomain;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.domain.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        // this.critStatusArray = [ '', 'A', 'W', 'N' ];
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryData.customer);
        }
        if (this.domain.queryData.supplierNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryData.supplierNumber);
        }
        let queryDataCopy = lodash.cloneDeep(this.domain.queryData);
        this.convertDataForServer(queryDataCopy);
        let params: RiSpecCritQueryRequestDTO = {
            "rStatus":               queryDataCopy.active ? 'A' : 'I',
            "critCode":              queryDataCopy.critCode,
            "supplier":              queryDataCopy.supplierNumber,
            "siteCode":              queryDataCopy.siteCode,
            "manufacturer":          queryDataCopy.manufacturer,
            "poNumber":              queryDataCopy.poNumber,
            "poLine":                queryDataCopy.poLine,
            "accountability":        queryDataCopy.accountability,
            "partNumber":            queryDataCopy.partNumber,
            "customer":              queryDataCopy.customer,
            "revisedBy":             queryDataCopy.revisedBy,
            "skillLevel":            queryDataCopy.skillLevel,
            "partRevision":          queryDataCopy.partRevision,
            "businessUnit":          this.userData.businessUnit,
            "dateRevisedFrom":       queryDataCopy.dateRevisedFrom,
            "dateRevisedTo":         queryDataCopy.dateRevisedTo,
            "machineDataDeviceId":   queryDataCopy.machineDataDeviceId,
            "queryLbu":              queryDataCopy.usingChildren
        };
        this.riSpecificCriteriaQueryService.getRiSpecificCriteriaList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'riSpecificCriteriaList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.riSpecCritList;
                    this.domain.originalGridData.forEach(item => {
                        this.convertDataForUI(item);
                    });
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.record = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    updateSiteCode () {
        if (this.domain.queryData.supplierNumber) {
            this.siteCodeList = [];
            if (this.userData.activateSupplierBySiteCode) {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes () { 
        if (this.domain.queryData.supplierNumber) {
            let params: SupplierNameRequestDTO = {
                businessUnit: this.userData.businessUnit,
                supplier:     this.domain.queryData.supplierNumber
            };
            this.riSpecificCriteriaQueryService.getSupplierName(params).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodeList && this.domain.queryData.siteCode && this.siteCodeList.indexOf(this.domain.queryData.siteCode) < 0) {
                    this.domain.queryData.siteCode = "";
                }
                this.siteCodeList.sort();
            });
        }
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }
     
    supplierFindFormGridClickOK(rows: SupplierFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].supplierNumber) {
            this.domain.queryData.supplierNumber = rows[0].supplierNumber;
            this.updateSiteCode();
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }
     
    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].partNumber) {
            this.domain.queryData.partNumber = rows[0].partNumber;
        }
    }

    openCustomerFindForm () {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK (rows: CustomerFindFormEvent) {
        this.domain.queryData.customer = rows[0].customer;
    }

    openLoginIdFindForm () {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK (rows: LoginIdFindFormEvent) {
        if (rows && rows[0].loginId) {
            this.domain.queryData.revisedBy = rows[0].loginId;
        }
    }

    openManufacturerFindForm () {
        this.manufacturerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    manufacturerFindFormGridClickOK (rows: ManufacturerFindFormEvent) {
        if (rows && rows[0].manufacturer) {
            this.domain.queryData.manufacturer = rows[0].manufacturer;
        }
    }

    openSkillLevelFindForm() {
        this.skillLevelFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }
     
    skillLevelFindFormGridClickOK(rows: SkillLevelFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].skillLevel) {
            this.domain.queryData.skillLevel = rows[0].skillLevel;
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
