// LINT_TAG EBC1ACC2A7933655A106BA78713CFB679DF60A947FAA86DE45036F3DF704339E
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, AfterViewInit, Inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {ProcessCodeDomain} from '../processCode.domain';
import { ProcessCodeCommonController } from '../processCodeCommon.controller';
import { ProcessCodeListService } from './processCodeList.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'process-code-list',
    templateUrl: './processCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class ProcessCodeList extends ProcessCodeCommonController implements OnInit, OnDestroy, AfterViewInit{
    processCodeListService: ProcessCodeListService;
    angularDataService: AngularDataService;
    domain: ProcessCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    processCodeGridContainer: string;
    processCodeGridGenericName: string;
    processCodeGridData: any[];
    processCodeGridConfig: TipGridConfig<any>;
    processCodeGridDataSource: TipGridDataSource<any>;
    processCodeGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(processCodeListService: ProcessCodeListService, angularDataService: AngularDataService,
        processCodeDomain: ProcessCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('processCodeList', angularDataService, navigationService, processCodeDomain, tipSharedService);
        
        this.processCodeListService = processCodeListService;
        this.angularDataService = angularDataService;
        this.domain = processCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.processCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_CODE_GRID_CONTAINER;
        this.processCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_CODE_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        });
    }   

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.processCodeGridHelper = new GridHelper(this.angularDataService, this.processCodeGridContainer, this.processCodeGridGenericName, this.dataGrid.getGridInstance());
        this.processCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        )
        this.loadData();  
    }

    loadData() {
        if(this.domain.originalGridData) {
            this.processCodeGridData = this.domain.originalGridData;
        } else {
            this.processCodeGridData = [];
        }

        this.processCodeGridConfig = this.getListGridConfigs();
    }

    // activate() {
    //     this.firstLoad = true;
    //     if (!this.domain.originalGridData) {
    //         this.domain.originalGridData = [];
    //     }
    //     this.createMapSource();
    // }

    // createMapSource() {
    //     this.domain.mapSource = new DevExpress.data.DataSource({
    //         "store":    this.domain.originalGridData.slice(),
    //         "paginate": false
    //     });
    //     this.domain.gridDataResults = this.domain.mapSource.store()._array.slice();
    //     this.sortOptions = null;
    //     this.filter = null;
    // }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.processCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.processCodeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 8
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                // if (this.firstLoad) {
                //     this.firstLoad = false;
                //     this.domain.gridSettings.selectedRowKeys = [];
                //     e.component.state(this.domain.gridSettings);
                //     let selectedKeys = e.component.getSelectedRowKeys();
                //     if (selectedKeys.length == 0 && this.domain.currentSelectedRecord == null) {
                //         this.domain.currentSelectedRecord = this.domain.gridDataResults[0];
                //     }
                //     this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
                //     if (this.domain.currentRecordIndex >= 0) {
                //         this.updateGridRow();
                //     }
                // }
                if (this.domain.originalGridData.length > 0) {
                    this.processCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                        forceSelection: true,
                        changeRecordSelection: this.updateGridRow.bind(this)
                    });
                    this.processCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                        changeRecordSelection: this.updateGridRow.bind(this)
                    });
                }
            }
            e.component.endUpdate();
            this.processCodeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        
        gridConfig.stateStoring = this.processCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.processCodeGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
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
                    this.updateGridRow();
                }
            }
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = this.domain.dataGrid.getGridInstance();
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
        this.updateGridRow();
    }
}// Missing CommonModule export
