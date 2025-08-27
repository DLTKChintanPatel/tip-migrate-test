// LINT_TAG D36ED82013D3DFDE1243D39CB61109C3FACA072D1FA5BDDE81AA766C7B0B989E
'use strict';
import { Component, OnInit, OnDestroy, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import { DesignAuthorityCommonController } from '../designAuthorityCommon.controller';
import { DesignAuthorityListService } from './designAuthorityList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { DesignAuthorityDomain } from '../designAuthority.domain';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import DevExpress from 'devextreme';
import { GDesignAuthority } from 'src/sm_client/app/common/dataservice/domain/gDesignAuthority.model';

@Component({
    selector: 'design-authority-list',
    templateUrl: './designAuthorityList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})
export class DesignAuthorityList extends DesignAuthorityCommonController implements OnInit, OnDestroy, AfterViewInit {
    designAuthorityListService: DesignAuthorityListService;
    angularDataService: AngularDataService;
    domain: DesignAuthorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridListGenericName: string;
    gridListContainer: string;
    designAuthorityGridHelper: GridHelper;
    gridListConfig: TipGridConfig<GDesignAuthority>;
    designAuthorityGridDataSource: TipGridDataSource<GDesignAuthority>;
    designAuthorityGridData: GDesignAuthority [];

    constructor(designAuthorityListService: DesignAuthorityListService, angularDataService: AngularDataService, designAuthorityDomain: DesignAuthorityDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('designAuthorityList', angularDataService, navigationService, designAuthorityDomain, tipSharedService);
        this.designAuthorityListService = designAuthorityListService;
        this.angularDataService = angularDataService;
        this.domain = designAuthorityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    
        this.gridListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.MD_DESIGN_AUTHORITY_LIST_GENERIC_NAME;
        this.gridListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.MD_DESIGN_AUTHORITY_LIST_GRID_CONTAINER;
        this.designAuthorityGridData = [];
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
        this.designAuthorityGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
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
        this.gridListConfig = this.getListGridConfigs();
    }

    activate() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
    }

    getListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig<GDesignAuthority>(this.gridListContainer);
        gridConfig.columns = this.designAuthorityListService.getListGridColumns( this.vari[0] );
        gridConfig.stateStoring = this.designAuthorityGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.designAuthorityGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.designAuthorityGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.designAuthorityGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });

            e.component.endUpdate();
            this.designAuthorityGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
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
                    this.changeSelectedRow();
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
}// Missing CommonModule export
