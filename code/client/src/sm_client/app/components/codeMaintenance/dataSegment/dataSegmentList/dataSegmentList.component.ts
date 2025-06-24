// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import $log from 'hlog';
import lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig, TipGridConfigPreparationParams } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { CustomElementDTOExtendedType, DataSegmentDomain } from '../dataSegment.domain';
import { DataSegmentService } from '../dataSegment.service';
import { DataSegmentCommonController } from '../dataSegmentCommon.controller';
import { DataSegmentListService } from './dataSegmentList.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import dxDataGrid from 'devextreme/ui/data_grid';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
    selector: 'data-segment-list',
    templateUrl: './dataSegmentList.html'
})
export class DataSegmentList extends DataSegmentCommonController implements OnInit, OnDestroy, AfterViewInit {
    dataSegmentGridData             : CustomElementDTOExtendedType[];
    dataSegmentGridHelper           : GridHelper;
    dataSegmentListGenericName      : string;
    dataSegmentListGridCanEdit      : boolean;
    dataSegmentListGridConfig       : TipGridConfig<any>;
    dataSegmentListGridContainer    : string;
    dataSegmentListService          : DataSegmentListService;
    dataSegmentService              : DataSegmentService;
    domain                          : DataSegmentDomain;
    mapSource                       : DataSource;
    segmentTypeList                 : { id: string; name: string; }[];
    selectionUpdated                : boolean = false;
    isGridContentReadyExecuted      : boolean = false;

    @ViewChild(GridComponent) dataGridRef: GridComponent;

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
        this.selectionUpdated = false;
        this.initializeVariables();
        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=>{
            this.vari = this.dataSegmentListService.angularDataService.returnLanguage();
            this.dataSegmentListGridConfig = this.getListGridConfig();
            this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        });
        this.subscribeToEventQueueService(this.domain, 'SEGMENT_RECORD_CHANGED', ()=>{
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_SEGMENT', ()=>{
            this.uiRouter.stateService.go("app.datasegment.datasegmentdetail", { 'initNew': true });
        });
        this.isGridContentReadyExecuted = false;
        this.domain.gridStateInfo.listQueryInitiated = false;
    }
    ngOnDestroy(): void {
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGridRef;
        this.dataSegmentGridHelper = new GridHelper(
            this.angularDataService,
            this.dataSegmentListGridContainer,
            this.dataSegmentListGenericName,
            this.domain.dataGrid.getGridInstance()
        );
        this.dataSegmentListGridConfig = this.getListGridConfig();
        this.refreshMapSource();
        this.loadData();
    }

    initializeVariables(){
        this.dataSegmentListGridContainer   = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_LIST_GRID_CONTAINER;
        this.dataSegmentListGenericName     = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_LIST_GENERIC_NAME;
        this.dataSegmentListGridCanEdit     = false;
        this.dataSegmentGridData            = [];
        // this.warningMessage                 = "";
        this.domain.createNewDisable        = false;
        this.domain.deleteDisable           = false;
        this.domain.saveDataDisable         = true;
        this.domain.disableNavigation       = false;
        this.domain.disableReactivate       = false;
        this.segmentTypeList                = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
    }
    
    refreshMapSource(){
        this.mapSource                      = new DataSource({
            "store"     : this.domain.dataSegmentGridData.slice(),
            "paginate"  : false
        });
    }

    loadData() {
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.domain.dataGrid);
            this.performOpenQuery();
        } else if (this.domain.queryParams) {
            this.domain.gridStateInfo.listQueryInitiated  = true;
            this.loadDataSegmentList(this.domain.queryParams);
        } else if (this.domain.dataSegmentGridData) {
            this.dataSegmentGridData = this.domain.dataSegmentGridData;
        } else {
            this.dataSegmentGridData = [];
        }
        // this.dataSegmentListGridConfig = this.getListGridConfig();
    }


    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.domain.dsListGridCustomStore,
            "gridContainer": this.dataSegmentListGridContainer,
            "gridHelper": this.dataSegmentGridHelper,
            // "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelectionChanged(data, navigateToRecord),
            "isMultiSelect": false
        } as TipGridConfigPreparationParams;
    }

    listGridSelectionChanged(rowData: CustomElementDTOExtendedType, nav: boolean = false): void {
        this.domain.setCurrentRecordIndex(this.domain.gridStateInfo.selectedHeaderRowIndex);
        this.domain.currentSelectedDataSegment = { ...rowData };
		this.changeSelectedRow();
		this.setRecord(this.domain.currentSelectedDataSegment);
    }
    getListGridConfig() {
        let gridConfig = this.domain.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());

        gridConfig.columns = this.dataSegmentListService.getListGridColumns(this.vari[0], this.segmentTypeList, this);
        const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.isGridContentReadyExecuted = true;
            e.component.endUpdate();
            // let dataGrid = this.dataGrid.getGridInstance();
            // if (this.domain && this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length>0) {
            //     let filter = dataGrid.getCombinedFilter();
            //     $log.info('filter', filter);

            //     let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            //     let lastSelectedRow = this.domain.currentSelectedDataSegment;
            //     let keys = dataGrid.getSelectedRowKeys();

            //     if ( keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {})) ) {
            //         e.component.selectRowsByIndexes([0]);
            //         let rowData = e.component.getSelectedRowsData()[0];
            //         if (rowData) {
            //             this.domain.currentRecordIndex = 0;
            //             this.domain.currentSelectedDataSegment = rowData;
            //             let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
            //             let segmentType = segmentTypeList.find( x => x.id === rowData.elementType );
            //             this.domain.elementType = segmentType ? segmentType.name : rowData.elementType;
            //             this.domain.label = rowData.label;
            //         }
            //     } else if ( lastSelectedRow ) {
            //         this.changeSelectedRow();
            //     }

            //     this.mapSource.filter(filter ? filter : null);
            //     this.mapSource.sort(sortOptions ? sortOptions : null);

            //     this.domain.originalGridData = (this.mapSource.store() as any)._array;

            //     let self_ = this;
            //     if (filter || sortOptions) {
            //         self_.mapSource.load().then(function (items) {
            //             $log.info('filtered datasource', items);
            //             self_.domain.originalGridData = items;
            //             if (!self_.domain.firstLoad) {
            //                 self_.domain.currentRecordIndex = 0;
            //                 self_.setRecord(( self_.domain.originalGridData[self_.domain.currentRecordIndex]));
            //                 self_.changeSelectedRow();
            //             } else {
            //                 self_.domain.firstLoad = false;
            //             }
            //         });
            //     }
            // }
        };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
		gridConfig.onSelectionChanged = (e) => {
            if(this.isGridContentReadyExecuted) {
                superOnSelectionChanged(e);
            }
		}

        const superOnRowClick = gridConfig.onRowClick;
        gridConfig.onRowClick = (e) => {
             superOnRowClick(e);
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
        gridConfig.stateStoring = this.dataSegmentGridHelper.initGridStateStoring(this.domain.getGridSetting);
        gridConfig.toolbar = this.dataSegmentGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow(shouldUpdateDataGrid: boolean = false): void {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        if (dataGrid && shouldUpdateDataGrid) {
            dataGrid.selectRows([this.domain.currentSelectedDataSegment], false);
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
    
    }

        scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number): void {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            let gridPageIndex = dataGrid.pageIndex();
            if (pageIndex != gridPageIndex && pageIndex != (gridPageIndex + 1)) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    prepareDefaultQueryParams() {
        const params = [
            "",                     // segmentName: empty string default
            "",                     // segmentTypeId: empty string default  
            undefined,              // appliesToOperation: undefined default
            undefined,              // appliesToAM: undefined default
            undefined,              // appliesToDM: undefined default
            undefined,              // appliesToGT: undefined default
            undefined,              // appliesToSN: undefined default
            undefined,              // appliesToCA: undefined default
            undefined,              // appliesToNC: undefined default
            undefined,              // appliesToRI: undefined default
            undefined,              // appliesToIP: undefined default
            undefined,              // appliesToCH: undefined default
            undefined,              // appliesToSR: undefined default
            undefined,              // appliesToAPQ: undefined default
            undefined,              // appliesToRSK: undefined default
            undefined,              // appliesToFME: undefined default
            undefined,              // appliesToCM: undefined default
            undefined,              // appliesToFleetManagement: undefined default
            "",                     // dataCaptureLevel: empty string default
            true                    // skipNavigation: true to avoid calling navToList()
        ];
        return params;
    }

    performOpenQuery() {
        const params = this.prepareDefaultQueryParams();
        this.domain.queryParams = params;
        super.loadDataSegmentList(params);
    }
}
