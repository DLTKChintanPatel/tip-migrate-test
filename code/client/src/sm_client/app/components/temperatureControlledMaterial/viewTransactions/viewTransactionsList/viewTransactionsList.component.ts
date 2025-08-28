// LINT_TAG DEA2F6410E0880C8C3A033AF3ADE39AE4B357863C529A0A939ECF3A16CCD455E
//import 'html2pdf';
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { ViewTransactionDTO } from 'src/sm_client/app/common/dataservice/dto/viewTransactionDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ViewTransactionsDomain } from './../viewTransactions.domain';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { ViewTransactionsCommonController } from './../viewTransactionsCommon.controller';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { ViewTransactionsListService } from "./viewTransactionsList.service";
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ViewTransactionsService } from "../viewTransactions.service";
import moment from 'moment';
import { MaterialExpirSupOverride } from 'src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model';
import { MaterialExpirSupOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';
import { ConditionFormatColumn, ConditionFormatEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { RowPreparedEvent } from 'devextreme/ui/data_grid';
import { TipConditionFormatComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
    selector: 'view-transactions-list',
    templateUrl: './viewTransactionsList.html',
    standalone: true,
    imports: [
    QueryBuilderComponent,
    GridComponent,
    TipConditionFormatComponent,
    TipAttachmentBarComponent,
    TipDownloadFileComponent
  ],
     
})

export class ViewTransactionsListComponent extends ViewTransactionsCommonController implements OnInit, OnDestroy, AfterViewInit {
    viewTransactionsListGridHelper: GridHelper;
    materialExpirViewOverrideGridConfig: TipGridConfig<MaterialExpirSupOverride>;
    materialExpirViewOverrideGridContainer: string;
    materialExpirViewOverrideGridGenericName: string;
    materialExpirViewOverrideGridData: MaterialExpirSupOverride[];
    currentSelectedViewOverrideRecord: MaterialExpirSupOverride;
    gridListContainer: string;
    gridListGenericName: string;
    colsrc: any;
    valsrc: any;
    currentDate: Date;
    viewOverrideAttachSettings: TipAttachmentSettings;
    gridListConfig: TipGridConfig<ViewTransactionDTO>; 
    viewTransactionMapSource: TipGridDataSource<ViewTransactionDTO>;
    @ViewChild(GridComponent) viewTransactionsListGrid: GridComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;
    
    constructor(private viewTransactionsListService: ViewTransactionsListService, public domain: ViewTransactionsDomain, 
        public tipSharedService: TipSharedService, public viewTransactionsService: ViewTransactionsService) {
        super("viewTransactionsList", tipSharedService.navigationService, domain, tipSharedService, viewTransactionsService);
        this.angularDataService = tipSharedService.angularDataService;
        this.domain.clear();
        this.gridListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.VIEW_TRANSACTIONS_GRID_LIST_CONTAINER;
        this.gridListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.VIEW_TRANSACTIONS_GRID_LIST_GENERIC_NAME;
        this.domain.queryArg = {
            "queryType":           'TCM_VIEW_TRANS',
            "accessName":          '',
            "useDefault":          true,
            "autoLoad":            false,
        };
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.updateGridRow();
        });
        this.subscribeToEventQueueService(this.domain, "PRINT_LABEL", () => {
            this.printTransactionReport();
        });
        this.subscribeToEventQueueService(this.domain, "VIEW_OVERRIDE", () => {
            this.getMaterialExpirViewOverrideList();
        });
        this.getCurrentDate();

        this.materialExpirViewOverrideGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_CONTAINER;
        this.materialExpirViewOverrideGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_GENERIC_NAME;
        this.materialExpirViewOverrideGridData = [];
        this.currentSelectedViewOverrideRecord = null;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.viewTransactionsListGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.viewTransactionsListGrid.getGridInstance());
        this.viewTransactionMapSource = new TipGridDataSource(
            this.domain.getViewTransactionsListGridData.bind(this.domain),
            this.domain.getViewTransactionsListGridDataResult.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setViewTransactionsListGridDataResult.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.gridListConfig = this.getListGridConfigs();
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig();
        this.initViewOverrideAttachmentBar();
        this.barCodeHandleMethod();
        this.refreshGrid();
        this.getListGridConfigs();
        this.conditionFormatComponent.setupConditionFormat();
    }

    barCodeHandleMethod() {
        let barCodeString = (!isNullOrUndefined(this.valsrc)) ? this.valsrc['criteria-1'] : null;
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Part Number') {
                if (keyValuePair['PN']) {
                    this.valsrc['criteria-1'] = keyValuePair['PN'];
                }
            } else if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Inventory Item Number') {
                if (keyValuePair['INV']) {
                    this.valsrc['criteria-1'] = keyValuePair['INV'];
                }
            }
        }
    }

    getTcmImSetup(e: any): void  {
            let params: ModuleSetupRequestDTO = {
                "businessUnit":  this.userData.businessUnit,
                "moduleType":    'TCM'
            };
            let self = this;
            this.viewTransactionsListService.getModuleSetupData(params).subscribe(result => {
                let data = result;
                if (data) {
                    self.domain.moduleSetup = !!data.tcmPwadmin.conditionalFormattingAllowance;
    
                    if (data.tcmPwadmin) {
                        setTimeout(()=>{
                            e.component.option({
                                "disabled": !self.domain.moduleSetup
                            });
                        }, 0);
                    } else {
                        setTimeout(()=>{
                            e.component.option({
                                "disabled": false
                            });
                        }, 0);
                    }
                }
            });
        }

    getCurrentDate() {
        this.angularDataService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.currentDate = new Date();
            } else {
                this.currentDate = moment(data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    refreshGrid() {
        let dataGrid = this.viewTransactionsListGrid.getGridInstance();
        dataGrid.repaint();
    }

    formatRows(e: RowPreparedEvent<ViewTransactionDTO>) {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_TRANSACTION);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("partNumber").columnValue, (data) => data.partNumber);
        getterMap.set(conditionalFormatMap.get("remainingRoomMinutes").columnValue, (data) => data.remainingRoomMinutes);
        getterMap.set(conditionalFormatMap.get("inventoryStatus").columnValue, (data) => data.inventoryStatus);
        getterMap.set(conditionalFormatMap.get("transactionType").columnValue, (data) => data.statusType);
        getterMap.set(conditionalFormatMap.get("shelfLifeExpirationDate").columnValue, (data) => frmtDateToDate(data.shelfLifeExpirationDate));
        getterMap.set(conditionalFormatMap.get("roomTemperatureExpirationDate").columnValue, (data) => frmtDateToDate(data.roomTemperatureExpirationDate));
        getterMap.set(conditionalFormatMap.get("shelfLifeWipExpirationDate").columnValue, (data) => frmtDateToDate(data.shelfLifeWipExpirationDate));
        getterMap.set(conditionalFormatMap.get("coolerExpirationDate").columnValue, (data) => frmtDateToDate(data.coolerExpirationDate));
        getterMap.set(conditionalFormatMap.get("remainingHandlingLifeMinutes").columnValue, (data) => data.remainingHandlingLifeMinutes);
        getterMap.set(conditionalFormatMap.get("handlingLifeExpirationDate").columnValue, (data) => frmtDateToDate(data.handlingLifeExpirationDate));
        this.conditionFormatComponent.formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_TRANSACTION);
    }

    updateGridRow() {
        let dataGrid = this.viewTransactionsListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false).then(()=>{
            setTimeout(()=> {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
            }, 100);
        });
    }

    getListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.viewTransactionsListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            e.component.beginUpdate();
            superContentReady(e);
            this.viewTransactionMapSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.viewTransactionMapSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.viewTransactionMapSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.viewTransactionsListGridDataResult.indexOf(e.data);
            }
        };

        gridConfig.stateStoring = this.viewTransactionsListGridHelper.initGridStateStoring(this.domain.getGridSetting);
        gridConfig.toolbar = this.viewTransactionsListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.vari[0], this.openConditionalFormattingModal.bind(this), (e) => {
            this.getTcmImSetup(e);
        }));
        gridConfig.onRowPrepared = (e) => {
            this.formatRows(e);
        };

        return gridConfig;
    }

    openConditionalFormattingModal() {
        this.conditionFormatComponent.openConditionFormat();
    }

    queryData(queryParams: QueryParamsType) {
        this.loadViewTransactionQueryList(queryParams.params, queryParams.querySource);
    }

    loadViewTransactionQueryList(params: QueryBuilderQueryType, qsource: QuerySourceType) {
        if (!params) {
            params = {};
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }

        params.businessUnit = this.userData.businessUnit;
        params.rStatus = null;
        // TODO: Fix hlog usage - $log.info('queryData: ', params);
        this.domain.lastQuery = lodash.cloneDeep(params);
        this.viewTransactionsListService.getViewTransactionQueryList(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('getViewTransactionQueryList: ', data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.viewTransactionsListGridData = data.transactionList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {} as ViewTransactionDTO;
                this.domain.viewTransactionsListGridDataResult = lodash.cloneDeep(data.transactionList);
                this.viewTransactionMapSource.refreshMapSource();
            }
        } );
    }

    printTransactionReport() {
        if (this.domain.currentSelectedRecord.statusType == "OUT") {
            this.printSheet();
        } else {
            this.printLabel();
        }
    }

    printSheet() {
        let params = {
            "transactionSn": this.domain.currentSelectedRecord.transactionSn,
            "businessUnit":  this.userData.businessUnit
        };
        return this.tipDownloadFileComponent
                   .downloadFileFromServer({method: 'PUT', name: 'label/printBondingMaterialLabel', fields: params});

    }

    printLabel() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "transactionId": this.domain.currentSelectedRecord.tcmTransactionPk.toString(),
            "rStatus":       null,
        };
        return this.tipDownloadFileComponent
                   .downloadFileFromServer({method: 'PUT', name: 'label/printMaterialLabel', fields: params});
    }

    initViewOverrideAttachmentBar() {
        this.viewOverrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.viewOverrideAttachSettings);
    }

    getMaterialExpirViewOverrideGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.viewTransactionsListService.getMaterialExpirViewOverrideGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 200;

        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let veiwOverrideGridData = e.component.getVisibleRows().map(row => row.data);
            if (veiwOverrideGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.viewOverrideAttachSettings.attachmentGrp = e.selectedRowsData[0].overrideAttachmentGrp;
            this.currentSelectedViewOverrideRecord = e.selectedRowsData[0];
        };

        return gridConfig;
    }

    getMaterialExpirViewOverrideList() {
        this.materialExpirViewOverrideGridData = [];
        this.viewOverrideAttachSettings.attachmentGrp = 0;
        let params: MaterialExpirSupOverrideRequestDTO = {
            "modLinkFrom":      "TCM_INVENTORY",
            "matAllocSnsnList": [ this.domain.currentSelectedRecord.tcmTransactionPk ],
            "businessUnit":     this.userData.businessUnit
        };
        this.viewTransactionsListService.getMaterialExpirViewOverrideList(params).subscribe(res => {
            if (res.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(res.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.materialExpirViewOverrideGridData = res.materialExpirSupOverrideList ? res.materialExpirSupOverrideList : [];
                if (this.materialExpirViewOverrideGridData.length > 0) {
                    this.viewOverrideAttachSettings.attachmentGrp = this.materialExpirViewOverrideGridData[0].overrideAttachmentGrp;
                    this.currentSelectedViewOverrideRecord = this.materialExpirViewOverrideGridData[0];
                }
                showModal('#materialExpirViewOverrideModal');
            }
        });
    }
    
    formatConditionsUpdated($event: ConditionFormatEvent) {
        this.viewTransactionsListGrid.getGridInstance().refresh();
    }
}

export default ViewTransactionsListComponent;
