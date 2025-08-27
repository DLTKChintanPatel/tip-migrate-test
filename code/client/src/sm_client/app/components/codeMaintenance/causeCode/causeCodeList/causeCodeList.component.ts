// LINT_TAG 93A7173C37F3B1D7424AAA4247E52897D68C6A73B32700FCFAB3F0C4A7F7736D
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CauseCodeListService } from './causeCodeList.service';
import { CauseCodeDomain } from '../causeCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
import { CauseCodeCommonController } from '../causeCodeCommon.controller';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'cause-code-list',
	templateUrl: './causeCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class CauseCodeList extends CauseCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    causeCodeListService: CauseCodeListService;
    gridListContainer: string;
    gridListGenericName: string;
    gridDataResults: any[];
    domain: CauseCodeDomain;
    gridListConfig: TipGridConfig<any>;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    causeCodeRowData: any;
    vari: any[];
    causeCodeGridHelper: GridHelper;
    causeCodeGridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(causeCodeListService: CauseCodeListService, angularDataService: AngularDataService,
        causeCodeDomain: CauseCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("causeCodeList", angularDataService, navigationService, causeCodeDomain, tipSharedService);
        
        this.causeCodeListService = causeCodeListService;
        this.domain = causeCodeDomain;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_CAUSE_CODE_LIST_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_CAUSE_CODE_LIST_GRID_CONTAINER;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.causeCodeGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.causeCodeGridDataSource = new TipGridDataSource(
        this.domain.getOriginalGridData.bind(this.domain),
        this.domain.getCurrentCauseCodeGridResults.bind(this.domain),
        this.domain.getCurrentSelectedRecord.bind(this.domain),
        this.domain.getCurrentRecordIndex.bind(this.domain),
        this.domain.setCurrentCauseCodeGridResults.bind(this.domain),
        this.domain.setCurrentSelectedRecord.bind(this.domain),
        this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.gridDataResults = this.domain.originalGridData;
        } else {
            this.gridDataResults = [];
        }

        this.gridListConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.causeCodeListService.getListGridColumns(this.vari[0]);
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
            this.causeCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.causeCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.causeCodeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };

        gridConfig.stateStoring = this.causeCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.causeCodeGridHelper.getToolBarConfig(gridConfig.columns);
        
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}
