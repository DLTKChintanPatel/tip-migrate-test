import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { IpCommonCriteriaListService } from "./ipCommonCriterialist.service";
import { IpCommonCriteriaController } from "../ipCommonCriteriaController";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
// TODO: Fix hlog import - import $log from "hlog";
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
    ]
})
export class IpCommonCriterialist extends IpCommonCriteriaController implements OnInit, OnDestroy {

    gridListHelper: GridHelper;
    gridListConfig:  TipGridConfig<any>;
    ipCommonCriteriaListService: IpCommonCriteriaListService;
    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    ipCommonCriteriaList: any[];
    firstLoad: boolean;
    repaintGrid: boolean;
    ipCommonCriteriaListGridContainer: string;
    ipCommonCriteriaListGenericName: string;
    qyeryButton: boolean;
    critRowData: any;
    mapSource: any;
    gridDataSource: TipGridDataSource<IpCommCritMod>;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(ipCommonCriterialistService: IpCommonCriteriaListService, angularDataService: AngularDataService, navigationService: NavigationService, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService, private router: Router) {
        super("ipCommonCriteriaList", angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService); 

        this.ipCommonCriteriaDomain =  ipCommonCriteriaDomain;
        this.ipCommonCriteriaListService = ipCommonCriterialistService;

        this.ipCommonCriteriaListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.ipCommonCriteriaListGenericName =GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_LIST_GENERIC_NAME;
        
        this.ipCommonCriteriaList = [];
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.ipCommonCriteriaDomain.deleteDisable = true;
        if (this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != "E") {
            this.ipCommonCriteriaDomain.createNewDisable = true;
            this.ipCommonCriteriaDomain.deleteDisable = true;
        } else {
            this.ipCommonCriteriaDomain.createNewDisable = false;
            if (!this.objectIsEmpty(this.ipCommonCriteriaDomain.selectedListRow)) {
                this.ipCommonCriteriaDomain.deleteDisable = false;
            }
        }
        this.ipCommonCriteriaDomain.saveDataDisable = true;
        this.updateButtons();
        this.loadListData();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain, 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.changeSelectedRow();
        })
    }

    ngAfterViewInit(): void {
        this.gridListHelper = new GridHelper(this.angularDataService, this.ipCommonCriteriaListGridContainer, this.ipCommonCriteriaListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.ipCommonCriteriaDomain.getOriginalGridResults.bind(this.ipCommonCriteriaDomain),
            this.ipCommonCriteriaDomain.getCurrentGridResults.bind(this.ipCommonCriteriaDomain),
            this.ipCommonCriteriaDomain.getSelectedListRow.bind(this.ipCommonCriteriaDomain),
            this.ipCommonCriteriaDomain.getSelectedRowIndex.bind(this.ipCommonCriteriaDomain),
            this.ipCommonCriteriaDomain.setCurrentGridResults.bind(this.ipCommonCriteriaDomain),
            this.ipCommonCriteriaDomain.setSelectedListRow.bind(this.ipCommonCriteriaDomain),
            this.ipCommonCriteriaDomain.setSelectedRowIndex.bind(this.ipCommonCriteriaDomain),
        );
        this.gridListConfig = this.getListGridConfig();
        this.ipCommonCriteriaList = this.ipCommonCriteriaDomain.criteriaGridData ? this.ipCommonCriteriaDomain.criteriaGridData : [];
        this.gridDataSource.refreshMapSource();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadListData () {

        this.ipCommonCriteriaList = this.ipCommonCriteriaDomain.criteriaGridData ? this.ipCommonCriteriaDomain.criteriaGridData : [];

        if ( this.ipCommonCriteriaDomain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.ipCommonCriteriaDomain.newQueryExecuted = false;
            this.ipCommonCriteriaDomain.currentRecordIndex = 0;
        }
        if (!this.ipCommonCriteriaList || this.ipCommonCriteriaList.length == 0) {
            this.ipCommonCriteriaDomain.deleteDisable = true;
        }
    }

    getListGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipCommonCriteriaListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipCommonCriteriaListService.getListGridColumns( this.vari[0] );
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
                    this.router.navigate([this.navigationService.getRouteForState('app.ipcommoncriteria.ipcommoncriteriadetail')]));
                } else {
                    this.ipCommonCriteriaDomain.currentCritRecordIndex = this.ipCommonCriteriaDomain.currentGridResults.findIndex((obj) => {
                        return obj.ipCommCritPk === e.data.ipCommCritPk;
                    });
                    this.ipCommonCriteriaDomain.selectedListRow = this.ipCommonCriteriaDomain.currentGridResults[this.ipCommonCriteriaDomain.currentCritRecordIndex];
                    this.setScreenDisables();
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.onRowPrepared = (e) => {
            $(e.rowElement).attr({ 'data-row-index': e.rowIndex + 1 });
        };

        gridConfig.stateStoring = this.gridListHelper.initGridStateStoring(this.ipCommonCriteriaDomain.getGridSetting());
        gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns);
    
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        let key = { 'ipCommCritPk': this.ipCommonCriteriaDomain.selectedListRow.ipCommCritPk, 'businessUnit': this.ipCommonCriteriaDomain.selectedListRow.businessUnit };
        dataGrid.selectRows([ key ], false);
        //GridHelper.scrollToSelectedListRowStandard(dataGrid);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.ipCommonCriteriaDomain.currentCritRecordIndex,this.ipCommonCriteriaDomain.selectedListRow); // Updated
        this.updateHeaderInfo( this.ipCommonCriteriaDomain.selectedListRow );
    }
    
    changeSelectedRowAndSetRecord() {
        this.changeSelectedRow();
        this.setRecord(this.ipCommonCriteriaDomain.selectedListRow);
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
