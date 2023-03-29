import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { showModal, hideModal, makeModalResizableAndDraggable } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';
import { map } from 'rxjs/operators';
import { TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SrCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryRequestDTO.model';
import { MessageDialogBoxAngularService } from '../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { Column } from 'devextreme/ui/data_grid';
import { BaseSupplierHistoryListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierHistoryListResponseDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { BaseSupplierChildHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierChildHistoryRequestDTO.model';
import { BaseSupplierHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierHistoryRequestDTO.model';
import { SupplierHistoryResponseInt } from 'src/sm_client/app/common/dataservice/dto/supplierHistoryResponseInt.model';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';

const SupplierMasterAuditTrailInstances = {};
const DEFAULT_INSTANCE_NAME = "default";
const TAB_NAME = {
    "GENERAL":              "general",
    "ADDRESS":              "address",
    "SURVEY_RESULTS":       "survey",
    "REPORT_SETUP":         "reportSetup",
    "PROCESS_CAPABILITIES": "processCapabilities",
    "CURRENT_RATING":       "currentRating",
    "PART_CERTIFICATION":   "pnCertification",
    "PART_STATUS":          "partStatus",
    "COMMODITY":            "commodity",
    "ASSOCIATED_DOCUMENTS": "associatedDocuments",
    "ASSOCIATED_SUBTIERS":  "associatedSubtiers",
    "STATUS_UPDATE":        "statusUpdate",
};
const DATE_TIME_FORMAT_FOR_GRID = "MM/dd/yyyy hh:mm:ss a";
const SUPPLIER_REVISION_FOR_RELEASED_DM_NOT_ASSOCIATED_TO_SUPPLIER = 'N/A';

type Tab = {
    name?: string;
    labelKey?: string;
    hasMemoAndAttachment?: boolean;
    moduleTypeFoMemo?: string;
    moduleTypeForAttachment?: string;
    columns?: TipGridColumn[]; 
}
@Component({
    selector: 'tip-supplier-master-audit-trail',
    templateUrl: './supplierMasterAuditTrail.html'
})
export class SupplierMasterAuditTrailComponent implements OnInit, AfterViewInit {
    @Input() vari: any;
    @ViewChild('supplierAuditTrailModal') supplierAuditTrailModal: ElementRef;
    @ViewChild('upperListGrid') upperListGrid: GridComponent;
    @ViewChild('lowerListGrid') lowerListGrid: GridComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    angularDataService: AngularDataService;
    messageDialogBoxAngularService: MessageDialogBoxAngularService
    upperListGridContainer: string;
    upperListGenericName: string;
    upperListGridConfig: TipGridConfig<SupplierHistoryResponseInt>;
    upperListGridHelper: GridHelper;
    upperListGridData: SupplierHistoryResponseInt[];
    lowerListGridContainer: string;
    lowerListGenericName: string;
    lowerListGridConfig: TipGridConfig<SupplierHistoryResponseInt>;
    lowerListGridHelper: GridHelper;
    lowerListGridData: SupplierHistoryResponseInt[];
    initializationCompleted: boolean;
    currentSelectedUpperRow: SupplierHistoryResponseInt;
    currentSelectedLowerRow: SupplierHistoryResponseInt;
    attachmentSettings: TipAttachmentSettings;
    memoText: string;
    userData: any;
    tabs: Tab[];
    currentActiveTab: Tab;
    subtierOptions: { id: string; value: string; }[];
    alertUseRateOptions: { id: string; name: string; }[];
    businessUnit: string;
    supplierNumber: string;
    siteCode: string;
    srCategory: string;
    activateSupplierBySiteCode: boolean;
    isSkipLotEnabled: boolean;
    instanceName: string;
    
    constructor(public tipSharedService: TipSharedService) {
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.initializationCompleted = false;
        this.loadDropDowns();
        if (isNullOrEmptyString(this.instanceName)) {
            this.instanceName = DEFAULT_INSTANCE_NAME;
        }
        this.currentActiveTab = {};
        SupplierMasterAuditTrailInstances[this.instanceName] = this;
        this.tabs = this.getTabs();
        this.loadTab(this.tabs[0]);
        this.upperListGridContainer = this.getCorrectElementId("upperListGridContainer");
        this.lowerListGridContainer = this.getCorrectElementId("lowerListGridContainer");
        this.upperListGenericName = this.getCorrectElementId("upperListGenericName");
        this.lowerListGenericName = this.getCorrectElementId("lowerListGenericName");
        this.initializationCompleted = true;
    }

    ngAfterViewInit(): void {
        this.upperListGridHelper = new GridHelper(this.tipSharedService.dataService, this.upperListGridContainer, this.upperListGenericName, this.upperListGrid.getGridInstance());
        this.lowerListGridHelper = new GridHelper(this.tipSharedService.dataService, this.lowerListGridContainer, this.lowerListGenericName, this.lowerListGrid.getGridInstance());
        this.upperListGridConfig = this.getUpperListGridConfig();
        this.lowerListGridConfig = this.getLowerListGridConfig();
        makeModalResizableAndDraggable(this.supplierAuditTrailModal.nativeElement);
    }

    loadDropDowns(): void {
        this.subtierOptions = [
            { "id": 'P', "value": "Primary" },
            { "id": 'S', "value": "Sub-tier" },
            { "id": 'B', "value": "Both" },
        ];
        this.alertUseRateOptions = [ {
            "id":   "O01",
            "name": this.vari[0].OVERALL_1_MONTH
        },
        {
            "id":   "O03",
            "name": this.vari[0].OVERALL_3_MONTH
        },
        {
            "id":   "O06",
            "name": this.vari[0].OVERALL_6_MONTH
        },
        {
            "id":   "O12",
            "name": this.vari[0].OVERALL_12_MONTH
        },
        {
            "id":   "Q01",
            "name": this.vari[0].QUALITY_1_MONTH
        },
        {
            "id":   "Q03",
            "name": this.vari[0].QUALITY_3_MONTH
        },
        {
            "id":   "Q06",
            "name": this.vari[0].QUALITY_6_MONTH
        },
        {
            "id":   "Q12",
            "name": this.vari[0].QUALITY_12_MONTH
        },
        {
            "id":   "D01",
            "name": this.vari[0].DELIVERY_1_MONTH
        },
        {
            "id":   "D03",
            "name": this.vari[0].DELIVERY_3_MONTH
        },
        {
            "id":   "D06",
            "name": this.vari[0].DELIVERY_6_MONTH
        },
        {
            "id":   "D12",
            "name": this.vari[0].DELIVERY_12_MONTH
        }
        ];
    }

    getTabs(): Tab[] {
        return [ {
            "name":                    TAB_NAME.GENERAL,
            "labelKey":                "GENERAL",
            "hasMemoAndAttachment":    true,
            "moduleTypeFoMemo":        "G",
            "moduleTypeForAttachment": "SR",
            "columns":                 this.getColumns(TAB_NAME.GENERAL),
        },
        {
            "name":                 TAB_NAME.ADDRESS,
            "labelKey":             "SM_ADDRESS",
            "hasMemoAndAttachment": false,
            "columns":              this.getColumns(TAB_NAME.ADDRESS),
        },
        {
            "name":                    TAB_NAME.SURVEY_RESULTS,
            "labelKey":                "SM_SURVEY_RESULTS",
            "hasMemoAndAttachment":    true,
            "moduleTypeFoMemo":        "G",
            "moduleTypeForAttachment": "SR",
            "columns":                 this.getColumns(TAB_NAME.SURVEY_RESULTS),
        },
        {
            "name":                 TAB_NAME.REPORT_SETUP,
            "labelKey":             "SM_REPORT_SETUP",
            "hasMemoAndAttachment": false,
            "columns":              this.getColumns(TAB_NAME.REPORT_SETUP),
        },
        {
            "name":                 TAB_NAME.CURRENT_RATING,
            "labelKey":             "CURRENT_RATING",
            "hasMemoAndAttachment": false,
            "columns":              this.getColumns(TAB_NAME.CURRENT_RATING),
        },
        {
            "name":                    TAB_NAME.PROCESS_CAPABILITIES,
            "labelKey":                "PROCESS_CAPABILITY",
            "hasMemoAndAttachment":    true,
            "moduleTypeFoMemo":        "G",
            "moduleTypeForAttachment": "SR",
            "columns":                 this.getColumns(TAB_NAME.PROCESS_CAPABILITIES),
        },
        {
            "name":                    TAB_NAME.PART_CERTIFICATION,
            "labelKey":                "PART_CERTIFICATION",
            "hasMemoAndAttachment":    true,
            "moduleTypeFoMemo":        "G",
            "moduleTypeForAttachment": "G",
            "columns":                 this.getColumns(TAB_NAME.PART_CERTIFICATION),
        },
        {
            "name":                 TAB_NAME.PART_STATUS,
            "labelKey":             "SM_PART_STATUS",
            "hasMemoAndAttachment": false,
            "columns":              this.getColumns(TAB_NAME.PART_STATUS),
        },
        {
            "name":                 TAB_NAME.COMMODITY,
            "labelKey":             "SM_COMMODITY_STATUS",
            "hasMemoAndAttachment": false,
            "columns":              this.getColumns(TAB_NAME.COMMODITY),
        },
        {
            "name":                 TAB_NAME.ASSOCIATED_DOCUMENTS,
            "labelKey":             "SM_ASSOCIATED_DOCUMENTS",
            "hasMemoAndAttachment": false,
            "columns":              this.getColumns(TAB_NAME.ASSOCIATED_DOCUMENTS),
        },
        {
            "name":                 TAB_NAME.ASSOCIATED_SUBTIERS,
            "labelKey":             "SM_ASSOCIATED_SUBTIERS",
            "hasMemoAndAttachment": false,
            "columns":              this.getColumns(TAB_NAME.ASSOCIATED_SUBTIERS),
        },
        {
            "name":                 TAB_NAME.STATUS_UPDATE,
            "labelKey":             "SM_STATUS_UPDATE",
            "hasMemoAndAttachment": false,
            "columns":              this.getColumns(TAB_NAME.STATUS_UPDATE),
        },
        ];
    }

    getUpperListGridConfig(): TipGridConfig<SupplierHistoryResponseInt> {
        let gridConfig: TipGridConfig<SupplierHistoryResponseInt> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.getUpperGridColumns();
        gridConfig.height = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && this.upperListGridData) {
                this.currentSelectedUpperRow = this.upperListGridData[0];
                dataGrid.selectRows([this.currentSelectedUpperRow], false);
            } else if (keys[0] != this.currentSelectedUpperRow) {
                dataGrid.selectRows([this.currentSelectedUpperRow], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.data.supplierRevision != this.currentSelectedUpperRow.supplierRevision) {
                this.currentSelectedUpperRow = e.data;
                this.loadDataForLowerGrid(this.currentActiveTab.name);
            }
        };
        return gridConfig;
    }

    getLowerListGridConfig(): TipGridConfig<SupplierHistoryResponseInt> {
        let gridConfig: TipGridConfig<SupplierHistoryResponseInt> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = [];
        gridConfig.height = 250;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if (this.currentActiveTab.name == TAB_NAME.PART_CERTIFICATION) {
                dataGrid.columnOption("skipLotApproved", "visible", this.isSkipLotEnabled);
                if (!this.isSkipLotEnabled) {
                    dataGrid.columnOption("skipLotApproved", "showInColumnChooser", this.isSkipLotEnabled);
                }
            }
            if (keys.length == 0 && this.lowerListGridData) {
                this.currentSelectedLowerRow = this.lowerListGridData[0];
                dataGrid.selectRows([this.currentSelectedLowerRow], false);
            } else if (keys[0] != this.currentSelectedLowerRow) {
                dataGrid.selectRows([this.currentSelectedLowerRow], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.data.mainRecordIdentity != this.currentSelectedLowerRow.mainRecordIdentity) {
                this.currentSelectedLowerRow = e.data;
                this.loadMemoAndAttachmentForLowerRecord();
            }
        };
        return gridConfig;
    }

    clearMemoAndAttachment(): void {
        this.memoText = "";
        this.attachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          this.currentActiveTab.moduleTypeForAttachment,
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
    }

    loadMemoAndAttachmentForLowerRecord(): void {
        if (this.currentActiveTab && this.currentSelectedLowerRow && this.currentActiveTab.hasMemoAndAttachment) {
            this.loadMemoText();
            this.loadAttachment();
        } else {
            this.clearMemoAndAttachment();
        }
    }

    loadMemoText(): void {
        let memoRequestDto = {
            "moduleType":   this.currentActiveTab.moduleTypeFoMemo,
            "rStatus":      "A",
            "mtsn":         this.currentSelectedLowerRow.mtsnForHistory,
            "businessUnit": this.businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.angularDataService.getMemo(memoRequestDto).pipe(map(response => response.body)).subscribe(data => {
                setTimeout(() => {
                    if (memoRequestDto.mtsn == this.currentSelectedLowerRow.mtsnForHistory) {
                        this.memoText = data.text;
                    }
                }, 0);
            });
        } else {
            this.memoText = '';
        }
    }

    loadAttachment(): void {
        this.attachmentSettings.attachmentGrp = this.currentSelectedLowerRow.attachmentGrpForHistory;
    }

    initialize(supplierNumber: string, siteCode: string, businessUnit: string, activateSupplierBySiteCode: boolean, srCategory: string): void {
        this.supplierNumber = supplierNumber;
        this.businessUnit = businessUnit;
        this.siteCode = siteCode;
        this.srCategory = srCategory;
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
        this.upperListGridData = [];
        this.lowerListGridData = [];
        this.currentSelectedUpperRow = {};
        this.currentSelectedLowerRow = {};
        this.isSkipLotEnabled = false;
        this.openModal();
        this.loadDataForUpperGrid()
            .then(success => success ? this.getPnCertParams() : Promise.resolve(false))
            .then(success => success && this.loadTab(this.tabs[0], true));
    }

    async getPnCertParams(): Promise<boolean> {
        let request: SrCategoryRequestDTO = {
            "loginId":                     this.userData.loginId,
            "supplierCategory":            this.srCategory,
            "supplierNumber":              this.supplierNumber,
            "siteCode":                    this.siteCode,
            "businessUnit":                this.userData.businessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };
        const data = await firstValueFrom(this.angularDataService.getPnCertParams(request).pipe(map(response => response.body)));
        if (data.message) {
            this.messageDialogBoxAngularService.show(getVariMessage(this.vari, data.message), MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            this.isSkipLotEnabled = (data.useInSkipLot == 'T' && data.skipLotUseSupplier == 'T') ? true : false;
            return true;
        }
    }

    async loadDataForUpperGrid(): Promise<boolean> {
        let params: BaseSupplierHistoryRequestDTO = {
            "supplierNumber": this.supplierNumber,
            "businessUnit":   this.businessUnit
        };
        const data = await firstValueFrom(this.angularDataService.getSupplierAuditList(params));
        if (data.message) {
            this.messageDialogBoxAngularService.show(getVariMessage(this.vari, data.message), MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            this.upperListGridData = data.historyRecordList;
            this.currentSelectedUpperRow = this.upperListGridData[0];
            return true;
        }
    }

    async loadDataForLowerGrid(tabName: string): Promise<void> {
        let basicParams: BaseSupplierChildHistoryRequestDTO = {
            "supplierNumber":             this.supplierNumber,
            "siteCode":                   this.siteCode,
            "supplierRevision":           this.currentSelectedUpperRow.supplierRevision,
            "businessUnit":               this.businessUnit,
            "activateSupplierBySiteCode": this.activateSupplierBySiteCode
        };
        let dataPromise = Promise.resolve({
            "historyRecordList": []
        } as BaseSupplierHistoryListResponseDTO);
        switch (tabName) {
            case TAB_NAME.GENERAL:
                dataPromise = this.getGeneralTabData();
                break;
            case TAB_NAME.PROCESS_CAPABILITIES:
                dataPromise = firstValueFrom(this.angularDataService.getSupplierProcessCapabilitiesForHist(basicParams));
                break;
            case TAB_NAME.PART_STATUS:
                dataPromise = firstValueFrom(this.angularDataService.getPartStatusBySupplierRevision(basicParams));
                break;
            case TAB_NAME.ADDRESS:
                dataPromise = firstValueFrom(this.angularDataService.getSupplierAddressBySupplierRevision(basicParams));
                break;
            case TAB_NAME.REPORT_SETUP:
                dataPromise = firstValueFrom(this.angularDataService.getSupplierReportSetupBySupplierRevision(basicParams));
                break;
            case TAB_NAME.STATUS_UPDATE:
                dataPromise = firstValueFrom(this.angularDataService.getSupplierStatusHistBySupplierRevision(basicParams));
                break;
            case TAB_NAME.COMMODITY:
                dataPromise = firstValueFrom(this.angularDataService.getCommodityStatusBySupplierRevision(basicParams));
                break;
            case TAB_NAME.CURRENT_RATING:
                dataPromise = firstValueFrom(this.angularDataService.getSupplierCurrentRatingBySupplierRevision(basicParams));
                break;
            case TAB_NAME.ASSOCIATED_DOCUMENTS:
                dataPromise = firstValueFrom(this.angularDataService.getDocumentsForSupplierRevision(basicParams));
                break;
            case TAB_NAME.SURVEY_RESULTS:
                dataPromise = firstValueFrom(this.angularDataService.getSupplierSurveyResultsBySupplierRevision(basicParams));
                break;
            case TAB_NAME.ASSOCIATED_SUBTIERS:
                dataPromise = firstValueFrom(this.angularDataService.getSubtiersForSupplierRevision(basicParams));
                break;
            case TAB_NAME.PART_CERTIFICATION:
                dataPromise = firstValueFrom(this.angularDataService.getPartCertificationBySupplierRevision(basicParams));
                break;
            default:
                break;
        }
        const data = await dataPromise;
        if (data.message) {
            this.messageDialogBoxAngularService.show(getVariMessage(this.vari, data.message), MESSAGE_DIALOG_BOX.OK);
        } else {
            this.lowerListGridData = data.historyRecordList;
            this.currentSelectedLowerRow = this.lowerListGridData[0];
            this.loadMemoAndAttachmentForLowerRecord();
        }
    }

    getColumns(tabName: string): TipGridColumn[] {
        let columns: TipGridColumn[] = [];
        switch (tabName) {
            case TAB_NAME.GENERAL:
                columns = this.getGeneralTabColumns();
                break;
            case TAB_NAME.ADDRESS:
                columns = this.getAddressTabColumns();
                break;
            case TAB_NAME.SURVEY_RESULTS:
                columns = this.getSurveyTabColumns();
                break;
            case TAB_NAME.REPORT_SETUP:
                columns = this.getReportSetupTabColumns();
                break;
            case TAB_NAME.PROCESS_CAPABILITIES:
                columns = this.getProcessCapabilitiesColumns();
                break;
            case TAB_NAME.CURRENT_RATING:
                columns = this.getCurrentRatingColumns();
                break;
            case TAB_NAME.PART_CERTIFICATION:
                columns = this.getPnCertificationColumns();
                break;
            case TAB_NAME.PART_STATUS:
                columns = this.getPartStatusColumns();
                break;
            case TAB_NAME.COMMODITY:
                columns = this.getCommodityColumns();
                break;
            case TAB_NAME.ASSOCIATED_DOCUMENTS:
                columns = this.getAssociatedDocColumns();
                break;
            case TAB_NAME.ASSOCIATED_SUBTIERS:
                columns = this.getAssociatedSubtiersColumns();
                break;
            case TAB_NAME.STATUS_UPDATE:
                columns = this.getStatusUpdateColumns();
                break;
            default:
                columns = [];
                break;
        }
        const supplierRevisionColumn: TipGridColumn = {
            "alignment": 'center',
            "dataField": 'supplierRevision',
            "caption":   tabName == TAB_NAME.ASSOCIATED_DOCUMENTS ?
                this.vari[0].REVISION_WHERE_THE_DOCUMENT_WAS_ASSOCIATED_TO_SUPPLIER : this.vari[0].REVISION_LAST_UPDATED,
        };
        if (tabName == TAB_NAME.ASSOCIATED_DOCUMENTS) {
            supplierRevisionColumn.calculateDisplayValue = (rowData) => {
                return (rowData && rowData.supplierRevision) ?
                    rowData.supplierRevision :
                    SUPPLIER_REVISION_FOR_RELEASED_DM_NOT_ASSOCIATED_TO_SUPPLIER;
            };
        }
        columns.push(supplierRevisionColumn);
        return columns;
    }

    loadTab(tab: Tab, force?: boolean): void {
        if (this.currentActiveTab.name != tab.name || force) {
            this.currentActiveTab = tab;
            this.clearMemoAndAttachment();
            let dataGrid = this.lowerListGrid.getGridInstance();
            if (dataGrid) {
                dataGrid.beginUpdate();
                dataGrid.option('columns', this.currentActiveTab.columns as Column[]);
                dataGrid.endUpdate();
                setTimeout(() => {
                    dataGrid.refresh();
                }, 100);
            }
            if (this.currentSelectedUpperRow && this.currentSelectedUpperRow.supplierRevision) {
                this.loadDataForLowerGrid(this.currentActiveTab.name)
                    .then(() => dataGrid.selectRows([this.currentSelectedLowerRow], false))
                    .catch(() => console.log("Could not load data for the tab"));
            }
        }
    }

    getCorrectElementId(id: string): string {
        return this.instanceName + "-smat-" + id;
    }

    getGeneralTabData(): Promise<BaseSupplierHistoryListResponseDTO> {
        return Promise.resolve({
            "historyRecordList": this.upperListGridData.filter(r => r.supplierRevision == this.currentSelectedUpperRow.supplierRevision)
        });
    }

    getGeneralTabColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'vnumber',
            "dataType":  'string',
            "caption":   lang.SUPPLIER
        },
        {
            "alignment": 'center',
            "dataField": 'vname',
            "dataType":  'string',
            "caption":   lang.SUPPLIER_NAME
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "dataType":  'string',
            "caption":   lang.SUPPLIER_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'parentVNumber',
            "dataType":  'string',
            "caption":   lang.PARENT_SUPPLIER_ID
        },
        {
            "alignment": 'center',
            "dataField": 'vtype',
            "caption":   lang.SUPPLIER_TYPE,
        },
        {
            "alignment": 'center',
            "dataField": 'srCategory',
            "dataType":  'string',
            "caption":   lang.SR_CATEGORY
        },
        {
            "alignment": 'center',
            "dataField": 'subtierType',
            "dataType":  'string',
            "caption":   lang.SUB_TIER_TYPE,
            "lookup":    {
                "dataSource":  this.subtierOptions,
                "valueExpr":   "id",
                "displayExpr": "value"
            }
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToFracas',
            "dataType":  'string',
            "caption":   lang.APPLIES_TO_FRACAS
        },
        {
            "alignment": 'center',
            "dataField": 'toolMfgOnly',
            "dataType":  'string',
            "caption":   lang.SM_SUPPLIER_LIMITED_TO_TOOL_MFG_ONLY
        },
        {
            "alignment": 'center',
            "dataField": 'poYrToDateAmt',
            "dataType":  'number',
            "caption":   lang.PO_YEAR_TO_DATE
        },
        {
            "alignment": 'center',
            "dataField": 'pymntYrToDateAmt',
            "dataType":  'number',
            "caption":   lang.PAYMENT_YEAR_TO_DATE
        },
        {
            "alignment": 'center',
            "dataField": 'prevsYrPoTotalAmt',
            "dataType":  'number',
            "caption":   lang.PREVIOUS_YEAR_PO_TOTAL
        },
        {
            "alignment": 'center',
            "dataField": 'vstatus',
            "dataType":  'string',
            "caption":   lang.MRP_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'vlastRec',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.LAST_RECEIPT
        },
        {
            "alignment": 'center',
            "dataField": 'dateLastLogin',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.SM_DATE_SUPPLIER_LAST_LOGGED_IN
        },
        ];
    }

    getReportSetupTabColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        const ratingLookup = {
            "dataSource":  this.alertUseRateOptions,
            "valueExpr":   "id",
            "displayExpr": "name"
        };
        return [ {
            "alignment": 'center',
            "caption":   lang.FIRST_NAME,
            "dataField": "vqualFirst",
        },
        {
            "alignment": 'center',
            "caption":   lang.LAST_NAME,
            "dataField": "vqualLast",
        },
        {
            "alignment": 'center',
            "caption":   lang.EMAIL,
            "dataField": "vqualEmail",
        }, {
            "alignment": 'center',
            "caption":   lang.DELIVERY_PERFORMANCE,
            "dataField": "dlvrPrfmTrgt",
        },
        {
            "alignment": 'center',
            "caption":   lang.QUALITY_PERFORMANCE,
            "dataField": "qltyPrfmTrgt",
        }, {
            "alignment": 'center',
            "caption":   lang.PRINT_GROUP,
            "dataField": "letterGroup",
        }, {
            "alignment": 'center',
            "caption":   lang.PRINTER,
            "dataField": "destByPrinter",
        },
        {
            "alignment": 'center',
            "caption":   lang.EMAIL,
            "dataField": "destByEmail",
        }, {
            "alignment": 'center',
            "caption":   lang.OVERWRITE_DEFAULT_RATING_ALERT,
            "dataField": "useAlertRating",
        },
        {
            "alignment": 'center',
            "caption":   lang.EMAIL_LOGIN,
            "dataField": "ratingAlertUser",
        },
        {
            "alignment": 'center',
            "caption":   lang.NOTIFICATION_RATING,
            "dataField": "alertUseRate",
            "lookup":    ratingLookup
        },
        {
            "alignment": 'center',
            "caption":   lang.SEND_RATING_ALERT_NOTIFICATION,
            "dataField": "alertRatingPercnt",
        },
        ];
    }

    getCurrentRatingColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "caption":   lang.BUSINESS_UNIT,
            "dataField": "businessUnit",
        },
        {
            "alignment": 'center',
            "caption":   lang.MONTH,
            "dataField": "ratingMonth",
        },
        {
            "alignment": 'center',
            "caption":   lang.YEAR,
            "dataField": "ratingYear",
        },
        {
            "alignment": 'center',
            "caption":   lang.RI_ACTIVITY,
            "dataField": "riActivity",
        },
        {
            "alignment": 'center',
            "caption":   lang.PO_ACTIVITY,
            "dataField": "poActivity",
        },
        {
            "alignment": 'center',
            "caption":   lang.NC_ACTIVITY,
            "dataField": "ncActivity",
        }, {

            "alignment": 'center',
            "caption":   lang.OVERALL_1_MONTH,
            "dataField": "overall1Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.DELIVERY_1_MONTH,
            "dataField": "delivery1Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.QUALITY_1_MONTH,
            "dataField": "quality1Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.OVERALL_3_MONTH_AVG,
            "dataField": "overall3Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.DELIVERY_3_MONTH_AVG,
            "dataField": "delivery3Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.QUALITY_3_MONTH_AVG,
            "dataField": "quality3Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.OVERALL_6_MONTH_AVG,
            "dataField": "overall6Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.DELIVERY_6_MONTH_AVG,
            "dataField": "delivery6Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.QUALITY_6_MONTH_AVG,
            "dataField": "quality6Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.OVERALL_12_MONTH_AVG,
            "dataField": "overall12Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.DELIVERY_12_MONTH_AVG,
            "dataField": "delivery12Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.QUALITY_12_MONTH_AVG,
            "dataField": "quality12Month",
        },
        {
            "alignment": 'center',
            "caption":   lang.NUMERIC,
            "dataField": "vnumberGoal",
        },
        {
            "alignment": 'center',
            "caption":   lang.PCT_IMPROVEMENT,
            "dataField": "vpercentGoal",
        },
        ];
    }

    getSurveyTabColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "caption":   lang.DATE_LAST_SURVEYED,
            "dataField": "surveyLast",
        },
        {
            "alignment": 'center',
            "caption":   lang.SURVEY_BY,
            "dataField": "surveyBy",
        },
        {
            "alignment": 'center',
            "caption":   lang.SURVEY_APPROVAL_CLASS,
            "dataField": "appClass",
        },
        {
            "alignment": 'center',
            "caption":   lang.DATE_SURVEY_DUE,
            "dataField": "surveyNext",
        },
        {
            "alignment": 'center',
            "caption":   lang.DATE_FOLLOW_UP_DUE,
            "dataField": "sfollowDue",
        },
        {
            "alignment": 'center',
            "caption":   lang.SURVEY_TYPE,
            "dataField": "surveyType",
        },
        {
            "alignment": 'center',
            "caption":   lang.DATE_FOLLOW_UP_COMPLETED,
            "dataField": "sfollowDone",
        },
        {
            "alignment": 'center',
            "caption":   lang.SURVEY_REQUIRED,
            "dataField": "surveyReq",
        },
        {
            "alignment": 'center',
            "caption":   lang.CERTIFIED_SUPPLIER,
            "dataField": "certificationFlag",
        },
        {
            "alignment": 'center',
            "caption":   lang.SEQUENCE_NUMBER,
            "dataField": "amsn",
        },
        {
            "alignment": 'center',
            "caption":   lang.PERCENT_MAX_WEIGHTED_SCORE,
            "dataField": "pcntMaxWeighted",
        },
        {
            "alignment": 'center',
            "caption":   lang.PERCENT_QUANTITY_PASSED,
            "dataField": "pcntPassed",
        },
        ];
    }

    getAddressTabColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": "center",
            "dataField": "siteCode",
            "caption":   lang.SITE_CODE
        },
        {
            "alignment": "center",
            "dataField": "defaultInternalContact1",
            "caption":   lang.INTERNAL_CONTACT
        },
        {
            "alignment": "center",
            "dataField": "defaultInternalContact2",
            "caption":   lang.INTERNAL_CONTACT2
        },
        {
            "alignment": "center",
            "dataField": "hostSiteId",
            "caption":   lang.HOST_SITE_ID
        },
        {
            "alignment": "center",
            "dataField": "phone",
            "caption":   lang.PHONE
        },
        {
            "alignment": "center",
            "dataField": "entidLdDoDaac",
            "caption":   lang.IAC_LD_DO_DAAC
        },
        {
            "alignment": "center",
            "dataField": "add1",
            "caption":   lang.ADDRESS_LINE_1
        },
        {
            "alignment": "center",
            "dataField": "add2",
            "caption":   lang.ADDRESS_LINE_2
        },
        {
            "alignment": "center",
            "dataField": "add3",
            "caption":   lang.ADDRESS_LINE_3
        },
        {
            "alignment": "center",
            "caption":   lang.ADDRESS_LINE_4,
            "dataField": "add4",
        },
        {
            "alignment": "center",
            "caption":   lang.ADDRESS_LINE_5,
            "dataField": "add5",
        },
        {
            "alignment": "center",
            "caption":   lang.ADDRESS_LINE_6,
            "dataField": "add6",
        },
        {
            "alignment": "center",
            "dataField": "fax",
            "caption":   lang.FAX
        },
        {
            "alignment": "center",
            "dataField": "entidUnDuns",
            "caption":   lang.IAC_UN_DUNS
        },
        {
            "alignment": "center",
            "dataField": "contact1",
            "caption":   lang.CONTACT1
        },
        {
            "alignment": "center",
            "dataField": "entidDCageCode",
            "caption":   lang.IAC_D_CAGE_CODE
        },
        {
            "alignment": "center",
            "caption":   lang.CONTACT1_PHONE,
            "dataField": "contact1Phone",
        },
        {
            "alignment": "center",
            "caption":   lang.CITY,
            "dataField": "city",
        },
        {
            "alignment": "center",
            "caption":   lang.CONTACT1_EMAIL,
            "dataField": "contact1Email",
        },
        {
            "alignment": "center",
            "caption":   lang.STATE,
            "dataField": "state",
        },
        {
            "alignment": "center",
            "caption":   lang.CONTACT2,
            "dataField": "contact2",
        },
        {
            "alignment": "center",
            "caption":   lang.COUNTY,
            "dataField": "county",
        },
        {
            "alignment": "center",
            "caption":   lang.CONTACT2_PHONE,
            "dataField": "contact2Phone",
        },
        {
            "alignment": "center",
            "caption":   lang.ZIP,
            "dataField": "zip",
        },
        {
            "alignment": "center",
            "caption":   lang.CONTACT2_EMAIL,
            "dataField": "contact2Email",
        },
        {
            "alignment": "center",
            "caption":   lang.PROVINCE,
            "dataField": "province",
        },
        {
            "alignment": "center",
            "caption":   lang.COUNTRY,
            "dataField": "country",
        },
        {
            "alignment": "center",
            "caption":   lang.WWW,
            "dataField": "www",
        },
        {
            "alignment": "center",
            "caption":   lang.USE_FOR_REPORTS,
            "dataField": "useForReports",
        },
        ];
    }

    getProcessCapabilitiesColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'processCode',
            "caption":   lang.PROCESS_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'processDescription',
            "caption":   lang.PROCESS_DESC
        },
        {
            "alignment": 'center',
            "dataField": 'status',
            "caption":   lang.CAPABILITY,
        },
        {
            "alignment": 'center',
            "dataField": 'statusDescription',
            "caption":   lang.CAPABILITY_DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'processSpec',
            "caption":   lang.PROCESS_SPECIFICATION
        },
        {
            "alignment": 'center',
            "dataField": 'processSRev',
            "caption":   lang.PROCESS_REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'processCategory',
            "caption":   lang.PROCESS_CATEGORY_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'processIntS',
            "caption":   lang.PROCESS_INTERNAL_SPECIFICATION
        },
        {
            "alignment": 'center',
            "dataField": 'processIntSRev',
            "caption":   lang.PROCESS_INTERNAL_SPECIFICATION_REV
        },
        {
            "alignment": 'center',
            "dataField": 'loginId',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'addDate',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'origBusinessUnit',
            "caption":   lang.ORIGINATING_BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang.HOST_ORGANIZATION
        },
        ];
    }

    getPnCertificationColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang.SITE_CODE
        }, {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang.PART_NUMBER,
        },
        {
            "alignment": 'center',
            "dataField": 'partDescription',
            "caption":   lang.PART_NUMBER_DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'mfgPartNumber',
            "caption":   lang.MFG_PART_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'certificationFlag',
            "caption":   lang.CERTIFIED,
        },
        {
            "alignment": 'center',
            "dataField": 'pnCertRevCode',
            "caption":   lang.CERT_REV_CODE,
        }, {
            "alignment": 'center',
            "dataField": 'skipLotApproved',
            "caption":   lang.SKIP_LOT_APPROVED,
        },
        {
            "alignment": 'center',
            "dataField": 'loginId',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'changeDate',
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang.HOST_ORGANIZATION
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        ];
    }

    getPartStatusColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang.SITE_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang.PART_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'commRefNum',
            "caption":   lang.COMMODITY_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "caption":   lang.PART_SUPPLIER_STATUS,
        },
        {
            "alignment": 'center',
            "dataField": 'effectiveFrom',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.PART_STATUS_EFFECTIVE_FROM
        },
        {
            "alignment": 'center',
            "dataField": 'effectiveTo',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.PART_STATUS_EFFECTIVE_TO
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY,
            //// "cellTemplate": (container, options) => {
            ////     if (options.data.whoModified) {
            ////         container.append(`${options.data.whoModified} `);
            ////         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
            ////     }
            //// }
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang.HOST_ORGANIZATION,
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BU
        },
        {
            "alignment": 'center',
            "dataField": 'usesSubTierSuppliers',
            "caption":   lang.USES_SUB_TIER_SUPPLIERS,
        },
        ];
    }

    getCommodityColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'commRefNum',
            "caption":   lang.COMMODITY_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'commDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "caption":   lang.SM_SUPPLIER_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        ];
    }

    getAssociatedDocColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'dmsn',
            "caption":   lang.DM_NUMBER
        },
        {
            "alignment":    'center',
            "dataField":    'filename',
            "caption":      lang.DOCUMENT,
            "cellTemplate": 'filenameViewTemplate'
        },
        {
            "alignment": 'center',
            "dataField": 'docTitle',
            "caption":   lang.TITLE
        },
        {
            "alignment": 'center',
            "dataField": 'docRev',
            "caption":   lang.DOC_REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'dmStatus',
            "caption":   lang.DM_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'dmTypeCode',
            "caption":   lang.DM_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'dmCategory',
            "caption":   lang.CATEGORY
        },
        {
            "alignment": 'center',
            "dataField": 'deptNumber',
            "caption":   lang.DEPARTMENT
        },
        {
            "alignment": 'center',
            "dataField": 'docAuthor',
            "caption":   lang.AUTHOR
        },
        {
            "alignment": 'center',
            "dataField": 'owner',
            "caption":   lang.OWNER
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'docReviewDate',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.DATE_PERIODIC_REVIEW_DUE
        },
        ];
    }

    getAssociatedSubtiersColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'supplierName',
            "caption":   lang.SM_SUPPLIER_NAME
        },
        {
            "alignment": 'center',
            "dataField": 'tier',
            "caption":   lang.TIER
        },
        {
            "alignment": 'center',
            "dataField": 'subTierType',
            "caption":   lang.SM_SUBTIER_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "caption":   lang.SM_SUPPLIER_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'MRPStatus',
            "caption":   lang.SM_MRP_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'parentNumber',
            "caption":   lang.SM_PARENT_SUPPLIER
        },
        {
            "alignment": 'center',
            "dataField": 'srCategory',
            "caption":   lang.SR_CATEGORY
        },
        {
            "alignment": 'center',
            "dataField": 'busCode',
            "caption":   lang.SM_BUSINESS_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'toolMfgOnly',
            "caption":   lang.SM_SUPPLIER_LIMITED_TO_TOOL_MFG_ONLY
        },
        {
            "alignment": 'center',
            "dataField": 'supplierNumber',
            "caption":   lang.SUPPLIER_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'supplierType',
            "caption":   lang.SUPPLIER_TYPE
        },
        ];
    }

    getStatusUpdateColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang.SITE_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "caption":   lang.SM_SUPPLIER_STATUS,
        },
        {
            "alignment": 'center',
            "dataField": 'newStatus',
            "caption":   lang.SM_MRP_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'statusDesc',
            "caption":   lang.MRP_DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'creason',
            "caption":   lang.REASON_STATUS_CHANGED
        },
        {
            "alignment": 'center',
            "dataField": 'loginid',
            "caption":   lang.REVISED_BY,
            //// "cellTemplate": (container, options) => {
            ////     if (options.data.loginid) {
            ////         container.append(`${options.data.loginid} `);
            ////         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
            ////     }
            //// }
        },
        {
            "alignment": 'center',
            "dataField": 'cdatetime',
            "dataType":  'datetime',
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        ];
    }

    getUpperGridColumns(): TipGridColumn[] {
        const lang = this.vari[0];
        return [ {
            "alignment": 'center',
            "dataField": 'supplierRevision',
            "caption":   lang.REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        ];
    }

    openModal(): void {
        showModal('#' + this.getCorrectElementId('supplierAuditTrailModal'));
    }

    showDocumentByRowIndex(rowIndex: number): void {
        let gridInstance = this.lowerListGrid.getGridInstance();
        let rows = gridInstance.getVisibleRows();
        let clickedRowData = rows[rowIndex];
        if (clickedRowData && clickedRowData.data) {
            this.downloadFile(clickedRowData.data);
        }
    }

    downloadFile(data: any): void {
        ////code copied from upperList
        //// let self = this;
        //// let url = this.angularDataService.API_BASE_URL + 'downloadDMDocument';
        //// if (!data) {
        ////     return Promise.resolve();
        //// }
        let downloadFileParams: any = {};
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.filename;
        downloadFileParams.businessUnit = data.businessUnit ? data.businessUnit : this.userData.businessUnit;
        downloadFileParams.useDmDocument = true;
        // downloadFileParams._csrf = this.xsrf;
        this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
        //// let businessUnit = data.businessUnit ? data.businessUnit : this.userData.businessUnit;
        //// this.angularDataService.updateRequests(false);
        //// return this.$http({
        ////     "method":  'POST',
        ////     "url":     url,
        ////     "data":    'dmsn=' + data.dmsn + '&docRev=' + data.docRev + '&fileName=' + data.filename + '&businessUnit=' + businessUnit + '&useDmDocument=' + true + '&_csrf=' + data._csrf,
        ////     "headers": {
        ////         'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        ////         'Accept':       'text/html, */*'
        ////     },
        ////     "responseType": 'arraybuffer'
        //// }).then(function (resp, status) {
        ////     self.angularDataService.updateReponses(false); ////Hide load panel
        ////     let respData = resp.data;
        ////     console.log('success');
        ////     let headers = new Headers();

        ////     var filename = headers['x-filename'];
        ////     var contentType = headers['content-type'];

        ////     var linkElement = document.createElement('a');
        ////     try {
        ////         var blob = new Blob([ respData ], {
        ////             "type": contentType
        ////         });
        ////         var downloadUrl = window.URL.createObjectURL(blob);

        ////         linkElement.setAttribute('href', downloadUrl);
        ////         linkElement.setAttribute("download", data.filename);

        ////         var clickEvent = new MouseEvent("click", {
        ////             "view":       window,
        ////             "bubbles":    true,
        ////             "cancelable": false
        ////         });
        ////         linkElement.dispatchEvent(clickEvent);
        ////     } catch (ex) {
        ////         console.log(ex);
        ////     }
        ////     return true;
        //// },
        //// function (err) {
        ////     self.angularDataService.updateReponses(false);
        ////     console.log('error');
        ////     return false;
        //// });
    }
    
    openSupplierMasterAuditTrail(supplierNumber: string, siteCode: string, businessUnit: string, activateSupplierBySiteCode: boolean, srCategory: string, instanceName: string = DEFAULT_INSTANCE_NAME): void {
        let instance = SupplierMasterAuditTrailInstances[instanceName];
        if (instance == null) {
            instance = SupplierMasterAuditTrailInstances[DEFAULT_INSTANCE_NAME];
        }
        instance.initialize(supplierNumber, siteCode, businessUnit, activateSupplierBySiteCode, srCategory);
    }
}