'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FaiCommonController } from '../faiCommon.controller';
import { FaiService } from '../fai.service';
import { FaiDomain } from '../fai.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import DataSource from 'devextreme/data/data_source';
import { FaiListService } from './faiList.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FaiDTO } from 'src/sm_client/app/common/dataservice/dto/faiDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
    selector: 'fai-list',
	templateUrl: './faiList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})

export class FaiListComponent extends FaiCommonController implements OnInit, OnDestroy, AfterViewInit {
    faiListGridHelper: GridHelper;
    gridListConfig: TipGridConfig<FaiDTO>; 
    gridContainer: string;
    faiListGridName: string;
    gridDataSource: TipGridDataSource<FaiDTO>
    
    @ViewChild(GridComponent) faiListGrid: GridComponent;

    constructor(public faiListService: FaiListService, public domain: FaiDomain, public faiService: FaiService, public tipSharedService: TipSharedService, public notificationService: NotificationService, router: Router, public angularDataService: AngularDataService) {
        super('faiList', faiService, domain, tipSharedService, notificationService, router);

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
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
        this.gridDataSource.refreshMapSource();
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
        gridConfig.height = 700;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            if (this.domain.faiListData.length > 0) {
				this.gridDataSource.initializeSelectionOnContentReady(e.component, {
					forceSelection: true,
					changeRecordSelection: this.changeSelectedRow.bind(this),
				})
				this.gridDataSource.applyFilterAndSortingChanges(e.component, {
					changeRecordSelection: this.changeSelectedRow.bind(this),
				});
			}
        };
        gridConfig.stateStoring = this.faiListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.faiListGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.fai.faiinspect')]);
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
        // TODO: Fix hlog usage - $log.info( "changeSelectedRow: ", this.domain.selectedRow );
        let dataGrid = this.faiListGrid.getGridInstance();
        dataGrid.selectRows( [this.domain.selectedRow], false );
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.faiListIdx, this.domain.faiListData);
    }
}// Missing CommonModule export
