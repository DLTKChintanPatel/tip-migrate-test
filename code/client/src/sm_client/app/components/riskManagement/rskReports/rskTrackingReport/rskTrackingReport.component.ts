import { Component, OnDestroy, OnInit, viewChild, signal, computed, effect, ChangeDetectionStrategy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { RskTrackingReportService } from "./rskTrackingReport.service";
import { RskReportsDomain } from "../rskReports.domain";
import { RskReportsCommonController } from "../rskReportsCommon.controller";
import { RskReportsService } from "../rskReports.service";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import {dateToFrmtDate} from "src/sm_client/app/utils/dateUtils";
import { RskTrackingReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTrackingReportRequestDTO.model';
import {isNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    PartNumberFindFormComponent,
    PartNumberFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import {
    CommodityFindFormComponent,
    CommodityFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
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
import {ReassigneeFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import {SupplierNameRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import {AssigneeRecordDataDTO} from "src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model";
import {GModelNumber} from "src/sm_client/app/common/dataservice/domain/gModelNumber.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'rsk-tracking-report',
    templateUrl: './rskTrackingReport.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        ProgramFindFormComponent,
        PoNumberFindFormComponent,
        PartNumberFindFormComponent,
        CommodityFindFormComponent,
        SupplierFindFormComponent,
        CustomerFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        ModelNumberFindFormComponent,
        PartCriticalityFindFormComponent,
        ProductGroupFindFormComponent,
        ReassigneeFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskTrackingReport extends RskReportsCommonController implements OnInit, OnDestroy {
    readonly record = signal<QueryValues>({} as any);
    readonly rskTypes = signal<string[]>([]);
    readonly siteCodeList = signal<string[]>([]);

    readonly rskStatuses = computed<RskStatus[]>(() => [
        { "value": 'NEW', "text": this.lang().RSK_NEW_MULTI_SELECT },
        { "value": 'WP', "text": this.lang().WP_MULTI_SELECT },
        { "value": 'WA', "text": this.lang().WA_MULTI_SELECT },
        { "value": 'WCL', "text": this.lang().WCL_MULTI_SELECT },
        { "value": 'CLS', "text": this.lang().CLS_MULTI_SELECT }
    ]);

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

    readonly tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);
    readonly partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    readonly commodityFindFormComponent = viewChild<CommodityFindFormComponent>(CommodityFindFormComponent);
    readonly supplierFindFormComponent = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);
    readonly poNumberFindFormComponent = viewChild<PoNumberFindFormComponent>(PoNumberFindFormComponent);
    readonly customerFindFormComponent = viewChild<CustomerFindFormComponent>(CustomerFindFormComponent);
    readonly modelNumberFindFormComponent = viewChild<ModelNumberFindFormComponent>(ModelNumberFindFormComponent);
    readonly projectFindFormComponent = viewChild<ProjectFindFormComponent>(ProjectFindFormComponent);
    readonly reassigneeFindFormComponent = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);
    readonly partCriticalityFindFormComponent = viewChild<PartCriticalityFindFormComponent>(PartCriticalityFindFormComponent);
    readonly contractFindFormComponent = viewChild<ContractFindFormComponent>(ContractFindFormComponent);
    readonly programFindFormComponent = viewChild<ProgramFindFormComponent>(ProgramFindFormComponent);
    readonly productGroupFindFormComponent = viewChild<ProductGroupFindFormComponent>(ProductGroupFindFormComponent);

    constructor(
        readonly rskTrackingReportService: RskTrackingReportService,
        rskReportsService: RskReportsService,
        readonly domain: RskReportsDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskTrackingReport", rskReportsService, navigationService, domain, tipSharedService, router);

        effect(() => {
            const component = this.partNumberFindFormComponent();
            if (component) this.partNumberFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.commodityFindFormComponent();
            if (component) this.commodityFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.poNumberFindFormComponent();
            if (component) this.poNumberFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.supplierFindFormComponent();
            if (component) this.supplierFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.customerFindFormComponent();
            if (component) this.customerFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.projectFindFormComponent();
            if (component) this.projectFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.contractFindFormComponent();
            if (component) this.contractFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.programFindFormComponent();
            if (component) this.programFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.modelNumberFindFormComponent();
            if (component) this.modelNumberFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.partCriticalityFindFormComponent();
            if (component) this.partCriticalityFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.productGroupFindFormComponent();
            if (component) this.productGroupFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.reassigneeFindFormComponent();
            if (component) this.reassigneeFindForm.componentSetter(component);
        });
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
        this.record.set({});
        this.resetFields();
        this.rskTypes.set([]);
        this.getRskTypes().then((success) => {
            if(success) {
                this.rskTypes.set(structuredClone(this.domain.activeRskTypes()));
                this.record.update(r => ({ ...r, rskType: structuredClone(this.rskTypes()) }));
                this.includeExcludeInactiveRskTypes();
            }
        });

        this.setRskStatus();
    }

    includeExcludeInactiveRskTypes() {
        const record = this.record();
        if (record.includeInactive) {
            this.rskTypes.set(structuredClone(this.domain.allRskTypes()));
            this.record.update(r => ({ ...r, rskType: structuredClone(this.rskTypes()) }));
        } else {
            this.rskTypes.set(structuredClone(this.domain.activeRskTypes()));
            this.record.update(r => ({ ...r, rskType: structuredClone(this.rskTypes()) }));
        }
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            this.downloadReport();
        } else {
            let warningMessage = res.messages.join("\n");
            this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        const record = this.record();
        let result = {
            "success":  true,
            "messages": []
        };

        if (this.validateDates(record.dateCreatedFrom, record.dateCreatedTo) < 0) {
            result.success = false;
            result.messages.push(this.lang().ENTER_VALID_DATE_RANGE_FOR_DATE_CREATED_FIELD);
        }

        if (this.validateDates(record.dateDueFrom, record.dateDueTo) < 0) {
            result.success = false;
            result.messages.push(this.lang().ENTER_VALID_DATE_RANGE_FOR_DATE_DUE_FIELD);
        }

        if (!record.rskType || record.rskType.length < 1) {
            result.success = false;
            result.messages.push(this.lang().PLEASE_SELECT_FME_TYPE_BEFORE_CONTINUING);
        }

        if (!record.rskStatus || record.rskStatus.length < 1) {
            result.success = false;
            result.messages.push(this.lang().PLEASE_SELECT_FME_STATUS_BEFORE_CONTINUING);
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
        const downloadComponent = this.tipDownloadFileComponent();
        if (downloadComponent) {
            downloadComponent.downloadFileFromServer({method: "PUT", name: 'rsk/getRskTrackingReport', fields: this.prepareParamsForReport()});
        }
    }

    prepareParamsForReport() {
        const record = this.record();
        let upperCaseFields = [
            "partBuyer", "planner", "partNumber", "modelNumber", "customer", "supplierNumber", "siteCode", "poNumber", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "rskPriority", "rskDrawNum"
        ];

        let dateFields = [
            "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo"
        ];

        let params: RskTrackingReportRequestDTO = {
            "rskStatusList":       record.rskStatus,
            "rskTypeList":         record.rskType,
            "owner":               record.owner ? record.owner : null,
            "poLine":              record.poLine ? record.poLine : null,
            "groupBy":             record.groupBy,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        upperCaseFields.forEach(fieldName => {
            params[fieldName] = record[fieldName] ? record[fieldName].toUpperCase() : null;
        });

        dateFields.forEach(fieldName => {
            params[fieldName] = record[fieldName] ? dateToFrmtDate(record[fieldName]) : null;
        });

        return params;
    }

    resetFields() {
        let nullableFields = [
            "rskType", "partBuyer", "planner", "partNumber", "modelNumber", "owner", "customer", "supplierNumber", "siteCode", "poNumber", "dateCreatedFrom", "dateCreatedTo", "dateDueFrom", "dateDueTo", "partCriticalityCode", "commRefNum", "productGroup", "programCode", "salesOrder", "project", "contract", "poLine", "rskDrawNum"
        ];

        this.record.update(r => {
            const updated = { ...r };
            nullableFields.forEach(fieldName => {
                updated[fieldName] = null;
            });
            updated.groupBy = "rskType";
            updated.includeInactive = false;
            return updated;
        });

        this.siteCodeList.set([]);

        this.setRskStatus();
        this.includeExcludeInactiveRskTypes();
    }

    setRskStatus() {
        const statuses = this.rskStatuses();
        const openStatuses = statuses.filter(status => status.value !== 'CLS').map(status => status.value);
        this.record.update(r => ({ ...r, rskStatus: openStatuses }));
    }

    clearRskStatus() {
        this.record.update(r => ({ ...r, rskStatus: [] }));
    }

    getSiteCodeList() {
        const record = this.record();
        let params: SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     record.supplierNumber
        };
        this.rskTrackingReportService.getSupplierName(params).subscribe(data => {
            const siteList = data.siteCodeList ? data.siteCodeList : [];
            siteList.sort();
            this.siteCodeList.set(siteList);

            if (siteList && siteList.length > 0) {
                if (!isNullOrEmpty(record.siteCode) && siteList.indexOf(record.siteCode) < 0) {
                    this.record.update(r => ({ ...r, siteCode: "" }));
                } else if (isNullOrEmpty(record.siteCode)) {
                    this.record.update(r => ({ ...r, siteCode: siteList[0] }));
                }
            } else {
                this.record.update(r => ({ ...r, siteCode: "" }));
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
            this.record.update(r => ({
                ...r,
                partNumber: rowData[0].partNumber,
                partBuyer: rowData[0].partBuyer
            }));
        }
    }

    openProgramFindForm() {
        this.programFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    programFindFormGridClickOK(selectedRow: ProgramFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.update(r => ({ ...r, programCode: selectedRow[0].programCode }));
        }
    }

    openProjectFindForm() {
        this.projectFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    projectFindFormGridClickOK(selectedRow: ProjectFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.update(r => ({
                ...r,
                project: selectedRow[0].project,
                rskPriority: selectedRow[0].priorityRating,
                contract: selectedRow[0].contract
            }));
        }
    }

    openContractFindForm() {
        this.contractFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.update(r => ({
                ...r,
                project: selectedRow[0].project,
                rskPriority: selectedRow[0].priorityRating,
                contract: selectedRow[0].contract
            }));
        }
    }

    openCommodityFindForm() {
        this.commodityFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    commodityFindFormGridClickOK(selectedRow: CommodityFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.update(r => ({ ...r, commRefNum: selectedRow[0].commRefNum }));
        }
    }

    openPoNumberFindForm() {
        this.poNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    poNumberFindFormGridClickOK(selectedRow: PoNumberFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.update(r => ({
                ...r,
                poNumber: selectedRow[0].poNumber,
                poLine: selectedRow[0].poLine
            }));
        }
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.update(r => ({
                ...r,
                supplierNumber: selectedRow[0].supplierNumber,
                siteCode: selectedRow[0].siteCode
            }));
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
            this.record.update(r => ({ ...r, customer: selectedRow[0].customer }));
        }
    }

    openPersonApprovalGroupModal() {
        this.reassigneeFindForm.loadComponent().then(component => {
            component.showPersonApprovalFindForm();
        });
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO) {
        if (selectedRows && selectedRows[0]) {
            const owner = selectedRows[0].apprGrp || selectedRows[0].loginId;
            if (owner) {
                this.record.update(r => ({ ...r, owner }));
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
            this.record.update(r => ({ ...r, modelNumber: row[0].modelNumber }));
        }
    }

    openPartCriticalityForm() {
        this.partCriticalityFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partCriticalityFindFormGridClickOK(selectedRow: PartCriticalityFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.update(r => ({ ...r, partCriticalityCode: selectedRow[0].partCriticalityCode }));
        }
    }

    openProdGroupFindForm() {
        this.productGroupFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.update(r => ({ ...r, productGroup: selectedRow[0].productGroup }));
        }
    }

    loadPartNumberDetails(partNumber: string): void {
        if (partNumber && partNumber.length > 0) {
            let params: ItemMasterRequestDTO = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.rskTrackingReportService.getItemMaster(params).subscribe(data => {
                if (data?.itemMaster?.partBuyer) {
                    this.record.update(r => ({ ...r, partBuyer: data.itemMaster.partBuyer }));
                }
            });
        }
    }

    updateRecordField<K extends keyof QueryValues>(field: K, value: QueryValues[K]): void {
        this.record.update(record => ({ ...record, [field]: value }));
    }
}

type QueryValues = {
    rskType?: string[];
    includeInactive?: boolean;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    dateDueFrom?: Date;
    dateDueTo?: Date;
    rskStatus?: string[];
    owner?: string;
    poLine?: number;
    groupBy?: string;
    supplierNumber?: string;
    siteCode?: string;
    partNumber?: string;
    partBuyer?: string;
    programCode?: string;
    project?: string;
    rskPriority?: string;
    contract?: string;
    commRefNum?: string;
    poNumber?: string;
    customer?: string;
    modelNumber?: string;
    partCriticalityCode?: string;
    productGroup?: string;
    salesOrder?: string;
    rskDrawNum?: string;
    planner?: string;
}

type RskStatus = {
    value: string;
    text: string;
}
