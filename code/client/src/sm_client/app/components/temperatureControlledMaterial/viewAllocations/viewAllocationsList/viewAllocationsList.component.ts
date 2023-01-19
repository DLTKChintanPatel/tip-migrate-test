// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { ViewAllocationsListService } from './viewAllocationsList.service';
import {ViewAllocationsDomain, ViewAllocationsDomainEventTypes} from '../viewAllocations.domain';
import {UIRouter} from '@uirouter/angular';

import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { CodeMaintenanceGridInfo } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import moment from 'moment';
import DataSource from 'devextreme/data/data_source';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { ViewAllocationDTO } from 'src/sm_client/app/common/dataservice/dto/viewAllocationDTO.model';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { ViewAllocationQueryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/viewAllocationQueryResponseDTO.model';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import $log from 'hlog';
import lodash from 'lodash';
import { MaterialExpirSupOverride } from 'src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { MaterialExpirSupOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { TCMViewAllocationMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMViewAllocationMassUpdateRequestDTO.model';
import { ViewAllocationsCommonController } from '../viewAllocationsCommon.controller';
import { ViewAllocationsService } from '../viewAllocations.service';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipConditionFormatComponent } from '../../../tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from '../../../tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { ConditionFormatColumn, ConditionFormatEvent } from '../../../tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { RowPreparedEvent } from 'devextreme/ui/data_grid';

@Component({
	selector: 'view-allocations-list',
	templateUrl: './viewAllocationsList.html'
  })
export class ViewAllocationsList extends ViewAllocationsCommonController implements OnInit, OnDestroy, AfterViewInit {
    viewAllocationsListService: ViewAllocationsListService;
    domain: ViewAllocationsDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    currentDate: Date;
    gridContainer: string;
    gridGenericName: string;
    mapSource: DataSource;
    viewAllocationsGridConfig: TipGridConfig<ViewAllocationQueryResponseDTO>;
    viewAllocationsListGridHelper: GridHelper;
    viewAllocationsRowData: ViewAllocationDTO;
    @ViewChild(GridComponent) viewAllocationsListGrid: GridComponent;
    materialExpirViewOverrideGridData: MaterialExpirSupOverride[];
    currentSelectedViewOverrideRecord: MaterialExpirSupOverride;
    viewOverrideAttachSettings: TipAttachmentSettings; 
    materialExpViewOverGridContainer: string;
    materialExpViewOverGridGenericName: string;
    viewAllocationsMassUpdateGridGenericName: string;
    viewAllocationsMassUpdateGridContainer: string;
    selectedRowsDataForMassUpdate = [];
    newShelfLifeExpirationDate: Date;
    newRoomTempExpirationDate: Date;
    newCoolerExpirationDate: Date;
    newMatHandLifeExpirationDate: Date;
    newShelfLifeWipExpirationDate: Date;
    newRemainingRoomMinutes: number;
    newRemainingCoolerMinutes: number;
    viewAllocationsMassUpdateGridConfig: TipGridConfig<ViewAllocationQueryResponseDTO>;
    viewAllocationsMassUpdateGridHelper: GridHelper;
    @ViewChild(GridComponent) viewAllocationsMassUpdateGrid: GridComponent;
    matAllocOvrrideGridConfig: TipGridConfig<MaterialExpirSupOverride>;
    matAllocOvrrideGridHelper: GridHelper;
    @ViewChild(GridComponent) matAllocOvrrideGrid: GridComponent;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    @ViewChild("viewOverrideAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;
    
    constructor(viewAllocationsListService: ViewAllocationsListService, dataService: DataService, viewAllocationsService: ViewAllocationsService,
        viewAllocationsDomain: ViewAllocationsDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("viewAllocationsList", dataService, uiRouter, viewAllocationsDomain, tipSharedService, viewAllocationsService);

        this.viewAllocationsListService = viewAllocationsListService;
        this.domain = viewAllocationsDomain;
        this.dataService = dataService;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.domain.queryArg = {
            "queryType":    'IM_VIEW_ALLOC',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     false
        };
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.updateGridRow();
        });
        this.subscribeToEventQueueService(this.domain, "PRINT_LABEL", () => {
            this.printTransactionReport();
        });
        this.subscribeToEventQueueService(this.domain, "VIEW_OVERRIDE", () => {
            this.getMaterialExpirViewOverrideList();
        });
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.VIEW_ALLOCATIONS_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.VIEW_ALLOCATIONS_GRID_GENERIC_NAME;
        this.materialExpViewOverGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MATERIAL_EXP_VIEW_OVER_GRID_CONTAINER;
        this.materialExpViewOverGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MATERIAL_EXP_VIEW_OVER_GRID_GENERIC_NAME;
        this.viewAllocationsMassUpdateGridContainer = GRID_CONTAINERS_GENERIC_NAMES.VIEW_ALLOCATIONS_MASS_UPDATE_GRID_CONTAINER;
        this.viewAllocationsMassUpdateGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.VIEW_ALLOCATIONS_MASS_UPDATE_GRID_GENERIC_NAME;
        this.vari = this.dataService.languageObject;
    }
    
    ngAfterViewInit() {
        this.viewAllocationsListGridHelper = new GridHelper(this.dataService, 
            this.gridContainer, this.gridGenericName, this.viewAllocationsListGrid.getGridInstance());
        
        this.viewAllocationsMassUpdateGridHelper = new GridHelper(this.dataService, 
                this.viewAllocationsMassUpdateGridContainer, this.viewAllocationsMassUpdateGridGenericName, this.viewAllocationsMassUpdateGrid.getGridInstance());
        if ( this.vari ) {
            this.viewAllocationsGridConfig = this.getListGridConfig();
            this.matAllocOvrrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this);
        } else {
            this.tipSharedService.rootScope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.viewAllocationsGridConfig = this.getListGridConfig();
                this.matAllocOvrrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this);
            } );
        }
        this.conditionFormatComponent.setupConditionFormat();
        this.initViewOverrideAttachmentBar();
    }

    printTransactionReport() {
        let params = this.prepareParamsForLabel();
        if(params) {
            this.printLabel(params);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(queryParams: QueryParamsType) {
        this.loadViewAllocationData(queryParams.params, queryParams.querySource);
    }

    prepareParamsForLabel() {
        let parentWorkOrderList = [];
        for (let index = 0 ; index < this.domain.currentSelectedRecordList.length ; index++) {
            if (this.domain.currentSelectedRecordList[index].workOrder != null) {
                parentWorkOrderList.push(this.domain.currentSelectedRecordList[index].workOrder);
            }
        }
        if (parentWorkOrderList != null) {
            let screenName = "viewAllocation";
            let params = {
                "parentWorkOrderList": parentWorkOrderList,
                "screenName":          screenName,
                "rStatus":             "A"
            };
            return params;
        } else {
            return null;
        }
    }

    printLabel(params) {
        return this.tipDownloadFileComponent
                   .downloadFileFromServer({method: 'PUT', name: 'label/printViewAllocationsLabel', fields: params});
    }

    clearQuery() {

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
        let dataGrid = this.viewAllocationsListGrid.getGridInstance();
        dataGrid.repaint();
    }

   
    formatRows(e: RowPreparedEvent<ViewAllocationDTO>) {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_ALLOCATION);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("partNumber").columnValue,  (data) => data.partNumber);
        getterMap.set(conditionalFormatMap.get("shelfLifeExpirationDate").columnValue,  (data) => frmtDateToDate(data.shelfLifeExpirationDate));
        getterMap.set(conditionalFormatMap.get("roomTemperatureExpirationDate").columnValue, (data) => frmtDateToDate(data.roomTemperatureExpirationDate));
        getterMap.set(conditionalFormatMap.get("remainingCoolerMinutes").columnValue, (data) => data.remainingCoolerMinutes);
        getterMap.set(conditionalFormatMap.get("coolerExpirationDate").columnValue, (data) => frmtDateToDate(data.coolerExpirationDate));
        getterMap.set(conditionalFormatMap.get("matHandlingExpLifeDate").columnValue, (data) => frmtDateToDate(data.matHandlingExpLifeDate));
        getterMap.set(conditionalFormatMap.get("shelfLifeWipExpirationDate").columnValue, (data) => frmtDateToDate(data.shelfLifeExpirationDate));
        getterMap.set(conditionalFormatMap.get("dateCured").columnValue, (data) => frmtDateToDate(data.dateCured));

        this.conditionFormatComponent.formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.TCM_VIEW_ALLOCATION);
    }

    openConditionalFormattingModal() {
        this.conditionFormatComponent.openConditionFormat();
    }

    updateGridRow() {
        let dataGrid = this.viewAllocationsListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        dataGrid.getSelectedRowsData();
    }

    getSelectedRowsForViewAllocationGrid() {
        let dataGrid = this.viewAllocationsListGrid.getGridInstance();
        return dataGrid.getSelectedRowsData();
    }

    clearSelectionForViewAllocationGrid() {
        let dataGrid = this.viewAllocationsListGrid.getGridInstance();
        dataGrid.clearSelection();
    }

    getListGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.viewAllocationsListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling = {
            "mode": "standard",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (this.domain.currentGridResults.length > 0) {
                if (keys.length == 0 && lodash.isEqual(this.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes( [0] );
                    this.domain.currentRecordIndex = 0;
                }
                this.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                this.domain.currentGridResults = e.component.getDataSource().items();
                this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(this.domain.currentSelectedRecord);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.domain.currentSelectedRecordList = e.selectedRowsData;
        };

        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == "data" && !e.data.dateCured) {
                this.formatRows(e);
            }
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
            }
        };

        gridConfig.stateStoring = this.viewAllocationsListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.viewAllocationsListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.vari[0], this.openConditionalFormattingModal.bind(this)));
        return gridConfig;
    }

    formatConditionsUpdated($event: ConditionFormatEvent) {
        this.viewAllocationsListGrid.getGridInstance().refresh();
    }

    loadViewAllocationData(params: QueryBuilderQueryType, qsource: QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        $log.info('queryData: ', params);
        this.viewAllocationsListService.queryViewAllocations(params).subscribe(data => {
            $log.info('getViewAllocationQueryList: ', data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.currentGridResults = data.viewAllocationList;
                this.domain.originalGridData = lodash.cloneDeep(data.viewAllocationList);
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.mapSource = new DataSource({
                    "store":    this.domain.currentGridResults,
                    "paginate": false
                });
            }
        } );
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
            "viewingDoc":          false
        };
        this.setupAttachBars(this.viewOverrideAttachSettings);
    }

    getMaterialExpirViewOverrideGridConfig(self) {
        if (!self) {
            self = this;
        }
        let gridConfig = GridComponent.getGridDefaultConfig(this.materialExpViewOverGridContainer);
        gridConfig.columns = self.viewAllocationsListService.getMaterialExpirViewOverrideGridColumns(this.vari[0]);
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
        let params : MaterialExpirSupOverrideRequestDTO = {
            "modLinkFrom":  "TCM_MAT_ALLOC",
            "businessUnit": this.userData.businessUnit
        };
        params.matAllocSnsnList = this.domain.currentSelectedRecordList.map(row => {
            return row.imMaterialAllocationPk;
        });
        this.viewAllocationsListService.getMaterialExpirViewOverrideList(params).subscribe(res => {
            if (res.message) {
                let warningMessage = this.getVariMessage(res.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.materialExpirViewOverrideGridData = res.materialExpirSupOverrideList ? res.materialExpirSupOverrideList : [];
                if (this.materialExpirViewOverrideGridData.length > 0) {
                    this.viewOverrideAttachSettings.attachmentGrp = this.materialExpirViewOverrideGridData[0].overrideAttachmentGrp;
                    this.currentSelectedViewOverrideRecord = this.materialExpirViewOverrideGridData[0];
                }
                showModal("#materialExpirViewOverrideModal");
            }
        });
    }

    getViewAllocationsMassUpdateListGridConfig(self) {
        //Load default config from Grid Component
        let viewAllocationsrMassUpdateListGridConfig = GridComponent.getGridDefaultConfig(this.materialExpViewOverGridContainer);
        viewAllocationsrMassUpdateListGridConfig.columns = this.viewAllocationsListService.getViewAllocationsrMassUpdateListColumns(this.vari[0]);
        viewAllocationsrMassUpdateListGridConfig.wordWrapEnabled = true;
        viewAllocationsrMassUpdateListGridConfig['height'] = 400;
        viewAllocationsrMassUpdateListGridConfig.scrolling = {
            "mode": 'infinite'
        };
        viewAllocationsrMassUpdateListGridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        viewAllocationsrMassUpdateListGridConfig.columnAutoWidth = true;
        
        viewAllocationsrMassUpdateListGridConfig.onRowPrepared = ( e ) => {
            if ( e.rowType == 'data' && e.data.disableRow) {
                e.rowElement.style.background = "#ababab";
            }
        };

        viewAllocationsrMassUpdateListGridConfig.stateStoring = this.viewAllocationsMassUpdateGridHelper.initGridStateStoring();
        viewAllocationsrMassUpdateListGridConfig.toolbar = this.viewAllocationsMassUpdateGridHelper.getToolBarConfig(viewAllocationsrMassUpdateListGridConfig.columns);
        return viewAllocationsrMassUpdateListGridConfig;
    }

    resetMassUpdateData() {
        this.selectedRowsDataForMassUpdate = [];
        this.newShelfLifeExpirationDate = null;
        this.newRoomTempExpirationDate = null;
        this.newCoolerExpirationDate = null;
        this.newMatHandLifeExpirationDate = null;
        this.newShelfLifeWipExpirationDate = null;
        this.newRemainingRoomMinutes = null;
        this.newRemainingCoolerMinutes = null;
    }

    allowMassUpdate () {
        return (!this.domain.isViewOnly()  &&  lodash.get(this.domain, 'currentSelectedRecordList.length', 0)  
            && lodash.get(this.domain, 'pwAdmin.allowAllocatedMaterialMassUpdate', 'F'));
    }

    massUpdateOpen() {
        this.resetMassUpdateData();
        this.selectedRowsDataForMassUpdate = lodash.cloneDeep(this.getSelectedRowsForViewAllocationGrid());
        this.viewAllocationsMassUpdateGridConfig = this.getViewAllocationsMassUpdateListGridConfig(this);
        showModal("#viewAllocationsMassUpdateModal");
        this.refreshMassUpdateGrid();
    }

    refreshMassUpdateGrid() {
        let dataGrid = this.viewAllocationsMassUpdateGrid.getGridInstance();
        dataGrid.refresh();
    }

    massUpdateClickOk() {
        let params: TCMViewAllocationMassUpdateRequestDTO = {
            "newShelfLifeExpirationDate":    dateToFrmtDateDetailedWithoutAmPm(this.newShelfLifeExpirationDate),
            "newRoomTempExpirationDate":     dateToFrmtDateDetailedWithoutAmPm(this.newRoomTempExpirationDate),
            "newCoolerExpirationDate":       dateToFrmtDateDetailedWithoutAmPm(this.newCoolerExpirationDate),
            "newMatHandLifeExpirationDate":  dateToFrmtDateDetailedWithoutAmPm(this.newMatHandLifeExpirationDate),
            "newShelfLifeWipExpirationDate": dateToFrmtDateDetailedWithoutAmPm(this.newShelfLifeWipExpirationDate),
            "newRemainingRoomMinutes":       this.newRemainingRoomMinutes,
            "newRemainingCoolerMinutes":     this.newRemainingCoolerMinutes,
            "businessUnit":                  this.userData.businessUnit,
            "imMaterialAllocationPkList":    this.selectedRowsDataForMassUpdate.map(row=> row.imMaterialAllocationPk)
        };
        if (this.newShelfLifeExpirationDate || this.newRoomTempExpirationDate || this.newCoolerExpirationDate || this.newMatHandLifeExpirationDate
            || this.newShelfLifeWipExpirationDate || this.newRemainingRoomMinutes || this.newRemainingCoolerMinutes) {
            this.viewAllocationsListService.massUpdateViewAllocationList(params).subscribe( data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateGridData(data.viewAllocationList);
                    hideModal("#viewAllocationsMassUpdateModal");
                    this.clearSelectionForViewAllocationGrid();
                }
            });
        }
    }

    updateGridData(updatedInfo) {
        if (this.domain.currentGridResults && updatedInfo) {
            updatedInfo.forEach((element) => {
                let index = this.domain.currentGridResults.findIndex(item => item.imMaterialAllocationPk == element.imMaterialAllocationPk);
                if (index != -1) {
                    this.domain.currentGridResults[index].shelfLifeExpirationDate = element.shelfLifeExpirationDate;
                    this.domain.currentGridResults[index].roomTemperatureExpirationDate = element.roomTemperatureExpirationDate;
                    this.domain.currentGridResults[index].coolerExpirationDate = element.coolerExpirationDate;
                    this.domain.currentGridResults[index].matHandlingExpLifeDate = element.matHandlingExpLifeDate;
                    this.domain.currentGridResults[index].shelfLifeWipExpirationDate = element.shelfLifeWipExpirationDate;
                    this.domain.currentGridResults[index].remainingRoomMinutes = element.remainingRoomMinutes;
                    this.domain.currentGridResults[index].remainingCoolerMinutes = element.remainingCoolerMinutes;
                }
            });
        }
    }
}
