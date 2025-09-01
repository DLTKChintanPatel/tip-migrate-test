// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { CustomElementDTOExtendedType, DataSegmentDomain } from '../dataSegment.domain';
import { DataSegmentService } from '../dataSegment.service';
import { DataSegmentCommonController } from '../dataSegmentCommon.controller';
import { DataSegmentListService } from './dataSegmentList.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'data-segment-list',
    templateUrl: './dataSegmentList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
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

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(datasegmentdomain: DataSegmentDomain, dataSegmentListService: DataSegmentListService, datasegmentservice: DataSegmentService, tipSharedService: TipSharedService, private router: Router) {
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
            this.vari = this.dataSegmentListService.angularDataService.returnLanguage();
            this.dataSegmentListGridConfig = this.getListGridConfig();
            this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        });
        this.subscribeToEventQueueService(this.domain, 'SEGMENT_RECORD_CHANGED', ()=>{
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_SEGMENT', ()=>{
            this.router.navigate([this.navigationService.getRouteForState('app.datasegment.datasegmentdetail')]), { queryParams: { 'initNew': true } });
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.dataSegmentGridHelper = new GridHelper(
            this.angularDataService,
            this.dataSegmentListGridContainer,
            this.dataSegmentListGenericName,
            this.dataGrid.getGridInstance()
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
        if (this.domain.dataSegmentGridData) {
            this.dataSegmentGridData = this.domain.dataSegmentGridData;
        } else {
            this.dataSegmentGridData = [];
        }
        // this.dataSegmentListGridConfig = this.getListGridConfig();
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
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            if (this.domain && this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length>0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);

                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = this.domain.currentSelectedDataSegment;
                let keys = dataGrid.getSelectedRowKeys();

                if ( keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {})) ) {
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
                        // TODO: Fix hlog usage - $log.info('filtered datasource', items);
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
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            GridHelper.scrollToSelectedListRowStandard(this.dataGrid.getGridInstance());
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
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
    setRecord(arg0?: any, parentScope?: any) {
        //throw new Error('Method not implemented.');
        /**
         *! this function was not implemented on dataSegment.controller.js
         */
        // TODO: Fix hlog usage - $log.warn('setRecord');
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedDataSegment], false);
    }
}
