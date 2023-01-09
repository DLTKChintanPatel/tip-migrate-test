import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { IpCommonCriteriaListService } from "./ipCommonCriterialist.service";
import { IpCommonCriteriaController } from "../ipCommonCriteriaController";
import { GridComponent, gridDoubleClick } from "../../../tipBasicComponents/grid/grid.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import $log from 'hlog';
import lodash from "lodash";
import DataSource from "devextreme/data/data_source";
import { IpCommonCriteriaDomain } from "../ipCommonCriteria.domain";
import { IpCommonCriteriaService } from "../ipCommonCriteria.service";


@Component({
	selector: 'ip-common-criteria-list',
    templateUrl: './ipCommonCriteriaList.html'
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

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(ipCommonCriterialistService: IpCommonCriteriaListService, dataService: DataService,
        uiRouter: UIRouter, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService) {
        super("ipCommonCriteriaList", dataService, uiRouter, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService); 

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
        this.gridListHelper = new GridHelper(this.dataService, this.ipCommonCriteriaListGridContainer, this.ipCommonCriteriaListGenericName, this.dataGrid.getGridInstance());
        this.gridListConfig = this.getListGridConfig();
        this.ipCommonCriteriaList = this.ipCommonCriteriaDomain.criteriaGridData ? this.ipCommonCriteriaDomain.criteriaGridData : [];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadListData () {

        this.mapSource = new DataSource( {
            "store":    this.ipCommonCriteriaList,
            "paginate": false
        } );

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

    // getListGridConfig() {
    //     let gridConfig = GridComponent.getGridDefaultConfig(this.ipCommonCriteriaListGridContainer);
    //     gridConfig.columns = this.ipCommonCriteriaListService.getListGridColumns(this.vari[0]);
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.editing = {
    //         "mode":          'cell',
    //         "allowUpdating": true,
    //     };
    //     gridConfig.scrolling = {
    //         "mode": 'standard',
    //         "showScrollbar": 'always',
    //         "useNative": false,
    //         "scrollByContent": true,
    //         "scrollByThumb": true
    //     };

    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         // $log.info('onContentReady', e);
    //         superOnContentReady(e);
    //         let dataGrid = this.dataGrid.getGridInstance();
    //         let keys = e.component.getSelectedRowKeys();
    //         let lastSelectedRow = this.ipCommonCriteriaDomain.getSelectedListRow();

    //         if(keys.length == 0 &&  lodash.isEqual(lastSelectedRow,{})) {
    //             e.component.selectRowsByIndexes([0]);
    //             this.critRowData = e.component.getSelectedRowKeys()[0];
    //             this.ipCommonCriteriaDomain.setSelectedListRow(this.critRowData);
    //             this.ipCommonCriteriaDomain.currentRecordIndex = 0;
    //         }
    //         this.changeSelectedRow();
    //         let filter = dataGrid.getCombinedFilter();
    //             $log.info( 'filter', filter );
    //             let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

    //          if ( filter || sortOptions ) {
    //                 this.mapSource.load()
    //                     .done( items => {
    //                         $log.info( 'My filtered datasource', items );
    //                         this.ipCommonCriteriaDomain.setCurrentGridResults( items );
    //                         if ( !this.firstLoad ) {
    //                             this.ipCommonCriteriaDomain.currentRecordIndex = this.ipCommonCriteriaDomain.currentCritRecordIndex || 0;
    //                             this.setRecord( ( this.ipCommonCriteriaDomain.getCurrentGridResults()[this.ipCommonCriteriaDomain.currentRecordIndex] ));
    //                             this.changeSelectedRow();
                            
    //                         }
    //                     } );
    //             }
            
           
    //     };

    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             if (gridDoubleClick(e)) {
    //                 this.uiRouter.stateService.go('app.codemaintenance.taskcode.taskcodeformview');
    //             } else {
    //                 this.ipCommonCriteriaDomain.currentCritRecordIndex = this.ipCommonCriteriaDomain.currentGridResults.indexOf( e.data );
    //                 this.ipCommonCriteriaDomain.selectedListRow = this.ipCommonCriteriaDomain.currentGridResults[this.ipCommonCriteriaDomain.currentCritRecordIndex];
    //                 this.setScreenDisables();
    //                 this.changeSelectedRow();
    //             }
    //         }
    //     };

    //     gridConfig.stateStoring = this.gridListHelper.initGridStateStoring()
    //     gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns)

    //     return gridConfig;
    // }



    
    getListGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipCommonCriteriaListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipCommonCriteriaListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "infinite"
        };
        gridConfig.height = 500;
        // gridConfig.keyExpr = [ 'ipCommCritPk', 'businessUnit' ]; // to do
        gridConfig.focusedRowEnabled = true;
       

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );

            if ( this.ipCommonCriteriaDomain.criteriaGridData && this.ipCommonCriteriaDomain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                let dataGrid = this.dataGrid.getGridInstance();
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.ipCommonCriteriaDomain.getSelectedListRow();
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lodash.isEqual(lastSelectedRow,{}) ) {
                    e.component.selectRowsByIndexes( [0] );
                    this.critRowData = e.component.getSelectedRowsData()[0];
                    this.ipCommonCriteriaDomain.setSelectedListRow( this.critRowData );
                } else if ( lastSelectedRow ) {
                    this.ipCommonCriteriaDomain.setSelectedListRow( lastSelectedRow );
                }

                this.changeSelectedRow();
                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                // this.ipCommonCriteriaDomain.setCurrentGridResults( this.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            this.ipCommonCriteriaDomain.setCurrentGridResults( items );
                            if ( !this.firstLoad ) {
                                this.ipCommonCriteriaDomain.currentRecordIndex = this.ipCommonCriteriaDomain.currentCritRecordIndex || 0;
                                this.setRecord( ( this.ipCommonCriteriaDomain.getCurrentGridResults()[this.ipCommonCriteriaDomain.currentRecordIndex] ));
                                this.changeSelectedRow();
                            }
                        } );
                }
                // if ( this.repaintGrid ) { // grid isn't always loading showing all data
                //     this.repaintGrid = false;
                //     dataGrid.repaint();
                // }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go('app.ipcommoncriteria.ipcommoncriteriadetail');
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
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.onRowPrepared = (e) => {
            $(e.rowElement).attr({ 'data-row-index': e.rowIndex + 1 });
        };
        gridConfig.stateStoring = this.gridListHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns);
    
        return gridConfig;
    }

    

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.ipCommonCriteriaDomain.selectedListRow as any[], false);
        // GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

}
