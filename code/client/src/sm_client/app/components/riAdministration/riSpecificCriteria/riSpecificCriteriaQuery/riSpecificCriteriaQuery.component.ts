'use strict';
import { Component, OnInit, OnDestroy, viewChild, signal, effect, ChangeDetectionStrategy } from '@angular/core';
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
import  lodash from 'lodash';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { RiSpecCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecCritQueryRequestDTO.model';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';

@Component({
	selector: 'specific-criteria-query',
	templateUrl: './riSpecificCriteriaQuery.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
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
        SkillLevelFindFormComponent
    ]
})
export class RiSpecificCriteriaQuery extends RiSpecificCriteriaCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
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

    // Signal-based ViewChild references
    supplierFindFormRef = viewChild(SupplierFindFormComponent);
    customerFindFormRef = viewChild(CustomerFindFormComponent);
    partNumberFindFormRef = viewChild(PartNumberFindFormComponent);
    loginIdFindFormRef = viewChild(LoginIdFindFormComponent);
    manufacturerFindFormRef = viewChild(ManufacturerFindFormComponent);
    skillLevelFindFormRef = viewChild(SkillLevelFindFormComponent);
    // Signal properties (reactive)
    siteCodeList = signal<string[]>([]);
    drawRedBorder = signal<boolean>(false);
    accountabilityArray = signal<string[]>([]);
   
    queryComponent = viewChild<GenericCodeMaintenanceQueryComponent>(GenericCodeMaintenanceQueryComponent);
    critStatusArray: string[];

    constructor(riSpecificCriteriaQueryService: RiSpecificCriteriaQueryService, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService, router: Router) {
        super("riSpecificCriteriaQuery", riSpecificCriteriaDomain, tipSharedService, riSpecificCriteriaQueryService, router);
        this.riSpecificCriteriaQueryService = riSpecificCriteriaQueryService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = riSpecificCriteriaDomain;
        // Removed UI-Router reference - replaced with NavigationService
        this.domain.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
        this.domain.customerNumberMRUValues.set(this.angularDataService.getMRUList("customerNumberMRU"));
        this.domain.supplierMRUValues.set(this.angularDataService.getMRUList("supplierMRU"));
        // this.critStatusArray = [ '', 'A', 'W', 'N' ];
        this.accountabilityArray.set([ "", "C", "P", "F", "A" ]);

        // Effects to sync viewChild signals with LazyLoadedChildHelper
        effect(() => {
            const component = this.supplierFindFormRef();
            if (component) this.supplierFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.customerFindFormRef();
            if (component) this.customerFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.partNumberFindFormRef();
            if (component) this.partNumberFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.loginIdFindFormRef();
            if (component) this.loginIdFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.manufacturerFindFormRef();
            if (component) this.manufacturerFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.skillLevelFindFormRef();
            if (component) this.skillLevelFindForm.componentSetter(component);
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    submitQuery(){
        if (this.domain.queryData().partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData().partNumber);
        }
        if (this.domain.queryData().customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryData().customer);
        }
        if (this.domain.queryData().supplierNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryData().supplierNumber);
        }
        let queryDataCopy = lodash.cloneDeep(this.domain.queryData());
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
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setOriginalGridData(data.riSpecCritList);
                    this.domain.getOriginalGridData().forEach(item => {
                        this.convertDataForUI(item);
                    });
                    this.domain.currentRecordIndex.set(0);
                    this.domain.currentSelectedRecord.set({});
                    this.domain.record.set({});
                    this.queryComponent()?.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    updateSiteCode () {
        if (this.domain.queryData().supplierNumber) {
            this.siteCodeList.set([]);
            if (this.userData.activateSupplierBySiteCode) {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes () {
        if (this.domain.queryData().supplierNumber) {
            let params: SupplierNameRequestDTO = {
                businessUnit: this.userData.businessUnit,
                supplier:     this.domain.queryData().supplierNumber
            };
            this.riSpecificCriteriaQueryService.getSupplierName(params).subscribe(data => {
                this.siteCodeList.set(data.siteCodeList ? data.siteCodeList : []);
                if (this.siteCodeList() && this.domain.queryData().siteCode && this.siteCodeList().indexOf(this.domain.queryData().siteCode) < 0) {
                    this.domain.queryData.update(q => ({
                        ...q,
                        siteCode: ""
                    }));
                }
                this.siteCodeList.update(list => [...list].sort());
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
            this.domain.queryData.update(q => ({
                ...q,
                supplierNumber: rows[0].supplierNumber
            }));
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
            this.domain.queryData.update(q => ({
                ...q,
                partNumber: rows[0].partNumber
            }));
        }
    }

    openCustomerFindForm () {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK (rows: CustomerFindFormEvent) {
        this.domain.queryData.update(q => ({
            ...q,
            customer: rows[0].customer
        }));
    }

    openLoginIdFindForm () {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK (rows: LoginIdFindFormEvent) {
        if (rows && rows[0].loginId) {
            this.domain.queryData.update(q => ({
                ...q,
                revisedBy: rows[0].loginId
            }));
        }
    }

    openManufacturerFindForm () {
        this.manufacturerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    manufacturerFindFormGridClickOK (rows: ManufacturerFindFormEvent) {
        if (rows && rows[0].manufacturer) {
            this.domain.queryData.update(q => ({
                ...q,
                manufacturer: rows[0].manufacturer
            }));
        }
    }

    openSkillLevelFindForm() {
        this.skillLevelFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }
     
    skillLevelFindFormGridClickOK(rows: SkillLevelFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].skillLevel) {
            this.domain.queryData.update(q => ({
                ...q,
                skillLevel: rows[0].skillLevel
            }));
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    // Signal update helper functions
    onQueryDataChange(property: string, event: any, isCheckbox: boolean = false): void {
        if (isCheckbox) {
            this.checkBoxToggled(event);
            this.updateQueryDataProperty(property, event.value);
        } else {
            this.updateQueryDataProperty(property, event);
        }
    }

    updateQueryDataProperty(property: string, value: any): void {
        this.domain.queryData.update(q => ({
            ...q,
            [property]: value
        }));
    }

    updateActiveStatus(value: boolean): void {
        this.domain.queryData.update(q => ({
            ...q,
            active: value
        }));
    }

    onSupplierChange(value: any): void {
        this.updateQueryDataProperty('supplierNumber', value);
        this.updateSiteCode();
    }
}
