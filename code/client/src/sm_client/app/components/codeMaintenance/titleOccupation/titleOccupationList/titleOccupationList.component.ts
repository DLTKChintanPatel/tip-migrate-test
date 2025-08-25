// LINT_TAG EF71807140F7DFD96D8032822E9B84744CC5839275C98D8DE3BE83DDA2780832
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TitleOccupationListService } from './titleOccupationList.service';
import { TitleOccupationDomain } from '../titleOccupation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
import { TitleOccupationCommonController } from '../titleOccupationCommon.controller';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'title-occupation-list',
	templateUrl: './titleOccupationList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],  })
export class TitleOccupationList extends TitleOccupationCommonController implements OnInit, OnDestroy, AfterViewInit {
    titleOccupationListService: TitleOccupationListService;
    titleOccupationListGridContainer: string;
    titleOccupationListGenericName: string;
    currentTitleOccupationGridResults: any[];
    domain: TitleOccupationDomain;
    titleOccupationListGridConfig: TipGridConfig<any>;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    titleOccupationRowData: any;
    vari: any[];
    titleOccupationGridHelper: GridHelper;
    titleOccupationGridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(titleOccupationListService: TitleOccupationListService, angularDataService: AngularDataService,
        titleOccupationDomain: TitleOccupationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("titleOccupationList", angularDataService, navigationService, titleOccupationDomain, tipSharedService);
        
        this.titleOccupationListService = titleOccupationListService;
        this.domain = titleOccupationDomain;
        this.titleOccupationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TITLE_OCCUPATION_LIST_GENERIC_NAME;
        this.titleOccupationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TITLE_OCCUPATION_LIST_GRID_CONTAINER;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "TITLE_OCCUPATION_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.titleOccupationGridHelper = new GridHelper(this.angularDataService, this.titleOccupationListGridContainer, this.titleOccupationListGenericName, this.dataGrid.getGridInstance());
        this.titleOccupationGridDataSource = new TipGridDataSource(
        this.domain.getOriginalGridData.bind(this.domain),
        this.domain.getCurrentTitleOccupationGridResults.bind(this.domain),
        this.domain.getCurrentSelectedRecord.bind(this.domain),
        this.domain.getCurrentRecordIndex.bind(this.domain),
        this.domain.setCurrentTitleOccupationGridResults.bind(this.domain),
        this.domain.setCurrentSelectedRecord.bind(this.domain),
        this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.titleOccupationGridData) {
            this.currentTitleOccupationGridResults = this.domain.titleOccupationGridData;
        } else {
            this.currentTitleOccupationGridResults = [];
        }

        this.titleOccupationListGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedTitleOccupationRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedTitleOccupationRecord);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.titleOccupationListGridContainer);
        gridConfig.columns = this.titleOccupationListService.getListGridColumns(this.vari[0]);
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
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.titleOccupationGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.titleOccupationGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.titleOccupationGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };

        gridConfig.stateStoring = this.titleOccupationGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.titleOccupationGridHelper.getToolBarConfig(gridConfig.columns);
        
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedTitleOccupationRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.currentTitleOccupationGridResults.indexOf(e.selectedRowsData[0]);
            }
        };
        
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedTitleOccupationRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.titleOccupationGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}
