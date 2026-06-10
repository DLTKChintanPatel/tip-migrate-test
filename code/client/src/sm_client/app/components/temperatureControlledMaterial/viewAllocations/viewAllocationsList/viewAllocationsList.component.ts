'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ViewAllocationsListService } from './viewAllocationsList.service';
import {ViewAllocationsDomain} from '../viewAllocations.domain';

import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import DataSource from 'devextreme/data/data_source';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ViewAllocationDTO } from 'src/sm_client/app/common/dataservice/dto/viewAllocationDTO.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ViewAllocationQueryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/viewAllocationQueryResponseDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import * as lodash from 'lodash';
import { MaterialExpirSupOverride } from 'src/sm_client/app/common/dataservice/domain/materialExpirSupOverride.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { MaterialExpirSupOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { TCMViewAllocationMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMViewAllocationMassUpdateRequestDTO.model';
import { ViewAllocationsCommonController } from '../viewAllocationsCommon.controller';
import { ViewAllocationsService } from '../viewAllocations.service';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipConditionFormatComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { ConditionFormatColumn, ConditionFormatEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { RowPreparedEvent } from 'devextreme/ui/data_grid';
import { WOMaterialInfoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/wOMaterialInfoRequestDTO.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, removeHeadAndBodyTagsFromHTML, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { ModuleSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'view-allocations-list',
	templateUrl: './viewAllocationsList.html',
    standalone: true,
    imports: [
        QueryBuilderComponent,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        DxHtmlEditorModule,
        GridComponent,
        TipAttachmentBarComponent,
        TipConditionFormatComponent,
        TipAttributeDirectivesModule
    ],

  })
export class ViewAllocationsList extends ViewAllocationsCommonController implements OnInit, OnDestroy, AfterViewInit {
    viewAllocationsListService: ViewAllocationsListService;
    domain: ViewAllocationsDomain;
    currentDate: Date;
    gridContainer: string;
    gridGenericName: string;
    mapSource: DataSource;
    viewAllocationsGridConfig: TipGridConfig<ViewAllocationQueryResponseDTO>;
    viewAllocationsListGridHelper: GridHelper;
    viewAllocationsRowData: ViewAllocationDTO;
    @ViewChild('viewAllocationsListGrid') viewAllocationsListGrid: GridComponent;
    materialExpirViewOverrideGridData: MaterialExpirSupOverride[];
    currentSelectedViewOverrideRecord: MaterialExpirSupOverride;
    viewOverrideAttachSettings: TipAttachmentSettings; 
    viewAllocMassUpdateAttachmentSettings: TipAttachmentSettings; 
    viewAllocChangeAttachmentSettings: TipAttachmentSettings; 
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
    newRemainingHandlingLifeMinutes: number;
    newHandlingLifeExpirationDate: Date;
    massAttachmentGrp: number;
    changeCommentsText: string;
    massCommentsText: string;
    viewAllocationsMassUpdateGridConfig: TipGridConfig<ViewAllocationQueryResponseDTO>;
    viewAllocationsMassUpdateGridHelper: GridHelper;
    @ViewChild('viewAllocMassUpdateGrid') viewAllocationsMassUpdateGrid: GridComponent;
    matAllocOvrrideGridConfig: TipGridConfig<MaterialExpirSupOverride>;
    matAllocOvrrideGridHelper: GridHelper;
    @ViewChild('viewOverrideGrid') matAllocOvrrideGrid: GridComponent;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    @ViewChild("viewOverrideAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;
    @ViewChild('changeCommentsEditor') changeCommentsContainerComponent: DxHtmlEditorComponent;
    @ViewChild('viewAllocChangeAttachement') viewAllocChangeAttachementComponent: TipAttachmentBarComponent;
    @ViewChild('massCommentsEditor') massCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild('viewAllocMassUpdateAttachement') viewAllocMassUpdateAttachementComponent: TipAttachmentBarComponent;
    
    constructor(viewAllocationsListService: ViewAllocationsListService, viewAllocationsService: ViewAllocationsService,
        viewAllocationsDomain: ViewAllocationsDomain, tipSharedService: TipSharedService, router: Router) {
        super("viewAllocationsList", viewAllocationsDomain, tipSharedService, router, viewAllocationsService);

        this.viewAllocationsListService = viewAllocationsListService;
        this.domain = viewAllocationsDomain;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.domain.queryArg = {
            "queryType":    'IM_VIEW_ALLOC',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     !this.domain.currentGridResults?.length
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
    }
    
    ngAfterViewInit() {
        this.viewAllocationsListGridHelper = new GridHelper(this.angularDataService, 
            this.gridContainer, this.gridGenericName, this.viewAllocationsListGrid.getGridInstance());
        
        this.viewAllocationsMassUpdateGridHelper = new GridHelper(this.angularDataService, 
                this.viewAllocationsMassUpdateGridContainer, this.viewAllocationsMassUpdateGridGenericName, this.viewAllocationsMassUpdateGrid.getGridInstance());
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.viewAllocationsGridConfig = this.getListGridConfig();
                this.matAllocOvrrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this);
            } );
        } else {
            this.viewAllocationsGridConfig = this.getListGridConfig();
            this.matAllocOvrrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this);
        }
        this.conditionFormatComponent.setupConditionFormat();
        this.setCommentsEditorConfig();
        this.initAttachmentBars();
    }

    printTransactionReport() {
        let params : WOMaterialInfoRequestDTO = this.prepareParamsForLabel();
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

    prepareParamsForLabel() : WOMaterialInfoRequestDTO {
        let parentWorkOrderList : string[] = [];
        for (let index = 0 ; index < this.domain.currentSelectedRecordList.length ; index++) {
            if (this.domain.currentSelectedRecordList[index].workOrder != null) {
                parentWorkOrderList.push(this.domain.currentSelectedRecordList[index].workOrder);
            }
        }
        if (parentWorkOrderList != null) {
            let screenName = "viewAllocation";
            let params : WOMaterialInfoRequestDTO = {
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
        this.getMemo();
        this.viewAllocChangeAttachmentSettings.attachmentGrp = this.domain.currentSelectedRecord? this.domain.currentSelectedRecord.attachmentGrp : 0;
    }

    getSelectedRowsForViewAllocationGrid() {
        let dataGrid = this.viewAllocationsListGrid.getGridInstance();
        return dataGrid.getSelectedRowsData();
    }

    clearSelectionForViewAllocationGrid() {
        let dataGrid = this.viewAllocationsListGrid.getGridInstance();
        dataGrid.clearSelection();
    }

    getListGridConfig () : TipGridConfig<ViewAllocationQueryResponseDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.viewAllocationsListService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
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
                this.updateGridRow();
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
                this.updateGridRow();
            }
        };

        gridConfig.stateStoring = this.viewAllocationsListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.viewAllocationsListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.lang(), this.openConditionalFormattingModal.bind(this), (e) => {
            this.getTcmImSetup(e);
        }));
        return gridConfig;
    }

    getTcmImSetup(e: any): void  {
            let params: ModuleSetupRequestDTO = {
                "businessUnit":  this.userData.businessUnit,
                "moduleType":    'TCM'
            };
            let self = this;
            this.viewAllocationsListService.getModuleSetupData(params).subscribe(result => {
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

    formatConditionsUpdated($event: ConditionFormatEvent) {
        this.viewAllocationsListGrid.getGridInstance().refresh();
    }

    loadViewAllocationData(params: QueryBuilderQueryType, qsource: QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        // TODO: Fix hlog usage - $log.info('queryData: ', params);
        this.viewAllocationsListService.queryViewAllocations(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('getViewAllocationQueryList: ', data);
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

    initAttachmentBars() {
        this.viewAllocChangeAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "TCM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       this.domain.currentSelectedRecord? this.domain.currentSelectedRecord.attachmentGrp : 0,
            "viewingDoc":          false
        };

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
        
        this.setupAttachBars(this.viewAllocChangeAttachmentSettings);
        this.setupAttachBars(this.viewOverrideAttachSettings);
    }
    
    initMassUpdateAttachmentBar() {

        this.viewAllocMassUpdateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "TCM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.viewAllocMassUpdateAttachmentSettings);
    }

    getMaterialExpirViewOverrideGridConfig(self): TipGridConfig<MaterialExpirSupOverride> {
        if (!self) {
            self = this;
        }
        let gridConfig = GridComponent.getGridDefaultConfig(this.materialExpViewOverGridContainer);
        gridConfig.columns = self.viewAllocationsListService.getMaterialExpirViewOverrideGridColumns(this.lang());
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

    getViewAllocationsMassUpdateListGridConfig(): TipGridConfig<ViewAllocationQueryResponseDTO> {
        let viewAllocationsrMassUpdateListGridConfig = GridComponent.getGridDefaultConfig(this.materialExpViewOverGridContainer);
        viewAllocationsrMassUpdateListGridConfig.columns = this.viewAllocationsListService.getViewAllocationsrMassUpdateListColumns(this.lang());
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
        this.newRemainingHandlingLifeMinutes = null;
        this.newHandlingLifeExpirationDate = null;
        this.massAttachmentGrp = 0;
        this.massCommentsText = "";
        this.initMassUpdateAttachmentBar();
    }

    allowMassUpdate () {
        return (!this.domain.isViewOnly()  &&  lodash.get(this.domain, 'currentSelectedRecordList.length', 0)  
            && lodash.get(this.domain, 'pwAdmin.allowAllocatedMaterialMassUpdate', 'F'));
    }

    massUpdateOpen(): void {
        this.resetMassUpdateData();
        this.selectedRowsDataForMassUpdate = lodash.cloneDeep(this.getSelectedRowsForViewAllocationGrid());
        this.viewAllocationsMassUpdateGridConfig = this.getViewAllocationsMassUpdateListGridConfig();
        showModal("#viewAllocationsMassUpdateModal");
        this.refreshMassUpdateGrid();
    }

    refreshMassUpdateGrid(): void {
        let dataGrid = this.viewAllocationsMassUpdateGrid.getGridInstance();
        dataGrid.refresh();
    }

    massUpdateClickOk(): void {
        let params: TCMViewAllocationMassUpdateRequestDTO = {
            "newShelfLifeExpirationDate":       dateToFrmtDateDetailedWithoutAmPm(this.newShelfLifeExpirationDate),
            "newRoomTempExpirationDate":        dateToFrmtDateDetailedWithoutAmPm(this.newRoomTempExpirationDate),
            "newCoolerExpirationDate":          dateToFrmtDateDetailedWithoutAmPm(this.newCoolerExpirationDate),
            "newMatHandLifeExpirationDate":     dateToFrmtDateDetailedWithoutAmPm(this.newMatHandLifeExpirationDate),
            "newShelfLifeWipExpirationDate":    dateToFrmtDateDetailedWithoutAmPm(this.newShelfLifeWipExpirationDate),
            "newRemainingRoomMinutes":          this.newRemainingRoomMinutes,
            "newRemainingCoolerMinutes":        this.newRemainingCoolerMinutes,
            "businessUnit":                     this.userData.businessUnit,
            "imMaterialAllocationPkList":       this.selectedRowsDataForMassUpdate.map(row=> row.imMaterialAllocationPk),
            "massComments":                     this.massCommentsText ? removeHeadAndBodyTagsFromHTML(this.massCommentsText) : "",
            "attachmentGroup":                  this.massAttachmentGrp,
            "newHandlingLifeExpirationDate":    dateToFrmtDateDetailedWithoutAmPm(this.newHandlingLifeExpirationDate),
            "newRemainingHandlingLifeMinutes":  this.newRemainingHandlingLifeMinutes
        };
        if (this.isAnyMassUpdateModalHeaderPopulated()) {
            this.viewAllocationsListService.massUpdateViewAllocationList(params).subscribe( data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList(data.viewAllocationList);
                    this.updateGridData(data.viewAllocationList);
                    hideModal("#viewAllocationsMassUpdateModal");
                    this.clearSelectionForViewAllocationGrid();
                }
            });
        } else {
            let warningMessage = this.getVariMessage("PLEASE_ENTER_AT_LEAST_ONE_HEADER_CRITERIA_TO_CONTINUE_WITH_THIS_MASS_UPDATE");
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    isAnyMassUpdateModalHeaderPopulated(): boolean {
        return !!(this.newShelfLifeExpirationDate || this.newRoomTempExpirationDate || this.newCoolerExpirationDate || this.newMatHandLifeExpirationDate
            || this.newShelfLifeWipExpirationDate || this.newRemainingRoomMinutes || this.newRemainingCoolerMinutes 
            || this.newHandlingLifeExpirationDate || this.newRemainingHandlingLifeMinutes);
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
                    this.domain.currentGridResults[index].commentMtsn = element.commentMtsn;
                    this.domain.currentGridResults[index].attachmentGrp = element.attachmentGrp;
                    this.domain.currentGridResults[index].handlingLifeExpirationDate = element.handlingLifeExpirationDate;
                    this.domain.currentGridResults[index].remainingHandlingLifeMinutes = element.remainingHandlingLifeMinutes;
                }
            });
        }
    }

    viewAllocMassUpdateAttachSaveEvent(massAttachmentGrp: number): void {
        this.massAttachmentGrp = massAttachmentGrp;
    }
    
    setCommentsEditorConfig(): void  {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.massCommentsEditorComponent, editorConfig);
        setHtmlConfigToComponent(this.changeCommentsContainerComponent, editorConfig);
    }

    getMemo(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commentMtsn && this.domain.currentSelectedRecord.commentMtsn > 0) {
            let params: MemoRequestDTO = {
                "rStatus":      'A',
                "mtsn":         this.domain.currentSelectedRecord.commentMtsn,
                "moduleType":   'TCM',
                "businessUnit": this.userData.businessUnit
            };
            this.viewAllocationsListService.getMemo(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        setTimeout(()=>{
                            this.changeCommentsText = data.memoHtml;
                        });
                    }
                });
        } else {
            this.changeCommentsText = '';
        }
    }

    updateDmWhereUsedList(updatedInfo: ViewAllocationDTO[]): void {
        if (lodash.size(updatedInfo) && lodash.size(this.domain.currentGridResults)) {
            const viewAllocSettings = this.viewAllocMassUpdateAttachementComponent.settings();
            this.viewAllocMassUpdateAttachmentSettings = {
                ...viewAllocSettings,
                prevAttachGrp: viewAllocSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            for (let savedRow of updatedInfo) {
                let prevRow = this.domain.currentGridResults.find(row => row.imMaterialAllocationPk == savedRow.imMaterialAllocationPk);
                if (prevRow && savedRow.attachmentGrp != prevRow.attachmentGrp) {
                    this.viewAllocMassUpdateAttachmentSettings.dmWhereUsedDTOList.push({
                        attachmentGrp: savedRow.attachmentGrp ?? 0,
                        prevAttachGrp: prevRow.attachmentGrp ?? 0,
                        moduleType:    this.viewAllocMassUpdateAttachmentSettings.moduleType,
                        businessUnit:  this.viewAllocMassUpdateAttachmentSettings.businessUnit,
                        seqSuppNum:    prevRow.inventoryItemNumber,
                        partAssetNum:  prevRow.partNumber,
                        attachBarName: "Change Comments"
                    });
                }
            }

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.viewAllocMassUpdateAttachmentSettings],
                this.viewAllocMassUpdateAttachementComponent.attachmentService,
                this.viewAllocMassUpdateAttachementComponent.lang()
            );
        }
    }
}
