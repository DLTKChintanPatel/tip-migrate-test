'use strict';
import { Component, OnInit, OnDestroy, viewChild, signal, effect, ChangeDetectionStrategy } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { SpecificCriteriaQueryService } from './specificCriteriaQuery.service';
import {SpecificCriteriaDomain} from '../specificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SpecificCriteriaCommonController } from '../specificCriteriaCommon.controller';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { ProcessFindFormComponent, ProcessFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { DefectLocationFindFormComponent, DefectLocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import * as lodash from 'lodash';
import { booleanToTf } from 'src/sm_client/app/utils/tipUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
	selector: 'specific-criteria-query',
	templateUrl: './specificCriteriaQuery.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
    TipDateFieldComponent,
    FormsModule,
    CommonModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    OperationFindFormComponent,
    ProcessFindFormComponent,
    CustomerFindFormComponent,
    PartNumberFindFormComponent,
    LoginIdFindFormComponent,
    SkillLevelFindFormComponent,
    DefectLocationFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    CapitalizeDirective,
    ValidateNumber
  ]
  })
export class SpecificCriteriaQuery extends SpecificCriteriaCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: SpecificCriteriaDomain;
    specificCriteriaQueryService: SpecificCriteriaQueryService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    defectLocationFindForm = new LazyLoadedChildHelper<DefectLocationFindFormComponent>();
    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();

    // Signal-based ViewChild references
    operationFindFormRef = viewChild(OperationFindFormComponent);
    processFindFormRef = viewChild(ProcessFindFormComponent);
    customerFindFormRef = viewChild(CustomerFindFormComponent);
    partNumberFindFormRef = viewChild(PartNumberFindFormComponent);
    loginIdFindFormRef = viewChild(LoginIdFindFormComponent);
    defectLocationFindFormRef = viewChild(DefectLocationFindFormComponent);
    skillLevelFindFormRef = viewChild(SkillLevelFindFormComponent);
    queryComponent = viewChild<GenericCodeMaintenanceQueryComponent>(GenericCodeMaintenanceQueryComponent);

    // Signal properties (reactive - used in templates)
    critStatusArray = signal<string[]>([]);
    accountabilityArray = signal<string[]>([]);

    // Plain properties (internal state only)
    findFormTarget: string;
    selectedField: string;

    constructor(specificCriteriaQueryService: SpecificCriteriaQueryService, specificCriteriaDomain: SpecificCriteriaDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("specificCriteriaQuery", specificCriteriaDomain, tipSharedService, specificCriteriaQueryService, router);
        this.specificCriteriaQueryService = specificCriteriaQueryService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = specificCriteriaDomain;
        // Removed UI-Router reference - replaced with NavigationService
        this.domain.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
        this.domain.customerNumberMRUValues.set(this.angularDataService.getMRUList("customerNumberMRU"));
        this.critStatusArray.set([ '', 'A', 'W', 'N' ]);
        this.accountabilityArray.set([ "", "C", "P", "F", "A" ]);

        // Effects to sync viewChild signals with LazyLoadedChildHelper
        effect(() => {
            const component = this.operationFindFormRef();
            if (component) this.operationFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.processFindFormRef();
            if (component) this.processFindForm.componentSetter(component);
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
            const component = this.defectLocationFindFormRef();
            if (component) this.defectLocationFindForm.componentSetter(component);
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

    queryData(){
        if (this.domain.queryData().partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData().partNumber);
        }
        if (this.domain.queryData().customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryData().customer);
        }
        let queryDataCopy = lodash.cloneDeep(this.domain.queryData());
        this.convertDataForServer(queryDataCopy);
        let params: IpSpecificCriteriaRequestDTO = {
            "critCode":              queryDataCopy.critCode,
            "operationCode":         queryDataCopy.operationCode,
            "stepOrderSub":          queryDataCopy.stepOrderSub,
            "partNumber":            queryDataCopy.partNumber,
            "defectLocation":        queryDataCopy.defectLocation,
            "customer":              queryDataCopy.customer,
            "revisedBy":             queryDataCopy.revisedBy,
            "skillLevel":            queryDataCopy.skillLevel,
            "accountability":        queryDataCopy.accountability,
            "stepOrder":             queryDataCopy.stepOrder,
            "processCode":           queryDataCopy.processCode,
            "partRevision":          queryDataCopy.partRevision,
            "refrenceLocation":      queryDataCopy.refrenceLocation,
            "revisionRequired":      booleanToTf(queryDataCopy.revisionRequired),
            "approvedBy":            queryDataCopy.approvedBy,
            "completedBy":           queryDataCopy.completedBy,
            "activeDeactive":        queryDataCopy.active ? "A" : "I",
            "businessUnit":          this.userData.businessUnit,
            "critStatus":            queryDataCopy.critStatus,
            "prvntIfPriorCritIncmp": booleanToTf(queryDataCopy.prvntIfPriorCritIncmp),
            "approved":              booleanToTf(queryDataCopy.approved),
            "completed":             booleanToTf(queryDataCopy.completed),
            "dateRevised":           queryDataCopy.dateRevised,
            "dateApproved":          queryDataCopy.dateApproved,
            "dateCompleted":         queryDataCopy.dateCompleted,
            "machineDataDeviceId":   queryDataCopy.deviceId,
            "queryLbu":              queryDataCopy.usingChildren
        };
        this.specificCriteriaQueryService.getSpecificCriteriaList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'specificCriteriaList: ', data );
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setOriginalGridData(data.ipCriteriaList);
                    // TWJ-10582 Backend already converts UTC times. convertDataForUI method again converts dates to client's time zone. Removed this code to prevent double conversion.
                    // this.domain.originalGridData.forEach(item =>  this.convertDataForUI(item));
                    this.domain.currentRecordIndex.set(0);
                    this.domain.currentSelectedRecord.set({});
                    this.domain.record.set({});
                    this.queryComponent().navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    openOperationFind(target: string) {
        this.findFormTarget = target;
        this.operationFindForm.loadComponent().then(component => {
            component.setAppliesToTrue('APPLIES_TO_IP');
            component.setOperationMethod('I');
            component.showFindForm(false);
        });
    }
     
    operationFindFormGridClickOK(rows: OperationFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            if (this.findFormTarget == 'query') {
                this.domain.userData.operationCode = rows[0].operationCode;
                this.domain.queryData.update(q => ({...q, operationCode: rows[0].operationCode}));
            }
        }
    }

    openProcessFindForm(target: string) {
        this.findFormTarget = target;
        this.processFindForm.loadComponent().then(component => {
            component.showFindForm({name: 'ipInspect'});
        });
    }
     
    processFindFormGridClickOK(rows: ProcessFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].processCode) {
            if (this.findFormTarget == 'query') {
                this.domain.userData.processCode = rows[0].processCode;
                this.domain.queryData.update(q => ({...q, processCode: rows[0].processCode}));
            }
        }
    }

    openPartNumberFindForm(target: string) {
        this.findFormTarget = target;
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }
     
    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        if (rows && rows.length > 0 && rows[0] && rows[0].partNumber) {
            if (this.findFormTarget == 'query') {
                this.domain.userData.partNumber = rows[0].partNumber;
                this.domain.queryData.update(q => ({...q, partNumber: rows[0].partNumber}));
            }
        }
    }

    openCustomerFindForm () {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK (rows: CustomerFindFormEvent) {
        this.domain.userData.customer = rows[0].customer;
        this.domain.queryData.update(q => ({...q, customer: rows[0].customer}));
    }

    openLoginIdFindForm (fromField: string) {
        this.selectedField = fromField;
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK (rows: LoginIdFindFormEvent) {
        if (rows && rows[0].loginId) {
            this.domain.userData[this.selectedField] = rows[0].loginId;
            this.domain.queryData.update(q => ({...q, [this.selectedField]: rows[0].loginId}));
        }
    }

    openDefectLocationFindForm () {
        this.defectLocationFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    defectLocationFindFormGridClickOK (rows: DefectLocationFindFormEvent) {
        if (rows && rows[0].defectLocation) {
            this.domain.userData.defectLocation = rows[0].defectLocation;
            this.domain.queryData.update(q => ({...q, defectLocation: rows[0].defectLocation}));
        }
    }

    openSkillLevelFindFormModal () {
        this.skillLevelFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    skillLevelFindFormGridClickOK (rows: SkillLevelFindFormEvent) {
        if (rows && rows[0].skillLevel) {
            this.domain.userData.skillLevel = rows[0].skillLevel;
            this.domain.queryData.update(q => ({...q, skillLevel: rows[0].skillLevel}));
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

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
}
