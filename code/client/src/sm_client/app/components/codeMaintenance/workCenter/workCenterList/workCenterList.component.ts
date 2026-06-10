'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal, computed, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GWorkCenter } from 'src/sm_client/app/common/dataservice/domain/gWorkCenter.model';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { WorkCenterDomain } from '../workCenter.domain';
import { WorkCenterCommonController } from '../workCenterCommon.controller';
import { WorkCenterListService } from './workCenterList.service';

@Component({
    selector: 'work-center-list',
    templateUrl: './workCenterList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkCenterList extends WorkCenterCommonController implements OnInit, OnDestroy, AfterViewInit {
    // Signal-based ViewChild
    dataGrid = viewChild(GridComponent);

    // Signal properties
    workCenterGridHelper = signal<GridHelper>(null);
    workCenterGridData = signal<GWorkCenter[]>([]);

    // Computed properties
    workCenterGridConfig = computed<TipGridConfig<GWorkCenter>>(() => {
        const helper = this.workCenterGridHelper();
        if (!helper) {
            return null;
        }
        return this.getListGridConfigs();
    });

    // Non-signal properties
    workCenterListService: WorkCenterListService;
    dataSerice: AngularDataService;
    domain: WorkCenterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    workCenterGridDataSource: TipGridDataSource<GWorkCenter>;
    gridListGenericName: string;
    gridListContainer: string;

    constructor(
        workCenterListService: WorkCenterListService,
        angularDataService: AngularDataService,
        workCenterDomain: WorkCenterDomain,
        messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super('workCenterList', angularDataService, navigationService, workCenterDomain, tipSharedService, router);
        this.workCenterListService = workCenterListService;
        this.angularDataService = angularDataService;
        this.domain = workCenterDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.gridListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.WORK_CENTER_LIST_GENERIC_NAME;
        this.gridListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.WORK_CENTER_LIST_GRID_CONTAINER;
    }

    ngAfterViewInit(): void {
        const gridComp = this.dataGrid();
        if (gridComp) {
            this.domain.dataGrid = gridComp;
            this.workCenterGridHelper.set(
                new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, gridComp.getGridInstance())
            );
            this.workCenterGridDataSource = new TipGridDataSource(
                this.domain.getOriginalGridData.bind(this.domain),
                this.domain.getCurrentWorkCenterGridResults.bind(this.domain),
                this.domain.getCurrentSelectedRecord.bind(this.domain),
                this.domain.getCurrentRecordIndex.bind(this.domain),
                this.domain.setCurrentWorkCenterGridResults.bind(this.domain),
                this.domain.setCurrentSelectedRecord.bind(this.domain),
                this.domain.setCurrentRecordIndex.bind(this.domain)
            );

            this.loadData();
        }
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            this.changeSelectedRow();
        });
        
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", (event) => {
            this.changeSelectedRow();
        });
    }
 
    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.workCenterGridData.set(this.domain.originalGridData);
        } else {
            this.workCenterGridData.set([]);
        }
        this.cdr.markForCheck();
    }

    changeSelectedRow() {
        const gridComp = this.dataGrid();
        if (gridComp) {
            let dataGrid = gridComp.getGridInstance();
            dataGrid.selectRows([this.domain.currentSelectedRecord], false);
            GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
        }
    }

    getListGridConfigs () {
        const helper = this.workCenterGridHelper();
        if (!helper) {
            return null;
        }

        let gridConfig = GridComponent.getGridDefaultConfig<GWorkCenter>(this.gridListContainer);
        gridConfig.columns = this.workCenterListService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            this.workCenterGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.workCenterGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.workCenterGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = helper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = helper.getToolBarConfig(gridConfig.columns);

        gridConfig.onSelectionChanged = ( e ) => {
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
                this.cdr.markForCheck();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                    this.cdr.markForCheck();
                }
            }
        };
        return gridConfig;
    }
}