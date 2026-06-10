'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeDomain } from '../rskType.domain';
import { RskTypeService } from '../rskType.svc';
import { RskTypeCommonController } from '../rskTypeCommon.controller';
import { RskTypeListService } from './rskTypeList.svc';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RskTypeHist } from 'src/sm_client/app/common/dataservice/domain/rskTypeHist.model';
import dxDataGrid, { Column } from 'devextreme/ui/data_grid';
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';

@Component({
    selector: 'rsk-type-list',
	templateUrl: './rskTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ],    
})
export class RskTypeListComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    rskTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    rskTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    rskTypeListGridHelper: GridHelper;
    rskTypeListGridDataSource: TipGridDataSource<RskTypeHist>;
    rskTypeListGridConfig: TipGridConfig<RskTypeHist>;
    @ViewChild(GridComponent) dataGrid: GridComponent;    
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(public rskTypeListService: RskTypeListService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeList", domain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.rskTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_LIST_GRID_CONTAINER;
        this.rskTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_LIST_GRID_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "RSK_SHOW_HISTORY_CHANGED", () => {
            this.rskTypeListGridDataSource.refreshMapSource();
            this.handleGridColumnOnRskShowHistoryChanged();
            this.rskTypeListGridHelper.clearSortAndFilter(this.dataGrid, this.rskTypeListGridHelper);
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_DELETED", () => {
            this.rskTypeListGridDataSource.refreshMapSource();
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.rskTypeListGridHelper = new GridHelper(this.angularDataService, this.rskTypeListGridContainer, this.rskTypeListGenericName, this.dataGrid.getGridInstance());
        this.rskTypeListGridDataSource = new TipGridDataSource(
            this.domain.getRskTypeGridData.bind(this.domain),
            this.domain.getRskTypeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setRskTypeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    loadData(): void {
        this.rskTypeListGridConfig = this.getRskTypeListGridConfig();
        if (this.domain.showHistory) {
            return;
        }
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.rskTypeListService.getRskTypeCurrentList(params).subscribe(data => {
            if (data.message) {
                this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.rskTypeList) {
                    this.domain.rskTypeGridData = lodash.cloneDeep(data.rskTypeList);
                    this.domain.rskTypeGridResults = lodash.cloneDeep(data.rskTypeList);
                } else {
                    this.domain.rskTypeGridData = [];
                    this.domain.rskTypeGridResults = [];
                }
                this.rskTypeListGridDataSource.refreshMapSource();
                this.setAccess();
            }
        });
    }

    handleGridColumnOnRskShowHistoryChanged(): void {
        let gridInstance: dxDataGrid = this.dataGrid.getGridInstance();
        let state = gridInstance.state();
        let columns: TipGridColumn[] = this.rskTypeListService.getRskTypeListCurrentGridColumns(this.vari[0]);
        if (this.domain.showHistory) {
            let additionalColumns: TipGridColumn[] = this.rskTypeListService.getAdditionalGridColumnsForHistory(this.vari[0]);
            gridInstance.option("columns", [ ...columns, ...additionalColumns ] as Column[]);
        } else {
            gridInstance.option("columns", columns as Column[]);
        }
        gridInstance.state(state);
    }

    getRskTypeListGridConfig(): TipGridConfig<RskTypeHist> {
        let gridConfig: TipGridConfig<RskTypeHist> = GridComponent.getGridDefaultConfig(this.rskTypeListGridContainer);
        gridConfig.columns = this.rskTypeListService.getRskTypeListCurrentGridColumns(this.vari[0]);
        if (this.domain.showHistory) {
            let additionalColumns: TipGridColumn[] = this.rskTypeListService.getAdditionalGridColumnsForHistory(this.vari[0]);
            gridConfig.columns.push(...additionalColumns);
        }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.rskTypeListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.rskTypeListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.rskTypeListGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToActivationTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.rskTypeGridResults.findIndex(row => {
                        return row.type == e.data.type && row.typeRev == e.data.typeRev && row.businessUnit == e.data.businessUnit;
                    });
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.rskTypeListGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.rskTypeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(): void {
        this.setAccess();
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
        let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([ this.domain.currentSelectedRecord ], false).then(() => {
            setTimeout(() => {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
            }, 0);
        });
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('RSK', businessUnit, selectedModuleType);
    }
}// Missing CommonModule export
