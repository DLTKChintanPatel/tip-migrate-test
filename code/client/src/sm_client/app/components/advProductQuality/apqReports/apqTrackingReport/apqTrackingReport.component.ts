import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectorRef } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { ApqTrackingReportService } from "./apqTrackingReport.service";
import { ApqReportsDomain } from "../apqReports.domain";
import { ApqReportsCommonController } from "../apqReportsCommon.controller";
import {ApqReportsService} from "../apqReports.service";
import * as lodash from 'lodash';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {TipDownloadFileComponent} from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import {dateToFrmtDate} from "src/sm_client/app/utils/dateUtils";
import { ApqTrackingReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqTrackingReportRequestDTO.model';
import {isNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    PartNumberFindFormComponent,
    PartNumberFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {
    CommodityFindFormComponent,
    CommodityFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
import {
    PoNumberFindFormComponent,
    PoNumberFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import {
    SupplierFindFormComponent,
    SupplierFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import {
    CustomerFindFormComponent,
    CustomerFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import {
    ProjectFindFormComponent,
    ProjectFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import {
    ContractFindFormComponent,
    ContractFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import {
    ProgramFindFormComponent,
    ProgramFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import {ModelNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.component";
import {
    PartCriticalityFindFormComponent,
    PartCriticalityFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component";
import {
    ProductGroupFindFormComponent,
    ProductGroupFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import {SupplierNameRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import {AssigneeRecordDataDTO} from "src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model";
import {GModelNumber} from "src/sm_client/app/common/dataservice/domain/gModelNumber.model";
import {LoginIdFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import {RiskAssessmentLevelListRequestDTO} from "src/sm_client/app/common/dataservice/dto/riskAssessmentLevelListRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { TipQaUiLabelComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.component';
import { ValidationSetupComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/validation-setup/validation-setup.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipQaUiDropDownComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-drop-down/tip-qa-ui-drop-down.component';

@Component({
    selector: 'apq-tracking-report',
    templateUrl: './apqTrackingReport.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDateFieldModule,
        TipDownloadFileComponent,
        PartNumberFindFormComponent,
        CommodityFindFormComponent,
        PoNumberFindFormComponent,
        SupplierFindFormComponent,
        CustomerFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        ProgramFindFormComponent,
        ModelNumberFindFormComponent,
        PartCriticalityFindFormComponent,
        ProductGroupFindFormComponent,
        LoginIdFindFormComponent,
        TipQaUiComponent,
        TipQaUiLabelComponent,
        ValidationSetupComponent,
        TipAttributeDirectivesModule,
        TipQaUiDropDownComponent
    ],    
})

export class ApqTrackingReport extends ApqReportsCommonController implements OnInit, OnDestroy{
    record: QueryValues;
    apqTypes: string[] = [];
    apqStatuses: (ApqStatus)[] = [];
    siteCodeList: string[] = [];
    riskAssessmentLevelList: string[] = [];

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    modelNumberFindForm = new LazyLoadedChildHelper<ModelNumberFindFormComponent>();
    partCriticalityFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(e: CommodityFindFormComponent) {
        this.commodityFindForm.componentSetter(e);
    }

    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(e: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(e);
    }

    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(e: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(e);
    }

    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(e: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(e);
    }

    @ViewChild(ModelNumberFindFormComponent) set modelNumberFindFormInit(e: ModelNumberFindFormComponent) {
        this.modelNumberFindForm.componentSetter(e);
    }

    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(e: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(e);
    }

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }

    @ViewChild(PartCriticalityFindFormComponent) set partCriticalityFindFormInit(e: PartCriticalityFindFormComponent) {
        this.partCriticalityFindForm.componentSetter(e);
    }

    @ViewChild(ContractFindFormComponent) set contractFindFormInit(e: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(e);
    }

    @ViewChild(ProgramFindFormComponent) set pogramFindFormInit(e: ProgramFindFormComponent) {
        this.programFindForm.componentSetter(e);
    }

    @ViewChild(ProductGroupFindFormComponent) set productGroupFindFormInit(e: ProductGroupFindFormComponent) {
        this.productGroupFindForm.componentSetter(e);
    }

    constructor(private apqTrackingReportService: ApqTrackingReportService, apqReportsService: ApqReportsService,
                apqReportsDomain: ApqReportsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef) {
        super("apqTrackingReport", apqReportsService, navigationService, apqReportsDomain, tipSharedService, router);

        this.domain = apqReportsDomain;
        // Initialize record object to prevent undefined errors in template
        this.record = {};
        // Initialize domain properties to prevent undefined errors in template
        if (!this.domain.supplierRestrictionObj) {
            this.domain.supplierRestrictionObj = { supplierRestricted: false };
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        // Initialize language variables - this ensures vari[0] is available for UI elements
        this.vari = this.angularDataService.returnLanguage();
        // Trigger change detection to update UI elements with language data
        this.cdr.detectChanges();
        this.activate();
        // Trigger another change detection after activate() to ensure all async data is reflected
        setTimeout(() => this.cdr.detectChanges(), 0);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.record = {};
        this.resetFields();
        this.apqTypes = [];
        this.getApqTypes().then((success) => {
            if(success) {
                this.apqTypes = lodash.cloneDeep(this.domain.activeApqTypes);
                this.record.apqType = lodash.cloneDeep(this.apqTypes);
                this.includeExcludeInactiveApqTypes();
            }
        });

        this.getRiskAssessmentLevelList();
        this.apqStatuses = [
            { "value": 'NEW', "text": this.vari[0].APQ_NEW_MULTI_SELECT },
            { "value": 'WP', "text": this.vari[0].WP_MULTI_SELECT },
            { "value": 'WA', "text": this.vari[0].WA_MULTI_SELECT },
            { "value": 'WCL', "text": this.vari[0].WCL_MULTI_SELECT },
            { "value": 'CLS', "text": this.vari[0].CLS_MULTI_SELECT }
        ];

        this.record.apqStatus = [];
        this.apqStatuses.forEach((status) => {
            this.record.apqStatus.push(status.value);
        });
    }

    includeExcludeInactiveApqTypes() {
        if (this.record.includeInactive) {
            this.apqTypes = lodash.cloneDeep(this.domain.allApqTypes);
            this.record.apqType = lodash.cloneDeep(this.apqTypes);
        } else {
            this.apqTypes = lodash.cloneDeep(this.domain.activeApqTypes);
            this.record.apqType = lodash.cloneDeep(this.apqTypes);
        }
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            this.downloadReport();
        } else {
            let warningMessage = res.messages.join("\n");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        let result = {
            "success":  true,
            "messages": []
        };

        if (this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo) < 0) {
            result.success = false;
            result.messages.push(this.vari[0].ENTER_VALID_DATE_RANGE_FOR_DATE_CREATED_FIELD);
        }

        if (this.validateDates(this.record.dateDueFrom, this.record.dateDueTo) < 0) {
            result.success = false;
            result.messages.push(this.vari[0].ENTER_VALID_DATE_RANGE_FOR_DATE_DUE_FIELD);
        }

        if (!this.record.apqType || this.record.apqType.length < 1) {
            result.success = false;
            result.messages.push(this.vari[0].PLEASE_SELECT_FME_TYPE_BEFORE_CONTINUING);
        }

        if (!this.record.apqStatus || this.record.apqStatus.length < 1) {
            result.success = false;
            result.messages.push(this.vari[0].PLEASE_SELECT_FME_STATUS_BEFORE_CONTINUING);
        }

        return result;
    }

    validateDates(dateFrom, dateTo) {
        if (!dateFrom || !dateTo) {
            return 1;
        }
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(dateFrom.getFullYear(), dateFrom.getMonth(), dateFrom.getDate());
        const utc2 = Date.UTC(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    downloadReport() {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'apq/getApqTrackingReport', fields: this.prepareParamsForReport()});
    }

    prepareParamsForReport() {
        let upperCaseFields = [
            "partBuyer", "planner", "partNumber", "modelNumber", "customer", "supplierNumber", "siteCode", "poNumber", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "apqDrawNum", "riskAssessmentLevel"
        ];

        let dateFields = [
            "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo"
        ];

        let params: ApqTrackingReportRequestDTO = {
            "apqStatusList": this.record.apqStatus,
            "apqTypeList":   this.record.apqType,
            "whoModified":   this.record.whoModified ? this.record.whoModified : null,
            "poLine":        this.record.poLine ? this.record.poLine : null,
            "groupBy":       this.record.groupBy,
            "businessUnit":  this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        upperCaseFields.forEach(fieldName => {
            params[fieldName] = this.record[fieldName] ? this.record[fieldName].toUpperCase() : null;
        });

        dateFields.forEach(fieldName => {
            params[fieldName] = this.record[fieldName] ? dateToFrmtDate(this.record[fieldName]) : null;
        });

        return params;
    }

    resetFields() {
        let nullableFields = [
            "apqType", "partBuyer", "planner", "partNumber", "modelNumber", "whoModified", "customer", "supplierNumber", "siteCode", "poNumber", "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "poLine", "riskAssessmentLevel", "apqDrawNum"
        ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });

        this.record.groupBy = "apqType";
        this.record.includeInactive = false;
        this.siteCodeList = [];

        this.setApqStatus();
        this.includeExcludeInactiveApqTypes();
    }

    setApqStatus() {
        this.record.apqStatus = [];
        this.apqStatuses.forEach((status) => {
            if (status.value != 'CLS') {
                this.record.apqStatus.push(status.value);
            }
        });
    }

    clearApqStatus() {
        this.record.apqStatus = [];
    }

    getSiteCodeList() {
        let params: SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplierNumber
        };
        this.apqTrackingReportService.getSupplierName(params).subscribe(data => {
            this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
            this.siteCodeList.sort();
            if (this.siteCodeList && this.siteCodeList.length > 0) {
                if (!isNullOrEmpty(this.record.siteCode) && this.siteCodeList.indexOf(this.record.siteCode) < 0) {
                    this.record.siteCode = "";
                } else if (isNullOrEmpty(this.record.siteCode)) {
                    this.record.siteCode = this.siteCodeList[0];
                }
            } else {
                this.record.siteCode = "";
            }
        });
    }

    getRiskAssessmentLevelList() {
        let params : RiskAssessmentLevelListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        this.apqTrackingReportService.getRiskAssessmentLevelList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.riskAssessmentLevelList && data.riskAssessmentLevelList.length > 0) {
                    this.riskAssessmentLevelList = [ "" ];
                    data.riskAssessmentLevelList.forEach(element => {
                        this.riskAssessmentLevelList.push(element.riskAssessmentLevel);
                    });
                    this.record.riskAssessmentLevel = this.riskAssessmentLevelList[0];
                } else {
                    this.riskAssessmentLevelList = [];
                }
            }
        });
    }

    openPartFind() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
            this.record.partBuyer = rowData[0].partBuyer;
        }
    }

    openProgramFindForm() {
        this.programFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    programFindFormGridClickOK(selectedRow: ProgramFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.programCode = selectedRow[0].programCode;
        }
    }

    openProjectFindForm() {
        this.projectFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    projectFindFormGridClickOK(selectedRow: ProjectFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.project = selectedRow[0].project;
            this.record.apqPriority = selectedRow[0].priorityRating;
            this.record.contract = selectedRow[0].contract;
        }
    }

    openContractFindForm() {
        this.contractFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.project = selectedRow[0].project;
            this.record.apqPriority = selectedRow[0].priorityRating;
            this.record.contract = selectedRow[0].contract;
        }
    }

    openCommodityFindForm() {
        this.commodityFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    commodityFindFormGridClickOK(selectedRow: CommodityFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.commRefNum = selectedRow[0].commRefNum;
        }
    }

    openPoNumberFindForm() {
        this.poNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.poNumber = selectedRow[0].poNumber;
            this.record.poLine = selectedRow[0].poLine;
        }
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.supplierNumber = selectedRow[0].supplierNumber;
            this.record.siteCode = selectedRow[0].siteCode;
            this.getSiteCodeList();
        }
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.customer = selectedRow[0].customer;
        }
    }

    openLoginIdForm() {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO) {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp) {
                this.record.whoModified = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.record.whoModified = selectedRows[0].loginId;
            }
        }
    }

    openModelNumberFindForm() {
        this.modelNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    modelNumberFindFormGridClickOK(row: GModelNumber[]) {
        if (row && row.length > 0) {
            this.record.modelNumber = row[0].modelNumber;
        }
    }

    openPartCriticalityForm() {
        this.partCriticalityFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partCriticalityFindFormGridClickOK(selectedRow: PartCriticalityFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.partCriticalityCode = selectedRow[0].partCriticalityCode;
        }
    }

    openProdGroupFindForm() {
        this.productGroupFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.productGroup = selectedRow[0].productGroup;
        }
    }

    loadPartNumberDetails(partNumber: string): void {
        if (lodash.size(partNumber)) {
            let params: ItemMasterRequestDTO = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
           this.apqTrackingReportService.getItemMaster(params).subscribe(data => {
                this.record.partBuyer = data?.itemMaster?.partBuyer;
            });
        }
    }
}

type QueryValues = {
    apqType?: string[];
    includeInactive?: boolean;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    dateDueFrom?: Date;
    dateDueTo?: Date;
    apqStatus?: string[];
    whoModified?: string;
    poLine?: number;
    groupBy?: string;
    supplierNumber?: string;
    siteCode?: string;
    partNumber?: string;
    partBuyer?: string;
    programCode?: string;
    project?: string;
    apqPriority?: string;
    contract?: string;
    commRefNum?: string;
    poNumber?: string;
    customer?: string;
    modelNumber?: string;
    partCriticalityCode?: string;
    productGroup?: string;
    salesOrder?: string;
    apqDrawNum?: string;
    planner?: string;
    riskAssessmentLevel?: string;
}

type ApqStatus = {
    value: string;
    text: string;
}
