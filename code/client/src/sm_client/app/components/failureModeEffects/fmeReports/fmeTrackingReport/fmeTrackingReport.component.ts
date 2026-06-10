'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {FmeTrackingReportService} from './fmeTrackingReport.service';
import { FmeReportsDomain } from '../fmeReports.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FmeReportsCommonController } from '../fmeReportsCommon.controller';
import { FmeReportsService } from '../fmeReports.service';
import * as lodash from 'lodash';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { FmeTrackingReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTrackingReportRequestDTO.model';
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { ModelNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { PartCriticalityFindFormComponent, PartCriticalityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component';
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { GModelNumber } from 'src/sm_client/app/common/dataservice/domain/gModelNumber.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';

@Component({
	selector: 'fme-tracking-report',
    templateUrl: './fmeTrackingReport.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        TipTrimSpaceDirective,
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
        ReassigneeFindFormComponent
    ]
})
export class FmeTrackingReport extends FmeReportsCommonController implements OnInit, OnDestroy{
    domain: FmeReportsDomain;
    record: QueryValues;
    fmeTypes: string[] = [];
    fmeStatuses: (FmeStatus)[] = [];
    siteCodeList: string[] = [];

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
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();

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

    @ViewChild(ReassigneeFindFormComponent) set reassigneFindFormInit(e: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(e);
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

    constructor(private fmeTrackingReportService: FmeTrackingReportService, angularDataService: AngularDataService, fmeReportsService: FmeReportsService, 
        fmeReportsDomain: FmeReportsDomain, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("fmeTrackingReport", fmeReportsService, angularDataService, navigationService, fmeReportsDomain, tipSharedService, router);

        this.domain = fmeReportsDomain;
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
        this.fmeStatuses = [
            { "value": 'NEW', "text": this.vari[0].FME_NEW_MULTI_SELECT },
            { "value": 'WP', "text": this.vari[0].WP_MULTI_SELECT },
            { "value": 'WA', "text": this.vari[0].WA_MULTI_SELECT },
            { "value": 'WCL', "text": this.vari[0].WCL_MULTI_SELECT },
            { "value": 'CLS', "text": this.vari[0].CLS_MULTI_SELECT }
        ];

        this.resetFields();
        this.fmeTypes = [];
        this.getFmeTypes().then((success) => {
            if(success) {
                this.fmeTypes = lodash.cloneDeep(this.domain.activeFmeTypes);
                this.record.fmeType = lodash.cloneDeep(this.fmeTypes);
                this.includeExcludeInactiveFmeTypes();
            }
        });
    }

    includeExcludeInactiveFmeTypes() {
        if (this.record.includeInactive) {
            this.fmeTypes = lodash.cloneDeep(this.domain.allFmeTypes);
            this.record.fmeType = lodash.cloneDeep(this.fmeTypes);
        } else {
            this.fmeTypes = lodash.cloneDeep(this.domain.activeFmeTypes);
            this.record.fmeType = lodash.cloneDeep(this.fmeTypes);
        }
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        fillUpFromToDatesIfNull(this.record, "dateDueFrom", "dateDueTo");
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

        if (!this.record.fmeType || this.record.fmeType.length < 1) {
            result.success = false;
            result.messages.push(this.vari[0].PLEASE_SELECT_FME_TYPE_BEFORE_CONTINUING);
        }

        if (!this.record.fmeStatus || this.record.fmeStatus.length < 1) {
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
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'fme/getFmeTrackingReport', fields: this.prepareParamsForReport()});
    }

    prepareParamsForReport() {
        let upperCaseFields = [
            "partBuyer", "planner", "partNumber", "modelNumber", "customer", "supplierNumber", "siteCode", "poNumber", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "fmePriority", "fmeDrawNum"
        ];

        let dateFields = [
            "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo"
        ];

        let params: FmeTrackingReportRequestDTO = {
            "fmeStatusList":       this.record.fmeStatus,
            "fmeTypeList":         this.record.fmeType,
            "owner":               this.record.owner ? this.record.owner : null,
            "poLine":              this.record.poLine ? this.record.poLine : null,
            "groupBy":             this.record.groupBy,
            "businessUnit":        this.userData.businessUnit,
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
            "fmeType", "partBuyer", "planner", "partNumber", "modelNumber", "owner", "customer", "supplierNumber", "siteCode", "poNumber", "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "poLine", "fmeDrawNum"
        ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });

        this.record.groupBy = "fmeType";
        this.record.includeInactive = false;
        this.siteCodeList = [];

        this.setFmeStatus();
        this.includeExcludeInactiveFmeTypes();
    }

    setFmeStatus() {
        this.record.fmeStatus = [];
        this.fmeStatuses.forEach((status) => {
            if (status.value != 'CLS') {
                this.record.fmeStatus.push(status.value);
            }
        });
    }

    clearFmeStatus() {
        this.record.fmeStatus = [];
    }

    getSiteCodeList() {
        let params: SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplierNumber
        };
        this.fmeTrackingReportService.getSupplierName(params).subscribe(data => {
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
            this.record.fmePriority = selectedRow[0].priorityRating;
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
            this.record.fmePriority = selectedRow[0].priorityRating;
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

    openPersonApprovalGroupModal() {
        this.reassigneeFindForm.loadComponent().then(component => {
            component.showPersonApprovalFindForm();
        });
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO) {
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
           this.fmeTrackingReportService.getItemMaster(params).subscribe(data => {
                this.record.partBuyer = data?.itemMaster?.partBuyer;
            });
        }
    }
}

type QueryValues = {
    fmeType?: string[];
    includeInactive?: boolean;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    dateDueFrom?: Date;
    dateDueTo?: Date;
    fmeStatus?: string[];
    owner?: string;
    poLine?: number;
    groupBy?: string;
    supplierNumber?: string;
    siteCode?: string;
    partNumber?: string;
    partBuyer?: string;
    programCode?: string;
    project?: string;
    fmePriority?: string;
    contract?: string;
    commRefNum?: string;
    poNumber?: string;
    customer?: string;
    modelNumber?: string;
    partCriticalityCode?: string;
    productGroup?: string;
    salesOrder?: string;
    fmeDrawNum?: string;
    planner?: string;
}

type FmeStatus = {
    value: string; 
    text: string; 
}// Missing CommonModule export
