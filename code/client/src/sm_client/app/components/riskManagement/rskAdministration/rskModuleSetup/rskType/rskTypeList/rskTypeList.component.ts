import { Router } from '@angular/router';
import { OnInit, OnDestroy, viewChild, Component, ChangeDetectionStrategy, signal, computed, AfterViewInit } from '@angular/core';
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
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskTypeListComponent extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    readonly rskTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_LIST_GRID_CONTAINER;
    readonly rskTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_LIST_GRID_GENERIC_NAME;
    private rskTypeListGridDataSource: TipGridDataSource<RskTypeHist>;
    readonly rskTypeListGridHelper = signal<GridHelper>(null);
    readonly rskTypeListGridConfig = computed(() => this.getRskTypeListGridConfig());
    readonly dataGrid = viewChild(GridComponent);
    readonly downloadModuleTypeSettingsComponent = viewChild(DownloadModuleTypeSettingsComponent);

    constructor(readonly rskTypeListService: RskTypeListService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeList", domain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "RSK_SHOW_HISTORY_CHANGED", () => {
            this.rskTypeListGridDataSource?.refreshMapSource();
            this.handleGridColumnOnRskShowHistoryChanged();
            this.rskTypeListGridHelper().clearSortAndFilter(this.dataGrid(), this.rskTypeListGridHelper());
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_DELETED", () => {
            this.rskTypeListGridDataSource?.refreshMapSource();
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.rskTypeListGridHelper.set(new GridHelper(this.angularDataService, this.rskTypeListGridContainer, this.rskTypeListGenericName, this.dataGrid()?.getGridInstance()));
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
        if (this.domain.getShowHistory()) {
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
                    this.domain.setRskTypeGridData(structuredClone(data.rskTypeList));
                    this.domain.setRskTypeGridResults(structuredClone(data.rskTypeList));
                } else {
                    this.domain.setRskTypeGridData([]);
                    this.domain.setRskTypeGridResults([]);
                }
                this.rskTypeListGridDataSource?.refreshMapSource();
                this.setAccess();
            }
        });
    }

    handleGridColumnOnRskShowHistoryChanged(): void {
        let gridInstance: dxDataGrid = this.dataGrid()?.getGridInstance();
        if (!gridInstance) return;

        let state = gridInstance.state();
        let columns: TipGridColumn[] = this.rskTypeListService.getRskTypeListCurrentGridColumns(this.lang());
        if (this.domain.getShowHistory()) {
            let additionalColumns: TipGridColumn[] = this.rskTypeListService.getAdditionalGridColumnsForHistory(this.lang());
            gridInstance.option("columns", [ ...columns, ...additionalColumns ] as Column[]);
        } else {
            gridInstance.option("columns", columns as Column[]);
        }
        gridInstance.state(state);
    }

    getRskTypeListGridConfig(): TipGridConfig<RskTypeHist> {
        let gridConfig: TipGridConfig<RskTypeHist> = GridComponent.getGridDefaultConfig(this.rskTypeListGridContainer);
        gridConfig.columns = this.rskTypeListService.getRskTypeListCurrentGridColumns(this.lang());
        if (this.domain.getShowHistory()) {
            let additionalColumns: TipGridColumn[] = this.rskTypeListService.getAdditionalGridColumnsForHistory(this.lang());
            gridConfig.columns.push(...additionalColumns);
        }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            if (!this.rskTypeListGridDataSource) {
                return;
            }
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
            this.rskTypeListGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToActivationTab();
                } else {
                    this.domain.setCurrentSelectedRecord(e.data);
                    const gridResults = this.domain.getRskTypeGridResults();
                    const index = gridResults.findIndex(row => {
                        return row.type == e.data.type && row.typeRev == e.data.typeRev && row.businessUnit == e.data.businessUnit;
                    });
                    this.domain.setCurrentRecordIndex(index);
                    this.changeSelectedRow();
                }
            }
        };

        const helper = this.rskTypeListGridHelper();
        if (helper) {
            gridConfig.stateStoring = helper.initGridStateStoring(this.domain.getGridSetting());
            gridConfig.toolbar = helper.getToolBarConfig(gridConfig.columns);
        }
        return gridConfig;
    }

    changeSelectedRow(): void {
        this.setAccess();
        const currentRecord = this.domain.getCurrentSelectedRecord();
        this.domain.setCurrentSelectedRecordOriginalData(structuredClone(currentRecord));
        let dataGrid: dxDataGrid = this.dataGrid()?.getGridInstance();
        if (!dataGrid) return;

        const currentIndex = this.domain.getCurrentRecordIndex();
        dataGrid.selectRows([ currentRecord ], false).then(() => {
            setTimeout(() => {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, currentIndex, currentRecord);
            }, 0);
        });
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        const component = this.downloadModuleTypeSettingsComponent();
        if (component) {
            component.showDownloadModuleTypeSettingsModal('RSK', businessUnit, selectedModuleType);
        }
    }
}
