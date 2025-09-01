'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { BinLocationCommonController } from '../binLocationCommon.controller';
import {  Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BinLocationListService } from './binLocationList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BinLocationDomain } from '../binLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GBinLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gBinLocationCodes.model';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'bin-location-list',
	templateUrl: './binLocationList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})

export class BinLocationList extends BinLocationCommonController implements OnInit, OnDestroy {
    binLocationListService: BinLocationListService;
    binLocationGridContainer: string;
    binLocationListGridGenericName: string;
    binLocationListGridData: GBinLocationCodes[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    binLocationGridConfig: TipGridConfig<any>;
    binLocationGridHelper: GridHelper;
    domain: BinLocationDomain;
    binLocationGridDataSource: any;

    constructor(binLocationListService: BinLocationListService, angularDataService: AngularDataService, binLocationDomain: BinLocationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("binLocationList", angularDataService, navigationService, binLocationDomain, tipSharedService);
        
        this.binLocationListService = binLocationListService;
        this.domain = binLocationDomain;

        this.binLocationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.BIN_LOCATION_LIST_GRID_CONTAINER;
        this.binLocationListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.BIN_LOCATION_LIST_GRID_GENERIC_NAME;

        this.binLocationListGridData = [];
        
        this.domain.createMapSource();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
             this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeSelectedRow();
       });
             
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.binLocationGridHelper = new GridHelper(this.angularDataService, this.binLocationGridContainer, this.binLocationListGridGenericName, this.dataGrid.getGridInstance());
        this.binLocationGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.binLocationGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.binLocationGridContainer);
        gridConfig.columns = self.binLocationListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.binLocationGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.binLocationGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.binLocationGridDataSource.storeState(e.component, this.domain.setbinLocationGridState.bind(this.domain));
            this.setAccess();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.binlocation.binlocationformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.binLocationGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.binLocationGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }

}

