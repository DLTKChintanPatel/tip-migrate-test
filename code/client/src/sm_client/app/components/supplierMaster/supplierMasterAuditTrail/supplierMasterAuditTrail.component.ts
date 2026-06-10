import * as lodash from 'lodash';
import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild , input, signal} from '@angular/core';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { showModal, makeModalResizableAndDraggable } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';
import { map } from 'rxjs/operators';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SrCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryRequestDTO.model';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import dxDataGrid, { Column, Row } from 'devextreme/ui/data_grid';
import { BaseSupplierHistoryListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierHistoryListResponseDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { BaseSupplierChildHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierChildHistoryRequestDTO.model';
import { BaseSupplierHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierHistoryRequestDTO.model';
import { SupplierHistoryResponseInt } from 'src/sm_client/app/common/dataservice/dto/supplierHistoryResponseInt.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { SmAddressHistory } from 'src/sm_client/app/common/dataservice/dto/smAddressHistory.model';
import { SmCommodityStatusHistory } from 'src/sm_client/app/common/dataservice/dto/smCommodityStatusHistory.model';
import { SmCurrentRatingHistory } from 'src/sm_client/app/common/dataservice/dto/smCurrentRatingHistory.model';
import { SmDocumentHistory } from 'src/sm_client/app/common/dataservice/dto/smDocumentHistory.model';
import { SmPartCertificationHistory } from 'src/sm_client/app/common/dataservice/dto/smPartCertificationHistory.model';
import { SmPartStatusHistory } from 'src/sm_client/app/common/dataservice/dto/smPartStatusHistory.model';
import { SmProcessCapabilityHistory } from 'src/sm_client/app/common/dataservice/dto/smProcessCapabilityHistory.model';
import { SmReportSetupHistory } from 'src/sm_client/app/common/dataservice/dto/smReportSetupHistory.model';
import { SmSupplierStatusHistory } from 'src/sm_client/app/common/dataservice/dto/smSupplierStatusHistory.model';
import { SubtierSupplierHistory } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierHistory.model';
import { SupplierSurveyResultsHistory } from 'src/sm_client/app/common/dataservice/dto/supplierSurveyResultsHistory.model';
import { SupplierHistory } from 'src/sm_client/app/common/dataservice/dto/supplierHistory.model';
import { SrPnCertParamsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srPnCertParamsResponseDTO.model';

export type Tab = {
    name?: string;
    labelKey?: string;
    hasMemoAndAttachment?: boolean;
    moduleTypeFoMemo?: string;
    moduleTypeForAttachment?: string;
    columns?: TipGridColumn[]; 
}

export interface lowerListDTO extends SmAddressHistory, SmCommodityStatusHistory, SmCurrentRatingHistory, SmDocumentHistory, SmPartCertificationHistory, SmPartStatusHistory, SmProcessCapabilityHistory, SmReportSetupHistory, SmSupplierStatusHistory, SubtierSupplierHistory, SupplierSurveyResultsHistory, SupplierHistoryResponseInt {}
export interface upperListDTO extends SupplierHistory, SupplierHistoryResponseInt {}

const TAB_NAME: Record<string, string> = {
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
const DATE_TIME_FORMAT_FOR_GRID: string = "MM/dd/yyyy hh:mm:ss a";
const SUPPLIER_REVISION_FOR_RELEASED_DM_NOT_ASSOCIATED_TO_SUPPLIER: string = 'N/A';

@Component({
    selector: 'tip-supplier-master-audit-trail',
    templateUrl: './supplierMasterAuditTrail.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,        
        FormsModule,
        GridComponent,
        TipDownloadFileComponent
    ]
})
export class SupplierMasterAuditTrailComponent implements OnInit, AfterViewInit {
    lang = input<any>();
    @ViewChild('supplierAuditTrailModal') supplierAuditTrailModal: ElementRef;
    @ViewChild('upperListGrid') upperListGrid: GridComponent;
    @ViewChild('lowerListGrid') lowerListGrid: GridComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService
    upperListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    upperListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    upperListGridConfig: TipGridConfig<upperListDTO>;
    upperListGridHelper: GridHelper;
    upperListGridData: upperListDTO[];
    lowerListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    lowerListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    lowerListGridConfig: TipGridConfig<lowerListDTO>;
    lowerListGridHelper: GridHelper;
    lowerListGridData: lowerListDTO[];
    currentSelectedUpperRow: upperListDTO;
    currentSelectedLowerRow: lowerListDTO;
    attachmentSettings = signal<TipAttachmentSettings>({} as TipAttachmentSettings);
    memoText = signal<string>('');
    userData: any;
    tabs: Tab[];
    currentActiveTab: Tab;
    subtierOptions: { id: string; value: string; }[];
    alertUseRateOptions: BasicDropdownElement[];
    businessUnit: string;
    supplierNumber: string;
    siteCode: string;
    srCategory: string;
    activateSupplierBySiteCode: boolean;
    isSkipLotEnabled: boolean;
    instanceName: string;
    
    constructor(public tipSharedService: TipSharedService) {
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        this.upperListGridData = [];
        this.lowerListGridData = [];
        this.currentSelectedUpperRow = {};
        this.currentSelectedLowerRow = {};
        this.currentActiveTab = {};
        this.upperListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_AUDIT_TRAIL_UPPER_LIST_GRID_CONTAINER;
        this.lowerListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_AUDIT_TRAIL_UPPER_LIST_GENERIC_NAME;
        this.upperListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_AUDIT_TRAIL_LOWER_LIST_GRID_CONTAINER;
        this.lowerListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_AUDIT_TRAIL_LOWER_LIST_GENERIC_NAME;
        this.userData = this.angularDataService.getUser().getUserData();
        this.loadDropDowns();
        this.tabs = this.getTabs();
    }

    ngAfterViewInit(): void {
        makeModalResizableAndDraggable(this.supplierAuditTrailModal.nativeElement);
        this.upperListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.upperListGridContainer, this.upperListGenericName, this.upperListGrid.getGridInstance());
        this.lowerListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.lowerListGridContainer, this.lowerListGenericName, this.lowerListGrid.getGridInstance());
        this.upperListGridConfig = this.getUpperListGridConfig();
        this.lowerListGridConfig = this.getLowerListGridConfig();
        this.loadTab(this.tabs[0]);
    }

    loadDropDowns(): void {
        this.subtierOptions = [
            { "id": 'P', "value": "Primary" },
            { "id": 'S', "value": "Sub-tier" },
            { "id": 'B', "value": "Both" }
    ];
        this.alertUseRateOptions = [ {
            "id":   "O01",
            "name": this.lang().OVERALL_1_MONTH
        },
        {
            "id":   "O03",
            "name": this.lang().OVERALL_3_MONTH
        },
        {
            "id":   "O06",
            "name": this.lang().OVERALL_6_MONTH
        },
        {
            "id":   "O12",
            "name": this.lang().OVERALL_12_MONTH
        },
        {
            "id":   "Q01",
            "name": this.lang().QUALITY_1_MONTH
        },
        {
            "id":   "Q03",
            "name": this.lang().QUALITY_3_MONTH
        },
        {
            "id":   "Q06",
            "name": this.lang().QUALITY_6_MONTH
        },
        {
            "id":   "Q12",
            "name": this.lang().QUALITY_12_MONTH
        },
        {
            "id":   "D01",
            "name": this.lang().DELIVERY_1_MONTH
        },
        {
            "id":   "D03",
            "name": this.lang().DELIVERY_3_MONTH
        },
        {
            "id":   "D06",
            "name": this.lang().DELIVERY_6_MONTH
        },
        {
            "id":   "D12",
            "name": this.lang().DELIVERY_12_MONTH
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
            "moduleTypeForAttachment": "SR",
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
        }
    ];
    }

    getUpperListGridConfig(): TipGridConfig<upperListDTO> {
        let gridConfig: TipGridConfig<upperListDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.getUpperGridColumns();
        gridConfig.height = 200;
        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys: upperListDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0 && this.upperListGridData) {
                this.currentSelectedUpperRow = this.upperListGridData[0];
                e.component.selectRows([this.currentSelectedUpperRow], false);
            } else if (keys[0] != this.currentSelectedUpperRow) {
                e.component.selectRows([this.currentSelectedUpperRow], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.data.supplierRevision != this.currentSelectedUpperRow.supplierRevision) {
                this.currentSelectedUpperRow = e.data;
                this.clearMemoAndAttachment();
                this.loadDataForLowerGrid(this.currentActiveTab.name);
            }
        };
        return gridConfig;
    }

    getLowerListGridConfig(): TipGridConfig<lowerListDTO> {
        let gridConfig: TipGridConfig<lowerListDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = [];
        gridConfig.height = 250;
        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys: lowerListDTO[] = e.component.getSelectedRowKeys();
            if (this.currentActiveTab.name == TAB_NAME.PART_CERTIFICATION) {
                e.component.columnOption("skipLotApproved", "visible", this.isSkipLotEnabled);
                if (!this.isSkipLotEnabled) {
                    e.component.columnOption("skipLotApproved", "showInColumnChooser", this.isSkipLotEnabled);
                }
            }
            if (keys.length == 0 && this.lowerListGridData) {
                this.currentSelectedLowerRow = this.lowerListGridData[0];
                e.component.selectRows([this.currentSelectedLowerRow], false);
            } else if (keys[0] != this.currentSelectedLowerRow) {
                e.component.selectRows([this.currentSelectedLowerRow], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.data.mainRecordIdentity != this.currentSelectedLowerRow.mainRecordIdentity) {
                this.currentSelectedLowerRow = e.data;
                this.loadMemoAndAttachmentForLowerRecord();
            }
        };
        return gridConfig;
    }

    clearMemoAndAttachment(): void {
        this.memoText.set("");
        this.attachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          this.currentActiveTab.moduleTypeForAttachment,
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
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
        let memoRequestDto: MemoRequestDTO = {
            "moduleType":   this.currentActiveTab.moduleTypeFoMemo,
            "rStatus":      "A",
            "mtsn":         this.currentSelectedLowerRow.mtsnForHistory,
            "businessUnit": this.businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.angularDataService.getMemo(memoRequestDto).pipe(map(response => response.body)).subscribe(data => {
                setTimeout(() => {
                    if (memoRequestDto.mtsn == this.currentSelectedLowerRow.mtsnForHistory) {
                        this.memoText.set(data.text);
                    }
                }, 0);
            });
        } else {
            this.memoText.set('');
        }
    }

    loadAttachment(): void {
        this.attachmentSettings.set({
            ...this.attachmentSettings(),
            attachmentGrp: this.currentSelectedLowerRow.attachmentGrpForHistory
        });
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
        const data: SrPnCertParamsResponseDTO = await firstValueFrom(this.angularDataService.getPnCertParams(request).pipe(map(response => response.body)));
        if (data.message) {
            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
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
        const data: BaseSupplierHistoryListResponseDTO = await firstValueFrom(this.angularDataService.getSupplierAuditList(params));
        if (data.message) {
            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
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
        let dataPromise: Promise<BaseSupplierHistoryListResponseDTO> = Promise.resolve({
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
        const data: BaseSupplierHistoryListResponseDTO = await dataPromise;
        if (data.message) {
            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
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
                this.lang().REVISION_WHERE_THE_DOCUMENT_WAS_ASSOCIATED_TO_SUPPLIER : this.lang().REVISION_LAST_UPDATED,
        };
        if (tabName == TAB_NAME.ASSOCIATED_DOCUMENTS) {
            supplierRevisionColumn.calculateDisplayValue = (rowData) => {
                return (rowData && rowData.supplierRevision) ? rowData.supplierRevision : SUPPLIER_REVISION_FOR_RELEASED_DM_NOT_ASSOCIATED_TO_SUPPLIER;
            };
        }
        columns.push(supplierRevisionColumn);
        return columns;
    }

    loadTab(tab: Tab, force?: boolean): void {
        if (this.currentActiveTab.name != tab.name || force) {
            this.currentActiveTab = tab;
            this.clearMemoAndAttachment();
            let dataGrid : dxDataGrid= this.lowerListGrid.getGridInstance();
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

    getGeneralTabData(): Promise<BaseSupplierHistoryListResponseDTO> {
        return Promise.resolve({
            "historyRecordList": this.upperListGridData.filter(r => r.supplierRevision == this.currentSelectedUpperRow.supplierRevision)
        });
    }

    getGeneralTabColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'vnumber',
            "dataType":  'string',
            "caption":   lang['SUPPLIER']
        },
        {
            "alignment": 'center',
            "dataField": 'vname',
            "dataType":  'string',
            "caption":   lang['SUPPLIER_NAME']
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "dataType":  'string',
            "caption":   lang['SUPPLIER_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'parentVNumber',
            "dataType":  'string',
            "caption":   lang['PARENT_SUPPLIER_ID']
        },
        {
            "alignment": 'center',
            "dataField": 'vtype',
            "caption":   lang['SUPPLIER_TYPE'],
        },
        {
            "alignment": 'center',
            "dataField": 'srCategory',
            "dataType":  'string',
            "caption":   lang['SR_CATEGORY']
        },
        {
            "alignment": 'center',
            "dataField": 'subtierType',
            "dataType":  'string',
            "caption":   lang['SUB_TIER_TYPE'],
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
            "caption":   lang['APPLIES_TO_FRACAS']
        },
        {
            "alignment": 'center',
            "dataField": 'toolMfgOnly',
            "dataType":  'string',
            "caption":   lang['ASSET_MANUFACTURER']
        },
        {
            "alignment": 'center',
            "dataField": 'poYrToDateAmt',
            "dataType":  'number',
            "caption":   lang['PO_YEAR_TO_DATE']
        },
        {
            "alignment": 'center',
            "dataField": 'pymntYrToDateAmt',
            "dataType":  'number',
            "caption":   lang['PAYMENT_YEAR_TO_DATE']
        },
        {
            "alignment": 'center',
            "dataField": 'prevsYrPoTotalAmt',
            "dataType":  'number',
            "caption":   lang['PREVIOUS_YEAR_PO_TOTAL']
        },
        {
            "alignment": 'center',
            "dataField": 'vstatus',
            "dataType":  'string',
            "caption":   lang['MRP_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'vlastRec',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['LAST_RECEIPT']
        },
        {
            "alignment": 'center',
            "dataField": 'dateLastLogin',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['SM_DATE_SUPPLIER_LAST_LOGGED_IN']
        }
    ];
    }

    getReportSetupTabColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "caption":   lang['FIRST_NAME'],
            "dataField": "vqualFirst",
        },
        {
            "alignment": 'center',
            "caption":   lang['LAST_NAME'],
            "dataField": "vqualLast",
        },
        {
            "alignment": 'center',
            "caption":   lang['EMAIL'],
            "dataField": "vqualEmail",
        }, {
            "alignment": 'center',
            "caption":   lang['DELIVERY_PERFORMANCE'],
            "dataField": "dlvrPrfmTrgt",
        },
        {
            "alignment": 'center',
            "caption":   lang['QUALITY_PERFORMANCE'],
            "dataField": "qltyPrfmTrgt",
        }, {
            "alignment": 'center',
            "caption":   lang['PRINT_GROUP'],
            "dataField": "letterGroup",
        }, {
            "alignment": 'center',
            "caption":   lang['PRINTER'],
            "dataField": "destByPrinter",
        },
        {
            "alignment": 'center',
            "caption":   lang['EMAIL'],
            "dataField": "destByEmail",
        }, {
            "alignment": 'center',
            "caption":   lang['OVERWRITE_DEFAULT_RATING_ALERT'],
            "dataField": "useAlertRating",
        },
        {
            "alignment": 'center',
            "caption":   lang['EMAIL_LOGIN'],
            "dataField": "ratingAlertUser",
        },
        {
            "alignment": 'center',
            "caption":   lang['NOTIFICATION_RATING'],
            "dataField": "alertUseRate",
            "lookup":    {
                "dataSource":  this.alertUseRateOptions,
                "valueExpr":   "id",
                "displayExpr": "name"
            },
        },
        {
            "alignment": 'center',
            "caption":   lang['SEND_RATING_ALERT_NOTIFICATION'],
            "dataField": "alertRatingPercnt",
        }
    ];
    }

    getCurrentRatingColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "caption":   lang['BUSINESS_UNIT'],
            "dataField": "businessUnit",
        },
        {
            "alignment": 'center',
            "caption":   lang['MONTH'],
            "dataField": "ratingMonth",
        },
        {
            "alignment": 'center',
            "caption":   lang['YEAR'],
            "dataField": "ratingYear",
        },
        {
            "alignment": 'center',
            "caption":   lang['DELIVERY_ACTIVITY'],
            "dataField": "riActivity",
        },
        {
            "alignment": 'center',
            "caption":   lang['QUALITY_ACTIVITY'],
            "dataField": "riQualityActivity",
        },
        {
            "alignment": 'center',
            "caption":   lang['PO_ACTIVITY'],
            "dataField": "poActivity",
        },
        {
            "alignment": 'center',
            "caption":   lang['NC_ACTIVITY'],
            "dataField": "ncActivity",
        }, {

            "alignment": 'center',
            "caption":   lang['OVERALL_1_MONTH'],
            "dataField": "overall1Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['DELIVERY_1_MONTH'],
            "dataField": "delivery1Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['QUALITY_1_MONTH'],
            "dataField": "quality1Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['OVERALL_3_MONTH_AVG'],
            "dataField": "overall3Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['DELIVERY_3_MONTH_AVG'],
            "dataField": "delivery3Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['QUALITY_3_MONTH_AVG'],
            "dataField": "quality3Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['OVERALL_6_MONTH_AVG'],
            "dataField": "overall6Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['DELIVERY_6_MONTH_AVG'],
            "dataField": "delivery6Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['QUALITY_6_MONTH_AVG'],
            "dataField": "quality6Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['OVERALL_12_MONTH_AVG'],
            "dataField": "overall12Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['DELIVERY_12_MONTH_AVG'],
            "dataField": "delivery12Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['QUALITY_12_MONTH_AVG'],
            "dataField": "quality12Month",
        },
        {
            "alignment": 'center',
            "caption":   lang['NUMERIC'],
            "dataField": "vnumberGoal",
        },
        {
            "alignment": 'center',
            "caption":   lang['PCT_IMPROVEMENT'],
            "dataField": "vpercentGoal",
        }
    ];
    }

    getSurveyTabColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "caption":   lang['DATE_LAST_SURVEYED'],
            "dataField": "surveyLast",
        },
        {
            "alignment": 'center',
            "caption":   lang['SURVEY_BY'],
            "dataField": "surveyBy",
        },
        {
            "alignment": 'center',
            "caption":   lang['SURVEY_APPROVAL_CLASS'],
            "dataField": "appClass",
        },
        {
            "alignment": 'center',
            "caption":   lang['DATE_SURVEY_DUE'],
            "dataField": "surveyNext",
        },
        {
            "alignment": 'center',
            "caption":   lang['DATE_FOLLOW_UP_DUE'],
            "dataField": "sfollowDue",
        },
        {
            "alignment": 'center',
            "caption":   lang['SURVEY_TYPE'],
            "dataField": "surveyType",
        },
        {
            "alignment": 'center',
            "caption":   lang['DATE_FOLLOW_UP_COMPLETED'],
            "dataField": "sfollowDone",
        },
        {
            "alignment": 'center',
            "caption":   lang['SURVEY_REQUIRED'],
            "dataField": "surveyReq",
        },
        {
            "alignment": 'center',
            "caption":   lang['CERTIFIED_SUPPLIER'],
            "dataField": "certificationFlag",
        },
        {
            "alignment": 'center',
            "caption":   lang['SEQUENCE_NUMBER'],
            "dataField": "amsn",
        },
        {
            "alignment": 'center',
            "caption":   lang['PERCENT_MAX_WEIGHTED_SCORE'],
            "dataField": "pcntMaxWeighted",
        },
        {
            "alignment": 'center',
            "caption":   lang['PERCENT_QUANTITY_PASSED'],
            "dataField": "pcntPassed",
        }
    ];
    }

    getAddressTabColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": "center",
            "dataField": "siteCode",
            "caption":   lang['SITE_CODE']
        },
        {
            "alignment": "center",
            "dataField": "defaultInternalContact1",
            "caption":   lang['INTERNAL_CONTACT']
        },
        {
            "alignment": "center",
            "dataField": "defaultInternalContact2",
            "caption":   lang['INTERNAL_CONTACT2']
        },
        {
            "alignment": "center",
            "dataField": "hostSiteId",
            "caption":   lang['HOST_SITE_ID']
        },
        {
            "alignment": "center",
            "dataField": "phone",
            "caption":   lang['PHONE']
        },
        {
            "alignment": "center",
            "dataField": "entidLdDoDaac",
            "caption":   lang['IAC_LD_DO_DAAC']
        },
        {
            "alignment": "center",
            "dataField": "add1",
            "caption":   lang['ADDRESS_LINE_1']
        },
        {
            "alignment": "center",
            "dataField": "add2",
            "caption":   lang['ADDRESS_LINE_2']
        },
        {
            "alignment": "center",
            "dataField": "add3",
            "caption":   lang['ADDRESS_LINE_3']
        },
        {
            "alignment": "center",
            "caption":   lang['ADDRESS_LINE_4'],
            "dataField": "add4",
        },
        {
            "alignment": "center",
            "caption":   lang['ADDRESS_LINE_5'],
            "dataField": "add5",
        },
        {
            "alignment": "center",
            "caption":   lang['ADDRESS_LINE_6'],
            "dataField": "add6",
        },
        {
            "alignment": "center",
            "dataField": "fax",
            "caption":   lang['FAX']
        },
        {
            "alignment": "center",
            "dataField": "entidUnDuns",
            "caption":   lang['IAC_UN_DUNS']
        },
        {
            "alignment": "center",
            "dataField": "contact1",
            "caption":   lang['CONTACT1']
        },
        {
            "alignment": "center",
            "dataField": "entidDCageCode",
            "caption":   lang['IAC_D_CAGE_CODE']
        },
        {
            "alignment": "center",
            "caption":   lang['CONTACT1_PHONE'],
            "dataField": "contact1Phone",
        },
        {
            "alignment": "center",
            "caption":   lang['CITY'],
            "dataField": "city",
        },
        {
            "alignment": "center",
            "caption":   lang['CONTACT1_EMAIL'],
            "dataField": "contact1Email",
        },
        {
            "alignment": "center",
            "caption":   lang['STATE'],
            "dataField": "state",
        },
        {
            "alignment": "center",
            "caption":   lang['CONTACT2'],
            "dataField": "contact2",
        },
        {
            "alignment": "center",
            "caption":   lang['COUNTY'],
            "dataField": "county",
        },
        {
            "alignment": "center",
            "caption":   lang['CONTACT2_PHONE'],
            "dataField": "contact2Phone",
        },
        {
            "alignment": "center",
            "caption":   lang['ZIP'],
            "dataField": "zip",
        },
        {
            "alignment": "center",
            "caption":   lang['CONTACT2_EMAIL'],
            "dataField": "contact2Email",
        },
        {
            "alignment": "center",
            "caption":   lang['PROVINCE'],
            "dataField": "province",
        },
        {
            "alignment": "center",
            "caption":   lang['COUNTRY'],
            "dataField": "country",
        },
        {
            "alignment": "center",
            "caption":   lang['WWW'],
            "dataField": "www",
        },
        {
            "alignment": "center",
            "caption":   lang['USE_FOR_REPORTS'],
            "dataField": "useForReports",
        }
    ];
    }

    getProcessCapabilitiesColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'processCode',
            "caption":   lang['PROCESS_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'processDescription',
            "caption":   lang['PROCESS_DESC']
        },
        {
            "alignment": 'center',
            "dataField": 'status',
            "caption":   lang['CAPABILITY'],
        },
        {
            "alignment": 'center',
            "dataField": 'statusDescription',
            "caption":   lang['CAPABILITY_DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'processSpec',
            "caption":   lang['PROCESS_SPECIFICATION']
        },
        {
            "alignment": 'center',
            "dataField": 'processSRev',
            "caption":   lang['PROCESS_REVISION']
        },
        {
            "alignment": 'center',
            "dataField": 'processCategory',
            "caption":   lang['PROCESS_CATEGORY_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'processIntS',
            "caption":   lang['PROCESS_INTERNAL_SPECIFICATION']
        },
        {
            "alignment": 'center',
            "dataField": 'processIntSRev',
            "caption":   lang['PROCESS_INTERNAL_SPECIFICATION_REV']
        },
        {
            "alignment": 'center',
            "dataField": 'loginId',
            "caption":   lang['REVISED_BY']
        },
        {
            "alignment": 'center',
            "dataField": 'addDate',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['DATE_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'origBusinessUnit',
            "caption":   lang['ORIGINATING_BUSINESS_UNIT']
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang['HOST_ORGANIZATION']
        }
    ];
    }

    getPnCertificationColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang['SITE_CODE']
        }, {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang['PART_NUMBER'],
        },
        {
            "alignment": 'center',
            "dataField": 'partDescription',
            "caption":   lang['PART_NUMBER_DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'mfgPartNumber',
            "caption":   lang['MFG_PART_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'certificationFlag',
            "caption":   lang['CERTIFIED'],
        },
        {
            "alignment": 'center',
            "dataField": 'pnCertRevCode',
            "caption":   lang['CERT_REV_CODE'],
        }, {
            "alignment": 'center',
            "dataField": 'skipLotApproved',
            "caption":   lang['SKIP_LOT_APPROVED'],
        },
        {
            "alignment": 'center',
            "dataField": 'loginId',
            "caption":   lang['REVISED_BY']
        },
        {
            "alignment": 'center',
            "dataField": 'changeDate',
            "caption":   lang['DATE_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang['HOST_ORGANIZATION']
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        }
    ];
    }

    getPartStatusColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang['SITE_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang['PART_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'commRefNum',
            "caption":   lang['COMMODITY_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "caption":   lang['PART_SUPPLIER_STATUS'],
        },
        {
            "alignment": 'center',
            "dataField": 'effectiveFrom',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['PART_STATUS_EFFECTIVE_FROM']
        },
        {
            "alignment": 'center',
            "dataField": 'effectiveTo',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['PART_STATUS_EFFECTIVE_TO']
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY'],
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['DATE_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang['HOST_ORGANIZATION'],
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BU']
        },
        {
            "alignment": 'center',
            "dataField": 'usesSubTierSuppliers',
            "caption":   lang['USES_SUB_TIER_SUPPLIERS'],
        }
    ];
    }

    getCommodityColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'commRefNum',
            "caption":   lang['COMMODITY_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'commDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "caption":   lang['SM_SUPPLIER_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY']
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['DATE_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        }
    ];
    }

    getAssociatedDocColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'dmsn',
            "caption":   lang['DM_NUMBER']
        },
        {
            "alignment":    'center',
            "dataField":    'filename',
            "caption":      lang['DOCUMENT'],
            "cellTemplate": 'filenameViewTemplate'
        },
        {
            "alignment": 'center',
            "dataField": 'docTitle',
            "caption":   lang['TITLE']
        },
        {
            "alignment": 'center',
            "dataField": 'docRev',
            "caption":   lang['DOC_REVISION']
        },
        {
            "alignment": 'center',
            "dataField": 'dmStatus',
            "caption":   lang['DM_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'dmTypeCode',
            "caption":   lang['DM_TYPE']
        },
        {
            "alignment": 'center',
            "dataField": 'dmCategory',
            "caption":   lang['CATEGORY']
        },
        {
            "alignment": 'center',
            "dataField": 'deptNumber',
            "caption":   lang['DEPARTMENT']
        },
        {
            "alignment": 'center',
            "dataField": 'docAuthor',
            "caption":   lang['AUTHOR']
        },
        {
            "alignment": 'center',
            "dataField": 'owner',
            "caption":   lang['OWNER']
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['DATE_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'docReviewDate',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['DATE_PERIODIC_REVIEW_DUE']
        }
    ];
    }

    getAssociatedSubtiersColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'supplierName',
            "caption":   lang['SM_SUPPLIER_NAME']
        },
        {
            "alignment": 'center',
            "dataField": 'tier',
            "caption":   lang['TIER']
        },
        {
            "alignment": 'center',
            "dataField": 'subTierType',
            "caption":   lang['SM_SUBTIER_TYPE']
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "caption":   lang['SM_SUPPLIER_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'MRPStatus',
            "caption":   lang['SM_MRP_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'parentNumber',
            "caption":   lang['SM_PARENT_SUPPLIER']
        },
        {
            "alignment": 'center',
            "dataField": 'srCategory',
            "caption":   lang['SR_CATEGORY']
        },
        {
            "alignment": 'center',
            "dataField": 'busCode',
            "caption":   lang['SM_BUSINESS_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
            "alignment": 'center',
            "dataField": 'toolMfgOnly',
            "caption":   lang['ASSET_MANUFACTURER']
        },
        {
            "alignment": 'center',
            "dataField": 'supplierNumber',
            "caption":   lang['SUPPLIER_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'supplierType',
            "caption":   lang['SUPPLIER_TYPE']
        }
    ];
    }

    getStatusUpdateColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang['SITE_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'supplierStatus',
            "caption":   lang['SM_SUPPLIER_STATUS'],
        },
        {
            "alignment": 'center',
            "dataField": 'newStatus',
            "caption":   lang['SM_MRP_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'statusDesc',
            "caption":   lang['MRP_DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'creason',
            "caption":   lang['REASON_STATUS_CHANGED']
        },
        {
            "alignment": 'center',
            "dataField": 'loginid',
            "caption":   lang['REVISED_BY'],
        },
        {
            "alignment": 'center',
            "dataField": 'cdatetime',
            "dataType":  'datetime',
            "caption":   lang['DATE_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        }
    ];
    }

    getUpperGridColumns(): TipGridColumn[] {
        const lang: Map<string, string> = this.lang();
        return [ {
            "alignment": 'center',
            "dataField": 'supplierRevision',
            "caption":   lang['REVISION']
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "format":    DATE_TIME_FORMAT_FOR_GRID,
            "caption":   lang['DATE_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY']
        }
    ];
    }

    showDocumentByRowIndex(rowIndex: number): void {
        let gridInstance: dxDataGrid = this.lowerListGrid.getGridInstance();
        let rows: Row<lowerListDTO, lowerListDTO>[] = gridInstance.getVisibleRows();
        let clickedRowData: Row<lowerListDTO, lowerListDTO> = rows[rowIndex];
        if (clickedRowData && clickedRowData.data) {
            this.downloadFile(clickedRowData.data);
        }
    }

    downloadFile(data: any): void {
        let downloadFileParams: any = {};
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.filename;
        downloadFileParams.businessUnit = data.businessUnit ? data.businessUnit : this.userData.businessUnit;
        downloadFileParams.useDmDocument = true;
        downloadFileParams.checkForCustomerRelation = true;
        // downloadFileParams._csrf = this.xsrf;
        this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
    }

    getVariMessage(message: string): string {
        return getVariMessage(this.lang(), message);
    }

    openSupplierMasterAuditTrail(supplierNumber: string, siteCode: string, businessUnit: string, activateSupplierBySiteCode: boolean, srCategory: string): void {
        this.supplierNumber = supplierNumber;
        this.businessUnit = businessUnit;
        this.siteCode = siteCode;
        this.srCategory = srCategory;
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
        showModal(this.supplierAuditTrailModal.nativeElement);
        this.loadDataForUpperGrid()
            .then(success => success ? this.getPnCertParams() : Promise.resolve(false))
            .then(success => success && this.loadTab(this.tabs[0], true));
    }
}// Missing CommonModule export
