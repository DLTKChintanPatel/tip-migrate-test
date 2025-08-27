// LINT_TAG 12A9AE175BF5F1A0DA728B43145739FE847A09B419CF8136B31D9BD5FB9C0398
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import DataSource from 'devextreme/data/data_source';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DefectCodeListService } from './defectCodeList.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'defect-code-list',
	templateUrl: './defectCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],  })
export class DefectCodeList extends DefectCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    defectCodeListService: DefectCodeListService;
    gridListContainer: string;
    gridListGenericName: string;
    gridDataResults: any[];
    domain: DefectCodeDomain;
    gridListConfig: TipGridConfig<any>;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    defectCodeRowData: any;
    vari: any[];
    defectCodeGridHelper: GridHelper;
    defectCodeGridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(defectCodeListService: DefectCodeListService, angularDataService: AngularDataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("defectCodeList", angularDataService, navigationService, defectCodeDomain, tipSharedService);
        
        this.defectCodeListService = defectCodeListService;
        this.domain = defectCodeDomain;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_DEFECT_CODE_LIST_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_DEFECT_CODE_LIST_GRID_CONTAINER;
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.defectCodeGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.defectCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentDefectCodeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentDefectCodeGridResults.bind(this.domain),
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
        gridConfig.columns = this.defectCodeListService.getListGridColumns(this.vari[0], this);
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
            this.defectCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.defectCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.defectCodeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };

        gridConfig.stateStoring = this.defectCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.defectCodeGridHelper.getToolBarConfig(gridConfig.columns);
        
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

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = this.domain.dataGrid.getGridInstance()
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }
}
