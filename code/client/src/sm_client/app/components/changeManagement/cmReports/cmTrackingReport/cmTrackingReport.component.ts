import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CmTrackingReportService } from "./cmTrackingReport.service";
import { CmReportsDomain } from "../cmReports.domain";
import { CmReportsCommonController } from "../cmReportsCommon.controller";
import {CmReportsService} from "../cmReports.service";
import * as lodash from 'lodash';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {TipDownloadFileComponent} from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import {dateToFrmtDate} from "src/sm_client/app/utils/dateUtils";
import { CmTrackingReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTrackingReportRequestDTO.model';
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
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import {LoginIdFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipProcessSubscriptionComponent } from "src/sm_client/app/components/tipProcessComponents/tip-process-subscription/tip-process-subscription.component";

@Component({
    selector: 'cm-tracking-report',
    templateUrl: './cmTrackingReport.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipProcessSubscriptionComponent,
        TipDownloadFileComponent,
        PartNumberFindFormComponent,
        CommodityFindFormComponent,
        PoNumberFindFormComponent,
        SupplierFindFormComponent,
        CustomerFindFormComponent,
        ContractFindFormComponent,
        ProjectFindFormComponent,
        ProgramFindFormComponent,
        ModelNumberFindFormComponent,
        PartCriticalityFindFormComponent,
        ProductGroupFindFormComponent,
        LoginIdFindFormComponent
    ],    
})

export class CmTrackingReport extends CmReportsCommonController implements OnInit, OnDestroy{
    record: QueryValues;
    cmTypes: string[] = [];
    cmStatuses: (CmStatus)[] = [];
    siteCodeList: string[] = [];
    changeClassificationList: string[] = [];
    changeDispositionList: string[] = [];
    changePriorityList: string[] = [];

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

    constructor(private cmTrackingReportService: CmTrackingReportService, cmReportsService: CmReportsService,
                cmReportsDomain: CmReportsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("cmTrackingReport", cmReportsService, navigationService, cmReportsDomain, tipSharedService, router);

        this.domain = cmReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.record = {};
        this.cmTypes = [];
        this.cmStatuses = [
            { "value": 'NEW', "text": this.vari[0].CM_NEW_MULTI_SELECT },
            { "value": 'WP', "text": this.vari[0].WP_MULTI_SELECT },
            { "value": 'WA', "text": this.vari[0].WA_MULTI_SELECT },
            { "value": 'WCL', "text": this.vari[0].WCL_MULTI_SELECT },
            { "value": 'CLS', "text": this.vari[0].CLS_MULTI_SELECT }
        ];

        this.resetFields();
        this.getCmTypes().then((success) => {
            if(success) {
                this.cmTypes = lodash.cloneDeep(this.domain.activeCmTypes);
                this.record.cmType = lodash.cloneDeep(this.cmTypes);
                this.includeExcludeInactiveCmTypes();
            }
        });
        this.getCmChangeInfoForReport();
    }

    includeExcludeInactiveCmTypes() {
        if (this.record.includeInactive) {
            this.cmTypes = lodash.cloneDeep(this.domain.allCmTypes);
            this.record.cmType = lodash.cloneDeep(this.cmTypes);
        } else {
            this.cmTypes = lodash.cloneDeep(this.domain.activeCmTypes);
            this.record.cmType = lodash.cloneDeep(this.cmTypes);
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

        if (!this.record.cmType || this.record.cmType.length < 1) {
            result.success = false;
            result.messages.push(this.vari[0].PLEASE_SELECT_FME_TYPE_BEFORE_CONTINUING);
        }

        if (!this.record.cmStatus || this.record.cmStatus.length < 1) {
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
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'cm/getCmTrackingReport', fields: this.prepareParamsForReport()});
    }

    prepareParamsForReport() {
        let dateFields = [
            "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo"
        ];

        let params: CmTrackingReportRequestDTO = {
            "cmStatusList":       this.record.cmStatus,
            "cmTypeList":         this.record.cmType,
            "owner":               this.record.owner ? this.record.owner : null,
            "poLine":              this.record.poLine ? this.record.poLine : null,
            "groupBy":             this.record.groupBy,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        dateFields.forEach(fieldName => {
            params[fieldName] = this.record[fieldName] ? dateToFrmtDate(this.record[fieldName]) : null;
        });

        return params;
    }

    resetFields() {
        let nullableFields = [
            "cmTypes", "partBuyer", "planner", "partNumber", "modelNumber", "owner", "customer", "supplierNumber",
            "siteCode", "poNumber", "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo",
            "partCriticalityCode", "commRefNum", "productGroup", "programCode", "project",
            "poLine", "cmDrawNum", "changeClassification", "changeDisposition", "changePriority"
        ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });

        this.record.groupBy = "cmType";
        this.record.includeInactive = false;
        this.siteCodeList = [];

        this.setCmStatus();
        this.includeExcludeInactiveCmTypes();
    }

    setCmStatus() {
        this.record.cmStatus = [];
        this.cmStatuses.forEach((status) => {
            if (status.value != 'CLS') {
                this.record.cmStatus.push(status.value);
            }
        });
    }

    clearCmStatus() {
        this.record.cmStatus = [];
    }

    getSiteCodeList() {
        let params: SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplierNumber
        };
        this.cmTrackingReportService.getSupplierName(params).subscribe(data => {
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

    getCmChangeInfoForReport() {
        let params : BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A"
        };
        this.cmTrackingReportService.getCmChangeInfoForReport(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.changeClassificationList = data.changeClassificationList;
                this.changeDispositionList = data.changeDispositionList;
                this.changePriorityList = data.changePriorityList;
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
            this.record.cmPriority = selectedRow[0].priorityRating;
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
            this.record.cmPriority = selectedRow[0].priorityRating;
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
                this.record.owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.record.owner = selectedRows[0].loginId;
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
           this.cmTrackingReportService.getItemMaster(params).subscribe(data => {
                this.record.partBuyer = data?.itemMaster?.partBuyer;
            });
        }
    }
}

type QueryValues = {
    cmType?: string[];
    includeInactive?: boolean;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    dateDueFrom?: Date;
    dateDueTo?: Date;
    cmStatus?: string[];
    owner?: string;
    poLine?: number;
    groupBy?: string;
    supplierNumber?: string;
    siteCode?: string;
    partNumber?: string;
    partBuyer?: string;
    programCode?: string;
    project?: string;
    cmPriority?: string;
    contract?: string;
    commRefNum?: string;
    poNumber?: string;
    customer?: string;
    modelNumber?: string;
    partCriticalityCode?: string;
    productGroup?: string;
    salesOrder?: string;
    cmDrawNum?: string;
    planner?: string;
    changeClassification?: string[];
    changeDisposition?: string[];
    changePriority?: string[];
}

type CmStatus = {
    value: string;
    text: string;
}
