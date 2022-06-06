// LINT_TAG D36ED82013D3DFDE1243D39CB61109C3FACA072D1FA5BDDE81AA766C7B0B989E
'use strict';
import { Component, OnInit, OnDestroy, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from "@uirouter/angular";
import $log from 'hlog';
import { DesignAuthorityCommonController } from '../designAuthorityCommon.controller';
import { DesignAuthorityListService } from './designAuthorityList.service';
import GridController from './../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getAllSortOptions, gridDoubleClick } from './../../../grid/grid.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { DesignAuthorityDomain } from '../designAuthority.domain';
import { GridComponent } from './../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from './../../../tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import DevExpress from 'devextreme';

@Component({
    selector: 'design-authority-list',
    templateUrl: './designAuthorityList.html'
})
export class DesignAuthorityList extends DesignAuthorityCommonController implements OnInit, OnDestroy, AfterViewInit {
    designAuthorityListService: DesignAuthorityListService;
    dataService: DataService;
    domain: DesignAuthorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    rootScope: any;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridListGenericName: string;
    gridListContainer: string;
    designAuthorityGridHelper: GridHelper;
    gridListConfig: TipGridConfig<any>;
    designAuthorityGridDataSource: TipGridDataSource<any>;
    designAuthorityGridData: any [];

    constructor(designAuthorityListService: DesignAuthorityListService, dataService: DataService, designAuthorityDomain: DesignAuthorityDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super('designAuthorityList', dataService, uiRouter, designAuthorityDomain, rootScope);
        this.designAuthorityListService = designAuthorityListService;
        this.dataService = dataService;
        this.domain = designAuthorityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.rootScope = rootScope;
        this.vari = this.dataService.languageObject;
    
        this.gridListGenericName = this.enums.MD_DESIGN_AUTHORITY_LIST_GENERIC_NAME;
        this.gridListContainer = this.enums.MD_DESIGN_AUTHORITY_LIST_GRID_CONTAINER;
        this.designAuthorityGridData = [];
        
        // this.rootScope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        //     self.updateGridRow();
        // } );
        // this.rootScope.$on( 'DELETE_DATA', function ( event, arg ) {
        //     self.createMapSource();
        //     self.updateGridRow();
        // } );

        this.activate();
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
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.designAuthorityGridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.designAuthorityGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentDesignAuthorityGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentDesignAuthorityGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )

        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.designAuthorityGridData = this.domain.originalGridData;
        } else {
            this.designAuthorityGridData = [];
        }

        this.gridListConfig = this.getListGridConfigs(this);
    }


    activate() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
    }


    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.designAuthorityListService.getListGridColumns( this.vari[0] );
        gridConfig.stateStoring = this.designAuthorityGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.designAuthorityGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        // gridConfig.editing = {
        //     "mode": 'row'
        // };
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.designAuthorityGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true, // to enforce at least one record is selected in the grid
                changeRecordSelection: this.changeSelectedRow.bind(this) // the method which is called to select record programmatically
            });
            this.designAuthorityGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });

            e.component.endUpdate();
            this.designAuthorityGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.data);
                    self.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.designAuthorityGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.designAuthorityGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }    

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.gridDataResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.gridDataResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }
}