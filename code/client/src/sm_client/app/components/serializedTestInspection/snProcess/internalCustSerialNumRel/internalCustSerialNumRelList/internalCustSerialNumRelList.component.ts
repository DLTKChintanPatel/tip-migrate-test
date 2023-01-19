// LINT_TAG D4D5D92C59649C07D59230F41BB52CFE339F6A49E3CB9A1E5CFE40136E785797
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

import {  gridDoubleClick} from '../../../../grid/grid.controller';
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {InternalCustSerialNumRelDomain} from "../internalCustSerialNumRel.domain";
import {InternalCustSerialNumRelListService} from "./internalCustSerialNumRelList.service";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import BaseComponentController from "../../../../baseComponent.controller";
import {GridHelper} from "../../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../../tipBasicComponents/grid/gridDataSource.util";
import {GridComponent} from "../../../../tipBasicComponents/grid/grid.component";
import {TipGridConfig} from "../../../../tipBasicComponents/grid/grid.types";
import {InternalCustSerialNumRelQueryResponseObj} from "../../../../../common/dataservice/dto/internalCustSerialNumRelQueryResponseObj.model";
import {InternalCustSerialNumRelCommonController} from "../internalCustSerialNumRelCommonController";
@Component({
    selector: 'internal-cust-serial-num-rel-list',
    templateUrl: './internalCustSerialNumRelList.html'
})
export  class InternalCustSerialNumRelList extends InternalCustSerialNumRelCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: InternalCustSerialNumRelDomain;
    internalCustSerialNumRelListService: InternalCustSerialNumRelListService;
    gridCanEdit: boolean;
    qyeryButton: boolean;
    repaintGrid: boolean;
    firstLoad: boolean;
    multipleSelection: boolean;
    internalCustSerialNumRelListGenericName: string;
    internalCustSerialNumRelListGridContainer: string;
    sortOptions: any;
    filter: any;
    internalCustSerialNumRelListGridConfig: TipGridConfig<any>;
    internalCustSerialNumRelGridDataSource: TipGridDataSource<any>;
    internalCustSerialNumRelGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(internalCustSerialNumRelListService: InternalCustSerialNumRelListService,internalcustserialnumreldomain: InternalCustSerialNumRelDomain,public tipSharedService: TipSharedService) {
        super('internalCustSerialNumRelList', tipSharedService.tipHelpModalService.dataService, tipSharedService.uiRouter, internalcustserialnumreldomain, tipSharedService);

        this.domain = internalcustserialnumreldomain;
        this.internalCustSerialNumRelListService = internalCustSerialNumRelListService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;
        this.internalCustSerialNumRelListGridContainer = this.enums.INTERNAL_CUST_SN_REL_LIST_GRID_CONTAINER;
        this.internalCustSerialNumRelListGenericName = this.enums.INTERNAL_CUST_SN_REL_LIST_GENERIC_NAME;
        this.filter = null;
        this.sortOptions = null;
        // if ( this.vari ) {
        //     this.internalCustSerialNumRelListGridConfig = this.listGetGridConfig( this );
        // } else {
        //     $scope.$on( 'LANGUAGE_READY', function () {
        //         this.internalCustSerialNumRelListGridConfig = this.listGetGridConfig( this );
        //     } );
        // }

        this.loadListData();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", (event) => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.internalCustSerialNumRelGridHelper = new GridHelper(this.dataService,this.internalCustSerialNumRelListGridContainer, this.internalCustSerialNumRelListGenericName, this.dataGrid.getGridInstance());
        this.internalCustSerialNumRelGridDataSource = new TipGridDataSource(
            this.domain.setOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentSelectedIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentSelectedIndex.bind(this.domain)
        );
        this.internalCustSerialNumRelListGridConfig = this.listGetGridConfig();
    }

    loadListData() {
        // if (!this.domain.serialNumAssignmentsGridData) {
        //     this.domain.serialNumAssignmentsGridData = [];
        // }
        //let this = this;
        // this.mapSource = new DevExpress.data.DataSource( {
        //     "store":    this.domain.internalCustSerialNumRelGridData.slice(),
        //     "paginate": false
        // } );
       // this.domain.setCurrentGridResults(this.mapSource.store()._array.slice());
        this.firstLoad = true;
        this.sortOptions = null;
        this.filter = null;
    }

    listGetGridConfig ( this ) {
        let gridConfig = GridComponent.getGridDefaultConfig<InternalCustSerialNumRelQueryResponseObj>(this.internalCustSerialNumRelListGridContainer);
        gridConfig.columns = this.internalCustSerialNumRelListService.getListGridColumns( this.vari[0], this.domain.snPwadmin.allowSecControlData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 7
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            $log.info( 'onContentReady', e );
            superOnContentReady(e);

            // if (this.domain.internalCustSerialNumRelGridData && this.domain.internalCustSerialNumRelGridData.length > 0) {
            //     if (this.firstLoad) {
            //         this.firstLoad = false;
            //         if (!lodash.isEqual(this.domain.gridSettings, {})) {
            //             this.domain.gridSettings.selectedRowKeys = [];
            //             e.component.state(this.domain.gridSettings);
            //         }
            //         let selectedKeys = e.component.getSelectedRowKeys();
            //         if (selectedKeys.length == 0 && this.domain.selectedListRow == null) {
            //             this.domain.setSelectedListRow(this.domain.currentGridResults[0]);
            //         }
            //         this.domain.currentInternalCustSerialNumRelRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
            //         if (this.domain.currentInternalCustSerialNumRelRecordIndex >= 0) {
            //             this.changeSelectedRow();
            //         }
            //     }
            //
            //     let newFilter = e.component.getCombinedFilter();
            //     let newSortOptions = getAllSortOptions(e.component);
            //
            //     let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);
            //
            //     if (isFilterOrSortChanged) {
            //         this.filter = newFilter;
            //         this.sortOptions = newSortOptions;
            //         this.mapSource.filter(this.filter ? this.filter : null);
            //         this.mapSource.sort(this.sortOptions ? this.sortOptions : null);
            //
            //         this.domain.setCurrentGridResults(this.mapSource.store()._array.slice());
            //
            //         if (this.filter || this.sortOptions) {
            //             this.mapSource.load().done((items) => {
            //                 $log.info('My filtered datasource', items);
            //                 this.domain.setCurrentGridResults(items);
            //                 this.setRecordAfterSortOrFilterChanged();
            //             });
            //         } else {
            //             this.setRecordAfterSortOrFilterChanged();
            //         }
            //     }
            // }
            // this.domain.gridSettings = e.component.state();


            this.internalCustSerialNumRelGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.internalCustSerialNumRelGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentInternalCustSerialNumRelRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex];
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
                    this.changeSelectedRow();
                }
            }
        };
        // gridConfig.onRowRemoving = ( e ) => {
        //     $log.info( 'onRowRemoving', e );
        // };
        // gridConfig.onInitNewRow = ( e ) => {
        //     $log.info( 'onInitNewRow', e );
        // };
        // gridConfig.stateStoring = initGridStateStoring( this, this.internalCustSerialNumRelListGridContainer, this.internalCustSerialNumRelListGenericName );
        // gridConfig.onToolbarPreparing = ( e ) => {
        //     getToolBarConfig( e, this, this.internalCustSerialNumRelListGridContainer, this.internalCustSerialNumRelListGenericName,
        //         this.gridConfigList, this.vari[0], this.qyeryButton, gridConfig.columns );
        // };

        gridConfig.stateStoring = this.internalCustSerialNumRelGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.internalCustSerialNumRelGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows( [this.domain.selectedListRow], false ).then(()=>{
            GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.selectedListRow);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentInternalCustSerialNumRelRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentInternalCustSerialNumRelRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentInternalCustSerialNumRelRecordIndex = 0;
                this.domain.setSelectedListRow(this.domain.currentGridResults[0]);
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentInternalCustSerialNumRelRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    navigateToDetailPage() {
        this.tipSharedService.uiRouter.stateService.go( 'app.internalcustserialnumrel.internalcustserialnumrelformview' );
    }

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if (this.domain.dataChanged && !super.getGoingToState().includes("internalcustserialnumrel") ) {
    //                 event.preventDefault();
    //                 this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 angular.element( '#internalCustSerialNumRelListWarningModal' ).modal( 'show' );
    //             }
    //             doLogout = false;
    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup("unloadHandler");
    //             break;
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }


}

