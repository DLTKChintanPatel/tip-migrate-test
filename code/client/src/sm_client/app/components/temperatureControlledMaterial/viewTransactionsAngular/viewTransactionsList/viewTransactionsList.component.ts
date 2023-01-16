// LINT_TAG DEA2F6410E0880C8C3A033AF3ADE39AE4B357863C529A0A939ECF3A16CCD455E
//import 'html2pdf';
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { ViewTransactionDTO } from './../../../../common/dataservice/dto/viewTransactionDTO.model';
import { GridComponent } from './../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from './../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from './../../../tipBasicComponents/grid/grid.types';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ViewTransactionsDomain } from './../viewTransactions.domain';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { ViewTransactionsCommonController } from './../viewTransactionsCommon.controller';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from "../../../tipBasicComponents/query-builder/query-builder.types";
import { ViewTransactionsListService } from "./viewTransactionsList.service";
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipAttachmentSettings } from './../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ViewTransactionsService } from "../viewTransactions.service";
import GridController from './../../../grid/grid.controller';
import moment from 'moment';
import { MaterialExpirSupOverride } from 'src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model';
import { MaterialExpirSupOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';

@Component({
    selector: 'view-transactions-list',
    templateUrl: './viewTransactionsList.html' 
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
    @ViewChild(GridComponent) viewTransactionsListGrid: GridComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    constructor(private viewTransactionsListService: ViewTransactionsListService, public domain: ViewTransactionsDomain, 
        public tipSharedService: TipSharedService, public viewTransactionsService: ViewTransactionsService) {
        super("viewTransactionsList", tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService, viewTransactionsService);

        this.domain.clear();
        this.gridListContainer = this.enums.VIEW_TRANSACTIONS_GRID_LIST_CONTAINER;
        this.gridListGenericName = this.enums.VIEW_TRANSACTIONS_GRID_LIST_GENERIC_NAME;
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

        // COMMENTED OUT THE CONDITION-FORMAT CODES
        // this.subscribeToEventQueueService(this.domain, "CONDITIONFORMAT_READY", () => {
        //     setupConditionFormat(this, this.enums.CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_TRANSACTION);
        // });

        this.subscribeToEventQueueService(this.domain, "VIEW_OVERRIDE", () => {
            this.getMaterialExpirViewOverrideList();
        });
        this.getCurrentDate();

        this.materialExpirViewOverrideGridContainer = this.enums.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_CONTAINER;
        this.materialExpirViewOverrideGridGenericName = this.enums.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_GENERIC_NAME;
        this.materialExpirViewOverrideGridData = [];
        this.currentSelectedViewOverrideRecord = null;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.viewTransactionsListGridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.viewTransactionsListGrid.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig();
        this.initViewOverrideAttachmentBar();
        this.barCodeHandleMethod();
        this.refreshGrid();
        this.getListGridConfigs();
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

    getCurrentDate() {
        this.dataService.getCurrentDBTime().then(data => {
            if (data.message) {
                this.currentDate = new Date();
            } else {
                this.currentDate = moment(data.data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    refreshGrid() {
        let dataGrid = this.viewTransactionsListGrid.getGridInstance();
        dataGrid.repaint();
    }

    // COMMENTED OUT THE CONDITION-FORMAT CODES
    // formatRows(e) {
    //     let conditionalFormatMap = this.enums.CONDITIONAL_FORMAT.TCM_VIEW_TRANSACTION;
    //     let getterMap = {};
    //     getterMap[conditionalFormatMap.partNumber.columnValue] = (data) => data.partNumber;
    //     getterMap[conditionalFormatMap.shelfLifeExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.shelfLifeExpirationDate);
    //     getterMap[conditionalFormatMap.roomTemperatureExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.roomTemperatureExpirationDate);
    //     getterMap[conditionalFormatMap.shelfLifeWipExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.shelfLifeWipExpirationDate);
    //     getterMap[conditionalFormatMap.coolerExpirationDate.columnValue] = (data) => this.frmtDateToDate(data.coolerExpirationDate);
    //     getterMap[conditionalFormatMap.remainingRoomMinutes.columnValue] = (data) => data.remainingRoomMinutes;
    //     getterMap[conditionalFormatMap.inventoryStatus.columnValue] = (data) => data.inventoryStatus;
    //     getterMap[conditionalFormatMap.transactionType.columnValue] = (data) => data.statusType;

    //     formatGridRows(e, this.formattingConditions, getterMap, conditionalFormatMap);
    // }

    updateGridRow() {
        let dataGrid = this.viewTransactionsListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.viewTransactionsListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": "standard",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (this.domain.viewTransactionsListGridData.length > 0) {
                if (keys.length == 0 && lodash.isEqual(this.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes([0]);
                    this.domain.currentRecordIndex = 0;
                }
                this.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                this.domain.viewTransactionsListGridDataResult = (e.component.getDataSource().store() as any)._array.slice();
                this.domain.currentRecordIndex = this.domain.viewTransactionsListGridDataResult.indexOf(this.domain.currentSelectedRecord);
            }
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.viewTransactionsListGridDataResult.indexOf(e.data);
            }
        };

        gridConfig.stateStoring = this.viewTransactionsListGridHelper.initGridStateStoring();

        // COMMENTED OUT THE CONDITION-FORMAT CODES
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, this, this.gridListContainer, this.gridListGenericName, this.gridConfigList, this.vari[0]);
        //     //Conditional Formatting
        //     let settings = {
        //         "location": "after",
        //         "widget":   "dxButton",
        //         "options":  {
        //             "hint":     this.vari[0].CONDITIONAL_FORMATTING,
        //             "disabled": true,
        //             "icon":     "fa fa-dashboard",
        //             "onClick":  function () {    
        //                 openConditionFormat();   // COMMENTED OUT THE CONDITION-FORMAT CODES
        //             },
        //             "onInitialized": function (e) {
        //                 this.getTcmImSetup(e);
        //             }
        //         }
        //     };
        //     e.toolbarOptions.items.unshift(settings);
        // };
        // gridConfig.onRowPrepared = (e) => {
        //     this.formatRows(e);
        // };

        return gridConfig;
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
        $log.info('queryData: ', params);
        this.domain.lastQuery = lodash.cloneDeep(params);
        this.viewTransactionsListService.getViewTransactionQueryList(params).subscribe(data => {
            $log.info('getViewTransactionQueryList: ', data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.viewTransactionsListGridData = data.transactionList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {} as ViewTransactionDTO;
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
        let gridConfig = new GridController().getGridDefaultConfig();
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
            $log.info('onContentReady');
            let veiwOverrideGridData = e.component.getVisibleRows().map(row => row.data);
            if (veiwOverrideGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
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
}

export default ViewTransactionsListComponent;
