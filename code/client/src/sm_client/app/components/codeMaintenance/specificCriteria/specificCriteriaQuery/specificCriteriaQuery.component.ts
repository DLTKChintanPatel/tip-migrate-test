'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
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
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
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
    imports: [
    GenericCodeMaintenanceComponent,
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
    vari: any[];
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
	@ViewChild(OperationFindFormComponent) set operationFindFormInit(e: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(e);
    }
    @ViewChild(ProcessFindFormComponent) set processFindFormInit(e: ProcessFindFormComponent) {
        this.processFindForm.componentSetter(e);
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
    @ViewChild(DefectLocationFindFormComponent) set defectLocationFindFormInit(e: DefectLocationFindFormComponent) {
        this.defectLocationFindForm.componentSetter(e);
    }
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(e: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(e);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    critStatusArray: string[];
    accountabilityArray: string[];
    findFormTarget: string;
    selectedField: string;

    constructor(specificCriteriaQueryService: SpecificCriteriaQueryService, specificCriteriaDomain: SpecificCriteriaDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("specificCriteriaQuery", specificCriteriaDomain, tipSharedService, specificCriteriaQueryService, router);
        this.specificCriteriaQueryService = specificCriteriaQueryService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = specificCriteriaDomain;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.critStatusArray = [ '', 'A', 'W', 'N' ];
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        if (this.domain.userData.customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.userData.customer);
        }
        let queryDataCopy = lodash.cloneDeep(this.domain.userData);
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
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.ipCriteriaList;
                    // TWJ-10582 Backend already converts UTC times. convertDataForUI method again converts dates to client's time zone. Removed this code to prevent double conversion.
                    // this.domain.originalGridData.forEach(item =>  this.convertDataForUI(item));
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.record = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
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
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
