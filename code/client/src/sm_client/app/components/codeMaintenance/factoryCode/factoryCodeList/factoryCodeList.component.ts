// LINT_TAG F15A096EFC12706D08673D61EAFDC708841B22B5B3DCB7B4C95BD2EE7B71E5E5
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { FactoryCodeCommonController } from '../factoryCodeCommon.controller';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FactoryCodeListService } from './factoryCodeList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {FactoryCodeDomain} from '../factoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'factory-code-list',
    templateUrl: './factoryCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class FactoryCodeList extends FactoryCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    factoryCodeListService: FactoryCodeListService;
    angularDataService: AngularDataService;
    domain: FactoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    factoryCodeGridContainer: string;
    factoryCodeGridGenericName: string;
    factoryCodeGridData: any[];
    factoryCodeGridConfig: TipGridConfig<any>;
    factoryCodeGridDataSource: TipGridDataSource<any>;
    factoryCodeGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(factoryCodeListService: FactoryCodeListService, angularDataService: AngularDataService,
        factoryCodeDomain: FactoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('factoryCodeList', angularDataService, navigationService, factoryCodeDomain, tipSharedService);
        
        this.factoryCodeListService = factoryCodeListService;
        this.angularDataService = angularDataService;
        this.domain = factoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.factoryCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_CODE_GRID_CONTAINER;
        this.factoryCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_CODE_GRID_GENERIC_NAME;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'FACTORY_CODE_RECORD_CHANGED', () => {
            this.updateGridRow();
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_FACTORY_CODE_RECORD', () => {
            this.updateGridRow();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.factoryCodeGridHelper = new GridHelper(this.angularDataService, this.factoryCodeGridContainer, this.factoryCodeGridGenericName, this.dataGrid.getGridInstance());
        this.factoryCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentFactoryCodeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentFactoryCodeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();    
    }

    loadData() {
        if(this.domain.originalGridData) {
            this.factoryCodeGridData = this.domain.originalGridData;
        } else {
            this.factoryCodeGridData = [];
        }

        this.factoryCodeGridConfig = this.getListGridConfigs();
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.factoryCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.factoryCodeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        
        gridConfig.export = {
            "enabled": true,
            "fileName": "DataFile",
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.paging = {
            "pageSize": 8
        };
        
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                this.factoryCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.updateGridRow.bind(this)
                });
                this.factoryCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.updateGridRow.bind(this)
                });
            }
            e.component.endUpdate();
            this.factoryCodeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };        
        
        gridConfig.stateStoring = this.factoryCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.factoryCodeGridHelper.getToolBarConfig(gridConfig.columns);
        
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
}
