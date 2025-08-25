// LINT_TAG 65B9179F1F1439BB4F2AA170DE1D8A5942CA14FE912F17FA65D925BC0D1E72BB
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, AfterViewInit, Inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {ManufacturerDomain} from '../manufacturer.domain';
import { ManufacturerCommonController } from '../manufacturerCommon.controller';
import { ManufacturerListService } from './manufacturerList.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'manufacturer-list',
    templateUrl: './manufacturerList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})

export class ManufacturerList extends ManufacturerCommonController implements OnInit, OnDestroy, AfterViewInit {
    manufacturerListService: ManufacturerListService;
    angularDataService: AngularDataService;
    domain: ManufacturerDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    manufacturerGridContainer: string;
    manufacturerGridGenericName: string;
    currentManufacturerGridResults: any[];
    manufacturerGridConfig: TipGridConfig<any>;
    manufacturerGridDataSource: TipGridDataSource<any>;
    manufacturerGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(manufacturerListService: ManufacturerListService, angularDataService: AngularDataService,
        manufacturerDomain: ManufacturerDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('manufacturerList', angularDataService, navigationService, manufacturerDomain, tipSharedService);
        
        this.manufacturerListService = manufacturerListService;
        this.angularDataService = angularDataService;
        this.domain = manufacturerDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.manufacturerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_MANUFACTURER_GRID_CONTAINER;
        this.manufacturerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_MANUFACTURER_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'MANUFACTURER_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_MANUFACTURER_RECORD', () => {
            this.changeSelectedRow();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.manufacturerGridHelper = new GridHelper(this.angularDataService, this.manufacturerGridContainer, this.manufacturerGridGenericName, this.dataGrid.getGridInstance());
        this.manufacturerGridDataSource = new TipGridDataSource(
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
        if (this.domain.originalGridData) {
            this.currentManufacturerGridResults = this.domain.originalGridData;
        } else {
            this.currentManufacturerGridResults = [];
        }

        this.manufacturerGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig(this) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.manufacturerGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.manufacturerListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                this.manufacturerGridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this)
                });
                this.manufacturerGridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this)
                });
            }
            // if (this.domain.originalGridData.length > 0) {
            //     let filter = dataGrid.getCombinedFilter();
            //     $log.info('filter', filter);
            //     let sortOptions = dataGrid.getDataSource().sort();

            //     let lastSelectedRow = this.domain.currentSelectedRecord;
            //     let keys = dataGrid.getSelectedRowKeys();
            //     if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
            //         e.component.selectRowsByIndexes(0);
            //         this.manufacturerRowData = e.component.getSelectedRowsData(0)[0];
            //         if (this.manufacturerRowData) {
            //             this.domain.currentSelectedRecord = this.manufacturerRowData;
            //         }
            //     } else if (lastSelectedRow) {
            //         this.changeSelectedRow();
            //     }

            //     this.domain.currentManufacturerGridResults = this.mapSource.store()._array;

            //     if (filter || sortOptions) {
            //         this.mapSource.load()
            //             .done(function (items) {
            //                 $log.info('My filtered datasource', items);
            //                 this.domain.currentManufacturerGridResults = items;
            //                 if (!this.domain.firstLoad) {
            //                     this.domain.currentRecordIndex = 0;
            //                     this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
            //                     this.changeSelectedRow();
            //                 } else {
            //                     this.domain.firstLoad = false;
            //                 }
            //             });
            //     }
            // }
            e.component.endUpdate();
            this.manufacturerGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        }

        gridConfig.stateStoring = this.manufacturerGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.manufacturerGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormView();
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}
