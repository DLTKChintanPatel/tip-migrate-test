// LINT_TAG B1857D4B5884A095754A5AF52E562D577E0E0B7308FBB457A4106F4124950527
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, getAllSortOptions } from '../../grid/grid.controller';
import BaseComponentController from "../../baseComponent.controller";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {Component, AfterViewInit, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {OperationToCommonListService} from "./operationToCommonList.service";
import {OperationToCommonRelationDomain} from "../operationToCommonRelation.domain";
import {GOperation} from "../../../common/dataservice/domain/gOperation.model";
import {GridHelper} from "../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../tipBasicComponents/grid/gridDataSource.util";
import {GridComponent} from "../../tipBasicComponents/grid/grid.component";
import {TipGridConfig} from "../../tipBasicComponents/grid/grid.types";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../common/enums-angular";
@Component({
    selector: 'operation-to-common-list',
    templateUrl: './operationToCommonList.html'
})
export class OperationToCommonList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    operationToCommonListService: OperationToCommonListService;
    domain: OperationToCommonRelationDomain;
    operationToCommonListGridCanEdit: boolean;
    operationToCommonListGenericName: string;
    operationToCommonListGridContainer: string;
    queryButton: boolean;
    warningMessage: string;
    firstLoad: boolean;
    operationToCommonListGridData: GOperation[];
    ipOperationToCommRelGridHelper: GridHelper;
    ipOperationToCommRelGridDataSource: TipGridDataSource<any>;
    operationToCommonListGridConfig:  TipGridConfig<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor ( operationToCommonListService:OperationToCommonListService , operationtocommonrelationdomain: OperationToCommonRelationDomain, tipSharedService: TipSharedService) {
        super( 'operationToCommonList', tipSharedService.tipHelpModalService.dataService,
              tipSharedService.uiRouter, operationtocommonrelationdomain, tipSharedService);
        super.activate();
        this.operationToCommonListService = operationToCommonListService;
        this.domain = operationtocommonrelationdomain;


    }

    ngOnInit(): void {
        super.onInit();
        this.queryButton = false;
        this.operationToCommonListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_TO_COMMON_LIST_GRID_CONTAINER;
        this.operationToCommonListGenericName = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_TO_COMMON_LIST_GENERIC_NAME;
        this.operationToCommonListGridCanEdit = false;
        this.operationToCommonListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.firstLoad = true;
        this.loadData();
        this.subscribeToEventQueueService(this.domain, "OPERATION_RECORD_CHANGED", (event) => {
            this.changeSelectedRow()
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {

        this.ipOperationToCommRelGridHelper = new GridHelper(this.dataService,this.operationToCommonListGridContainer, this.operationToCommonListGenericName, this.dataGrid.getGridInstance());
        this.ipOperationToCommRelGridDataSource = new TipGridDataSource(
            this.domain.GetOriginalOperationToCommonGridList.bind(this.domain),
            this.domain.GetCurrentOperationToCommonGridList.bind(this.domain),
            this.domain.GetCurrentOperationToCommonGridData.bind(this.domain),
            this.domain.getCurrentOperationToCommonRecordIndex.bind(this.domain),
            this.domain.setCurrentOperationToCommonGridList.bind(this.domain),
            this.domain.setCurrentOperationToCommonGridData.bind(this.domain),
            this.domain.setCurrentOperationToCommonRecordIndex.bind(this.domain)
        );
        this.operationToCommonListGridConfig = this.listGetGridConfig( this );
    }

    loadData () {
        this.firstLoad = true;
        if (!this.domain.operationToCommonGridData) {
            this.domain.operationToCommonGridData = [];
        }
        //this.createMapSource();
    }

    listGetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig<GOperation>(this.operationToCommonListGridContainer)
        gridConfig.columns = self.operationToCommonListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );

            this.ipOperationToCommRelGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.ipOperationToCommRelGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedOperationRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.currentOperationToCommonGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToRelTab();
                } else {
                    self.domain.currentSelectedOperationRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.currentOperationToCommonGridResults.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = this.ipOperationToCommRelGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ipOperationToCommRelGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedOperationRecord], false );
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedOperationRecord);
    }

    // createMapSource() {
    //     this.domain.mapSource = new DevExpress.data.DataSource({
    //         "store":    this.domain.operationToCommonGridData.slice(),
    //         "paginate": false
    //     });
    //     this.domain.currentOperationToCommonGridResults = this.domain.mapSource.store()._array.slice();
    //     this.sortOptions = null;
    //     this.filter = null;
    // }

    // setRecordAfterSortOrFilterChanged() {
    //     this.domain.currentRecordIndex = this.domain.currentOperationToCommonGridResults.indexOf(this.domain.currentSelectedOperationRecord);
    //     if (this.domain.currentRecordIndex == -1) {
    //         if (this.domain.currentOperationToCommonGridResults.length > 0) {
    //             this.domain.currentRecordIndex = 0;
    //             this.domain.currentSelectedOperationRecord = this.domain.currentOperationToCommonGridResults[0];
    //         } else {
    //             this.clearGridSelection();
    //         }
    //     }
    //     this.changeSelectedRow();
    // }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        //[this.domain.currentSelectedOperationRecord] = {};
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }


}

