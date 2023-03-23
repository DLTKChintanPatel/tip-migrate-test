// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import angular from 'angular';
import DataSource from 'devextreme/data/data_source';
import $log from 'hlog';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { DataSegmentDomain } from '../dataSegment.domain';
import { DataSegmentService } from '../dataSegment.service';
import { DataSegmentCommonController } from '../dataSegmentCommon.controller';
import { gridDoubleClick } from './../../../grid/grid.controller';
import { DataSegmentListService } from './dataSegmentList.service';

@Component({
    selector: 'data-segment-list',
    templateUrl: './dataSegmentList.html'
})
export class DataSegmentList extends DataSegmentCommonController implements OnInit, OnDestroy, AfterViewInit {
    dataSegmentGridData             : CustomElementDTO[];
    dataSegmentGridHelper           : GridHelper;
    dataSegmentListGenericName      : string;
    dataSegmentListGridCanEdit      : boolean;
    dataSegmentListGridConfig       : TipGridConfig<any>;
    //{ allowColumnReordering: boolean; columnResizingMode: string; allowColumnResizing: boolean; columnAutoWidth: boolean; columnChooser: { visible: boolean; enabled: boolean; height: number; width: number; mode: string; emptyPanelText: string; }; bindingOptions: { dataSource: string; }; editorOptions: { inputAttr: { autocomplete: string; }; }; export: { enabled: boolean; fileName: string; allowExportSelectedData: boolean; }; grouping: { autoExpandAll: boolean; expandMode: string; }; groupPanel: { visible: boolean; }; filterRow: { visible: boolean; }; headerFilter: { visible: boolean; allowSearch: boolean; }; sorting: { mode: string; }; rowAlternationEnabled: boolean; selection: { mode: string; }; paging: { enabled: boolean; }; scrolling: { mode: string; showScrollbar: string; useNative: boolean; scrollByContent: boolean; scrollByThumb: boolean; }; height: number; wordWrapEnabled: boolean; cacheEnabled: boolean; onContentReady: (e: any, showRecordNum: any) => void; onCellClick: (e: any) => void; customizeColumns: (columns: any) => void; onRowScroll: (e: any) => void; onExporting: (e: any) => void; onContextMenuPreparing: (e: any) => void; };
    dataSegmentListGridContainer    : string;
    dataSegmentListService          : DataSegmentListService;
    dataSegmentService              : DataSegmentService;
    domain                          : DataSegmentDomain;
    mapSource                       : DataSource;
    segmentTypeList                 : { id: string; name: string; }[];

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(
        datasegmentdomain: DataSegmentDomain,
        dataSegmentListService: DataSegmentListService,
        datasegmentservice: DataSegmentService,
        tipSharedService: TipSharedService
    ) {
        super('dataSegmentList', tipSharedService, datasegmentdomain);
        super.activate();

        this.dataSegmentListService = dataSegmentListService;
        this.dataSegmentService = datasegmentservice;
        this.domain = datasegmentdomain;
    }
    ngOnInit(): void {
        super.onInit();

        this.initializeVariables();
        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=>{
            this.vari = this.dataSegmentListService.dataService.returnLanguage();
            this.dataSegmentListGridConfig = this.getListGridConfig();
            this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        });
        this.subscribeToEventQueueService(this.domain, 'SEGMENT_RECORD_CHANGED', ()=>{
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_SEGMENT', ()=>{
            this.uiRouter.stateService.go("app.datasegment.datasegmentdetail", { 'initNew': true });
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.dataSegmentGridHelper = new GridHelper(
            this.dataService,
            this.dataSegmentListGridContainer,
            this.dataSegmentListGenericName,
            this.dataGrid.getGridInstance()
        );
        this.loadData();
    }

    initializeVariables(){
        this.dataSegmentListGridContainer   = this.enums.DATA_SEGMENT_LIST_GRID_CONTAINER;
        this.dataSegmentListGenericName     = this.enums.DATA_SEGMENT_LIST_GENERIC_NAME;
        this.dataSegmentListGridCanEdit     = false;
        this.dataSegmentGridData            = [];
        this.warningMessage                 = "";
        this.domain.createNewDisable        = false;
        this.domain.deleteDisable           = false;
        this.domain.saveDataDisable         = true;
        this.domain.disableNavigation       = false;
        this.domain.disableReactivate       = false;
        this.segmentTypeList                = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.mapSource                      = new DataSource({
            "store"     : this.domain.dataSegmentGridData,
            "paginate"  : false
        });
    }

    loadData() {
        if (this.domain.dataSegmentGridData) {
            this.dataSegmentGridData = this.domain.dataSegmentGridData;
        } else {
            this.dataSegmentGridData = [];
        }
        this.dataSegmentListGridConfig = this.getListGridConfig();
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.dataSegmentListGridContainer);

        gridConfig.columns = this.dataSegmentListService.getListGridColumns(this.vari[0], this.segmentTypeList, this);
        gridConfig.height = 500;
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            if (this.domain && this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length>0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);

                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = this.domain.currentSelectedDataSegment;
                let keys = dataGrid.getSelectedRowKeys();

                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes([0]);
                    let rowData = e.component.getSelectedRowsData()[0];
                    if (rowData) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedDataSegment = rowData;
                        let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                        let segmentType = segmentTypeList.find( x => x.id === rowData.elementType );
                        this.domain.elementType = segmentType ? segmentType.name : rowData.elementType;
                        this.domain.label = rowData.label;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.originalGridData = (this.mapSource.store() as any)._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load().then(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.originalGridData = items;
                        if (!self_.domain.firstLoad) {
                            self_.domain.currentRecordIndex = 0;
                            self_.setRecord(( self_.domain.originalGridData[self_.domain.currentRecordIndex]));
                            self_.changeSelectedRow();
                        } else {
                            self_.domain.firstLoad = false;
                        }
                    });
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info('onSelectionChanged', e);
            GridHelper.scrollToSelectedListRowStandard(this.dataGrid.getGridInstance());
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToDetail();
                } else {
                    this.domain.currentSelectedDataSegment = e.data;
                    let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                    let segmentType = segmentTypeList.find( x => x.id === e.data.elementType );
                    this.domain.elementType = segmentType ? segmentType.name : e.data.elementType;
                    this.domain.label = e.data.label;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = this.dataSegmentGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.dataSegmentGridHelper.getToolBarConfig(gridConfig.columns);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, this, this.dataSegmentListGridContainer, this.dataSegmentListGenericName, this.gridConfigList, this.vari[0]);
        // };
        return gridConfig;
    }
    setRecord(arg0?: any, parentScope?: any) {
        //throw new Error('Method not implemented.');
        /**
         * this function was not implemented on dataSegment.controller.js
         */
        $log.warn('setRecord');
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedDataSegment, false);
    }
}
