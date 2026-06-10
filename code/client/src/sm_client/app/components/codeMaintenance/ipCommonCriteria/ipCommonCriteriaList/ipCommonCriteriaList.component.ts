import { Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectionStrategy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { IpCommonCriteriaListService } from "./ipCommonCriteriaList.service";
import { IpCommonCriteriaController } from "../ipCommonCriteriaController";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { IpCommonCriteriaService } from "../ipCommonCriteria.service";
import { TipGridDataSource } from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import { IpCommCritMod, IpCommonCriteriaDomain } from "../ipCommonCriteria.domain";

@Component({
	selector: 'ip-common-criteria-list',
    templateUrl: './ipCommonCriteriaList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IpCommonCriterialist extends IpCommonCriteriaController implements OnInit, OnDestroy {

    // Signals for template-bound properties (passed to child components)
    readonly gridListHelper = signal<GridHelper>(null);
    readonly gridListConfig = signal<TipGridConfig<any>>(null);
    readonly ipCommonCriteriaList = signal<any[]>([]);
    readonly ipCommonCriteriaListGridContainer = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER);
    readonly ipCommonCriteriaListGenericName = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_LIST_GENERIC_NAME);

    // Non-reactive internal state properties
    ipCommonCriteriaListService: IpCommonCriteriaListService;
    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    firstLoad: boolean;
    repaintGrid: boolean;
    qyeryButton: boolean;
    critRowData: any;
    mapSource: any;
    gridDataSource: TipGridDataSource<IpCommCritMod>;

    // ViewChild as signal
    dataGrid = viewChild<GridComponent>(GridComponent);

    constructor(ipCommonCriterialistService: IpCommonCriteriaListService, angularDataService: AngularDataService, navigationService: NavigationService, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService, router: Router) {
        super("ipCommonCriteriaList", angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService, router);

        this.ipCommonCriteriaDomain =  ipCommonCriteriaDomain;
        this.ipCommonCriteriaListService = ipCommonCriterialistService;

        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.ipCommonCriteriaDomain.setDeleteDisable(true);
        if (this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != "E") {
            this.ipCommonCriteriaDomain.setCreateNewDisable(true);
            this.ipCommonCriteriaDomain.setDeleteDisable(true);
        } else {
            this.ipCommonCriteriaDomain.setCreateNewDisable(false);
            if (!this.objectIsEmpty(this.ipCommonCriteriaDomain.getSelectedListRow())) {
                this.ipCommonCriteriaDomain.setDeleteDisable(false);
            }
        }
        this.ipCommonCriteriaDomain.setSaveDataDisable(true);
        this.updateButtons();
        this.loadListData();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain, 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.loadListData();
            this.changeSelectedRow();
        })
    }

    ngAfterViewInit(): void {
        const dataGridInstance = this.dataGrid();
        if (dataGridInstance) {
            this.gridListHelper.set(new GridHelper(this.angularDataService, this.ipCommonCriteriaListGridContainer(), this.ipCommonCriteriaListGenericName(), dataGridInstance.getGridInstance()));
            this.gridDataSource = new TipGridDataSource(
                this.ipCommonCriteriaDomain.getOriginalGridResults.bind(this.ipCommonCriteriaDomain),
                this.ipCommonCriteriaDomain.getCurrentGridResults.bind(this.ipCommonCriteriaDomain),
                this.ipCommonCriteriaDomain.getSelectedListRow.bind(this.ipCommonCriteriaDomain),
                this.ipCommonCriteriaDomain.getSelectedRowIndex.bind(this.ipCommonCriteriaDomain),
                this.ipCommonCriteriaDomain.setCurrentGridResults.bind(this.ipCommonCriteriaDomain),
                this.ipCommonCriteriaDomain.setSelectedListRow.bind(this.ipCommonCriteriaDomain),
                this.ipCommonCriteriaDomain.setSelectedRowIndex.bind(this.ipCommonCriteriaDomain),
            );
            this.gridListConfig.set(this.getListGridConfig());
            this.ipCommonCriteriaList.set(this.ipCommonCriteriaDomain.getCriteriaGridData() ? this.ipCommonCriteriaDomain.getCriteriaGridData() : []);
            this.gridDataSource.refreshMapSource();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadListData () {

        this.ipCommonCriteriaList.set(this.ipCommonCriteriaDomain.getCriteriaGridData() ? this.ipCommonCriteriaDomain.getCriteriaGridData() : []);

        if ( this.ipCommonCriteriaDomain.getNewQueryExecuted() ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.ipCommonCriteriaDomain.setNewQueryExecuted(false);
            this.ipCommonCriteriaDomain.setCurrentRecordIndex(0);
        }
        const list = this.ipCommonCriteriaList();
        if (!list || list.length == 0) {
            this.ipCommonCriteriaDomain.setDeleteDisable(true);
        }
    }

    getListGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipCommonCriteriaListGridContainer()); //Load default config from Grid Component
        gridConfig.columns = this.ipCommonCriteriaListService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.height = 500;
        gridConfig.keyExpr = [ 'ipCommCritPk', 'businessUnit' ]; // to do
        // gridConfig.focusedRowEnabled = true;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady( e );

            this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
               changeRecordSelection: this.changeSelectedRowAndSetRecord.bind(this)
            });
            e.component.endUpdate();
            // if ( this.repaintGrid ) { // grid isn't always loading showing all data
            //     this.repaintGrid = false;
            //     dataGrid.repaint();
            // }
            this.gridDataSource.storeState(e.component, this.ipCommonCriteriaDomain.setGridSetting.bind(this.ipCommonCriteriaDomain));
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigate(['/app/ipcommoncriteria/ipcommoncriteriadetail'], {});
                } else {
                    const currentIndex = this.ipCommonCriteriaDomain.getCurrentGridResults().findIndex((obj) => {
                        return obj.ipCommCritPk === e.data.ipCommCritPk;
                    });
                    this.ipCommonCriteriaDomain.setCurrentCritRecordIndex(currentIndex);
                    this.ipCommonCriteriaDomain.setSelectedListRow(this.ipCommonCriteriaDomain.getCurrentGridResults()[currentIndex]);
                    this.setScreenDisables();
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.onRowPrepared = (e) => {
            $(e.rowElement).attr({ 'data-row-index': e.rowIndex + 1 });
        };

        const helper = this.gridListHelper();
        if (helper) {
            gridConfig.stateStoring = helper.initGridStateStoring(this.ipCommonCriteriaDomain.getGridSetting());
            gridConfig.toolbar = helper.getToolBarConfig(gridConfig.columns);
        }

        return gridConfig;
    }

    changeSelectedRow() {
        const dataGridComponent = this.dataGrid();
        if (dataGridComponent) {
            let dataGrid = dataGridComponent.getGridInstance();
            const selectedRow = this.ipCommonCriteriaDomain.getSelectedListRow();
            let key = { 'ipCommCritPk': selectedRow.ipCommCritPk, 'businessUnit': selectedRow.businessUnit };
            dataGrid.selectRows([ key ], false);
            //GridHelper.scrollToSelectedListRowStandard(dataGrid);
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.ipCommonCriteriaDomain.getCurrentCritRecordIndex(), selectedRow); // Updated
            this.updateHeaderInfo( selectedRow );
        }
    }
    
    changeSelectedRowAndSetRecord() {
        this.changeSelectedRow();
        this.setRecord(this.ipCommonCriteriaDomain.getSelectedListRow());
    }

    // changeSelectedRow () {
    //     let dataGrid = getGridInstance( this.ipCommonCriteriaListGridContainer );
    //     // dataGrid.selectRows( this.ipcommoncriteriadomain.selectedListRow, false );
    //     let key = [ this.ipcommoncriteriadomain.selectedListRow.ipCommCritPk, this.ipcommoncriteriadomain.selectedListRow.businessUnit ];
    //     dataGrid.selectRows([ key ], false);
    //     // this.scrollToSelectedListRow( this.ipcommoncriteriadomain.currentCritRecordIndex );
    //     this.ipcommoncriteriadomain.currentCritRecordIndex = this.ipcommoncriteriadomain.currentGridResults
    //         .findIndex( record => record.ipCommCritPk === key[0] && record.businessUnit === key[1] );

    //     dataGrid.option("focusedRowIndex", this.ipcommoncriteriadomain.currentCritRecordIndex );
    //     this.updateHeaderInfo( this.ipcommoncriteriadomain.selectedListRow );
    // }
}
