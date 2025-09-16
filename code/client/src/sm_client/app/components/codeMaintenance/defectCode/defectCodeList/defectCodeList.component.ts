// LINT_TAG 12A9AE175BF5F1A0DA728B43145739FE847A09B419CF8136B31D9BD5FB9C0398
'use strict';
import $log from 'hlog';
import DataSource from 'devextreme/data/data_source';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit, ChangeDetectionStrategy, signal, computed, viewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { DefectCodeListService } from './defectCodeList.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component'
import { UIRouter } from '@uirouter/angular';
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';

@Component({
    selector: 'defect-code-list',
    templateUrl: './defectCodeList.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [GridModule]
})
export class DefectCodeList extends DefectCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    defectCodeListService: DefectCodeListService;
    gridListContainer: string;
    gridListGenericName: string;
    gridDataResults = signal<any[]>([]);
    domain: DefectCodeDomain;
    gridListConfig = signal<TipGridConfig<any> | null>(null);
    angularDataService: AngularDataService;
    uiRouter: UIRouter;
    defectCodeRowData: any;
    vari: any[];
    defectCodeGridHelper: GridHelper;
    defectCodeGridDataSource: TipGridDataSource<any>;
    dataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(defectCodeListService: DefectCodeListService, angularDataService: AngularDataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("defectCodeList", angularDataService, uiRouter, defectCodeDomain, tipSharedService);
        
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
        this.domain.dataGrid = this.dataGrid();
        this.defectCodeGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid().getGridInstance());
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
            this.gridDataResults.set(this.domain.originalGridData);
        } else {
            this.gridDataResults.set([]);
        }

        this.gridListConfig.set(this.getListGridConfig());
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
             $log.info('onContentReady');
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
            $log.info( 'onSelectionChanged', e );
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
