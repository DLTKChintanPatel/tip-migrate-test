'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal, computed, ChangeDetectorRef} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {WorkOrderTypeDomain} from "../workOrderType.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeCommonController} from "../workOrderTypeCommon.controller";
import {WorkOrderTypeListService} from "./workOrderTypeList.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'work-order-type-list',
    templateUrl: './workOrderTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class WorkOrderTypeList extends WorkOrderTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    // Signal-based ViewChild
    dataGrid = viewChild(GridComponent);

    // Signal properties
    workOrderTypeGridHelper = signal<GridHelper>(null);
    workOrderTypeGridData = signal<any[]>([]);

    // Computed properties
    gridListConfig = computed<TipGridConfig<any>>(() => {
        const helper = this.workOrderTypeGridHelper();
        if (!helper) {
            return null;
        }
        return this.getListGridConfigs();
    });

    // Non-signal properties
    workOrderTypeListService: WorkOrderTypeListService;
    angularDataService: AngularDataService;
    domain: WorkOrderTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    gridContainerGenericName: string;
    gridListContainer: string;
    workOrderTypeGridDataSource: TipGridDataSource<any>;

    constructor(workOrderTypeListService: WorkOrderTypeListService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService, protected router: Router,
                private readonly cdr: ChangeDetectorRef) {
        super("workOrderTypeList", angularDataService, navigationService, workOrderTypeDomain,  messageDialogBoxService, tipSharedService, router);

        this.workOrderTypeListService = workOrderTypeListService;
        this.angularDataService = angularDataService;
        this.domain = workOrderTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.WORK_ORDER_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.WORK_ORDER_TYPE_LIST_GRID_GENERIC_NAME;
    }

    ngOnInit() {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        });
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    ngAfterViewInit() {
        const gridComp = this.dataGrid();
        if (gridComp) {
            this.domain.dataGrid = gridComp;
            this.workOrderTypeGridHelper.set(
                new GridHelper(this.angularDataService, this.gridListContainer, this.gridContainerGenericName, gridComp.getGridInstance())
            );
            this.workOrderTypeGridDataSource = new TipGridDataSource(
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
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.workOrderTypeGridData.set(this.domain.originalGridData);
        } else {
            this.domain.originalGridData = [];
            this.workOrderTypeGridData.set([]);
        }
        this.cdr.markForCheck();
    }

    updateGridRow() {
        const gridComp = this.dataGrid();
        if (gridComp) {
            let dataGrid = gridComp.getGridInstance();
            dataGrid.selectRows([this.domain.currentSelectedRecord], false);
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        }
    }

    getListGridConfigs () {
        const helper = this.workOrderTypeGridHelper();
        if (!helper) {
            return null;
        }

        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer) //Load default config from Grid Component
        gridConfig.columns = this.workOrderTypeListService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            mode: "row",
            allowUpdating: false
        };
        gridConfig.paging = {
            enabled: true,
            pageSize: 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.workOrderTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.workOrderTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.workOrderTypeGridDataSource.storeState(e.component, this.domain.setWorkOrderTypeGridState.bind(this.domain));
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
                this.cdr.markForCheck();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                    this.cdr.markForCheck();
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = helper.initGridStateStoring(this.domain.getWorkOrderTypeGridState());
        gridConfig.toolbar = helper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

}
