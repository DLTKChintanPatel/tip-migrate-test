// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CharManagementListService } from './charManagementList.service';
import {CharManagementDomain} from '../charManagement.domain';
// TODO: Fix hlog import - import $log from "hlog";
import { CharManagementCommonController } from '../charManagementCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';

import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GCharMangMentQueryDTO } from 'src/sm_client/app/common/dataservice/dto/gCharMangMentQueryDTO.model';

import { getAllSortOptions, GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import * as lodash from 'lodash';
import { CharManagementService } from '../charManagement.service';

@Component({
	selector: 'char-management-list',
	templateUrl: './charManagementList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class CharManagementList extends CharManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    charManagementListService: CharManagementListService;
    domain: CharManagementDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GCharMangMentQueryDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridListConfig: TipGridConfig<GCharMangMentQueryDTO>;
    firstLoad: boolean;
    sortOptions: any;
    filter: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;
    
    constructor(charManagementListService: CharManagementListService, charManagementService: CharManagementService,
            charManagementDomain: CharManagementDomain, tipSharedService: TipSharedService) {
        super("charManagementList", charManagementService, tipSharedService.navigationService, charManagementDomain, tipSharedService);

        this.charManagementListService = charManagementListService;

        this.domain = charManagementDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.activate();
        let self = this;
        this.subscribeToEventQueueService(this.domain,'RECORD_CHANGED', function() {
            self.updateGridRow();
        });
    }
    
    ngAfterViewInit() {
        
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.CHAR_MANAGEMENT_LIST_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CHAR_MANAGEMENT_LIST_GENERIC_NAME;
        this.gridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.gridListConfig = this.getCharManagementListGridConfigs(this);
        this.domain.currentSelectedRecord = null;
        this.domain.dataGrid = this.dataGrid;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.charManagementListGridData = (this.domain.mapSource.store() as any)._array;
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false ).then(() => {
            setTimeout(()=> {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex,
                    this.domain.currentSelectedRecord);
            }, 300);
        });
    }

    getCharManagementListGridConfigs(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(self.gridListContainer);//Load default config from Grid Component
        gridConfig.columns = this.charManagementListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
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
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!lodash.isEqual(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.charManagementListGridData[0];
                        self.domain.currentRecordIndex = 0;
                    }
                    self.domain.currentRecordIndex = self.domain.charManagementListGridData.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.charManagementListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self.domain.charManagementListGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.charManagementListGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    if(this.domain.currentSelectedRecord?.rStatus !== 'I' && this.domain.currentSelectedRecord?.gCharMngmntPartNumRel?.rStatus !== 'I') {
                        self.navigateToFormView();
                    }
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.charManagementListGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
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
        this.domain.currentRecordIndex = this.domain.charManagementListGridData.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.charManagementListGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.charManagementListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }
}
