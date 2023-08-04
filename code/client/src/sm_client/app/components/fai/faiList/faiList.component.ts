'use strict';
import $log from 'hlog';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { FaiCommonController } from '../faiCommon.controller';
import { FaiService } from '../fai.service';
import { FaiDomain } from '../fai.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import DataSource from 'devextreme/data/data_source';
import { FaiListService } from './faiList.service';
import { GridComponent, gridDoubleClick } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { FaiDTO } from './../../../common/dataservice/dto/faiDTO.model';

@Component({
    selector: 'fai-list',
	templateUrl: './faiList.html'
})

export class FaiListComponent extends FaiCommonController implements OnInit, OnDestroy, AfterViewInit {
    faiListGridHelper: GridHelper;
    gridListConfig: TipGridConfig<FaiDTO>; 
    gridContainer: string;
    faiListGridName: string;
    
    @ViewChild(GridComponent) faiListGrid: GridComponent;

    constructor(public faiListService: FaiListService, 
            public domain: FaiDomain, 
            public faiService: FaiService,
            public tipSharedService: TipSharedService,
            public notificationService: NotificationService) {
        super('faiList', faiService, domain, tipSharedService, notificationService);

        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FAI_LIST_GRID_CONTAINER;
        this.faiListGridName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FAI_LIST_GRID_GENERIC_NAME;

        this.domain.mapSource = new DataSource({
            "store":    this.domain.faiListData,
            "paginate": false
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "FAI_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.activate();
    }

    activate () {
        super.activate();
        this.faiListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.faiListGridName, this.faiListGrid.getGridInstance());
        this.gridListConfig = this.getListGridConfig();
    }

    getListGridConfig (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.faiListService.getFaiListColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = this.faiListGrid.getGridInstance();

            if (this.domain.faiListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.getSelectedListRow();
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || Object.keys(lastSelectedRow).length === 0)) {
                    this.domain.faiListIdx = 0;
                    e.component.selectRowsByIndexes( [ 0 ] );
                    if ( e.component.getSelectedRowsData()[0] ) {
                        this.domain.setSelectedListRow( e.component.getSelectedRowsData()[0] );
                        this.domain.faiListIdx = 0;
                        this.domain.selectedRow = e.component.getSelectedRowsData()[0];
                        this.setCurrentRecordFromSelected();
                    }
                } else if ( lastSelectedRow ) {
                    this.domain.faiListIdx = e.component.getRowIndexByKey( lastSelectedRow );
                    e.component.selectRowsByIndexes( [ this.domain.faiListIdx ] );
                }

                this.domain.mapSource.filter( filter ? filter : null );
                this.domain.mapSource.sort( sortOptions ? sortOptions : null );

                this.domain.setCurrentGridResults((this.domain.mapSource.store() as any)._array);

                if ( filter || sortOptions ) {
                    this.domain.mapSource.load()
                        .then(( items ) => {
                            $log.info( 'My filtered datasource', items );
                            this.domain.setCurrentGridResults( items );
                            this.changeSelectedRow();
                        } );
                } else {
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.faiListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.faiListGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (gridDoubleClick(e)) {
                    this.tipSharedService.uiRouter.stateService.go( 'app.fai.faiinspect' );
                } else {
                    this.domain.selectedRow = e.key;
                    this.domain.faiListIdx = e.component.getRowIndexByKey( e.key );
                    this.setCurrentRecordFromSelected();
                }
            }
        };        

        return gridConfig;
    }

    changeSelectedRow () {
        $log.info( "changeSelectedRow: ", this.domain.selectedRow );
        let dataGrid = this.faiListGrid.getGridInstance();
        dataGrid.selectRows( [this.domain.selectedRow], false );
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.selectedRow);
    }
}