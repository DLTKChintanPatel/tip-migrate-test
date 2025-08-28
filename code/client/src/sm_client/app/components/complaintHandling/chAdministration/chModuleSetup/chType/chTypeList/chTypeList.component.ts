// LINT_TAG BB2396C8B6CDB743BEC6A1DE9AE5C9BDE1B2C8966BF482F721583657B5E36019
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import dxDataGrid from 'devextreme/ui/data_grid';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { ChType } from 'src/sm_client/app/common/dataservice/domain/ChType.model';
import { ChTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeListRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { ChTypeListService } from './chTypeList.service';
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';

@Component({
    selector: 'ch-type-list',
    templateUrl: './chTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ],    
})
export class ChTypeListComponent extends ChTypeCommonController implements OnInit, OnDestroy, AfterViewInit {

    messageDialogBoxService: MessageDialogBoxService;
    chTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    listGridConfig: TipGridConfig<ChType>;
    chTypeListGridHelper: GridHelper;
    chTypeListGridDataSource: TipGridDataSource<ChType>;
    @ViewChild(GridComponent) chTypeListDataGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;
    constructor(public chTypeListService: ChTypeListService, public domain: ChTypeDomain, public tipSharedService: TipSharedService) {
        super("chTypeList", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.chTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_LIST_GRID_CONTAINER;
        this.chTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_LIST_GRID_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, 'CH_TYPE_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'CH_SHOW_HISTORY_CHANGED', () => {
            this.chTypeFilter();
            this.chTypeListDataGrid.getGridInstance().refresh();
            this.chTypeListGridHelper.clearSortAndFilter(this.chTypeListDataGrid, this.chTypeListGridHelper);
            this.changeSelectedRow();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.chTypeListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.chTypeListGridContainer, this.chTypeListGenericName, this.chTypeListDataGrid.getGridInstance());
        this.domain.chTypeListGridDataSource = new TipGridDataSource(
            this.domain.getChTypeGridOriginalData.bind(this.domain),
            this.domain.getChTypeGridData.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setChTypeGridData.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )

        this.domain.refreshMapSource();
        this.loadData();
    }

    loadData(): void {
        this.listGridConfig = this.getChTypeListCurrentGridConfig();
        if (lodash.size(this.domain.chTypeGridOriginalData) < 1) {
            let params: ChTypeListRequestDTO = {
                "queryLbu":     this.showChildBUCheckBox(),
                "businessUnit": this.userData.businessUnit
            };
            this.chTypeListService.getChTypeCurrentList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeList) {
                        let dateModifiedData: ChType[] = data.chTypeList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.chTypeGridOriginalData = dateModifiedData;
                        this.domain.chTypeGridData = lodash.cloneDeep(this.domain.chTypeGridOriginalData);
                    } else {
                        this.domain.chTypeGridData = [];
                    }
                    this.chTypeFilter();
                    this.domain.firstLoad = true;
                }
            });
        } else {
            this.chTypeFilter();
        }
    }

    getChTypeListCurrentGridConfig(): TipGridConfig<ChType> {
        let gridConfig: TipGridConfig<ChType> = GridComponent.getGridDefaultConfig(this.chTypeListGridContainer);
        gridConfig.columns = this.chTypeListService.getChTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            e.component.beginUpdate();
            this.domain.chTypeListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.chTypeListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.domain.chTypeListGridDataSource.storeState(e.component, this.domain.setChTypeListGridState.bind(this.domain))
        };
        gridConfig.stateStoring = this.chTypeListGridHelper.initGridStateStoring(this.domain.getChTypeListGridState());
        gridConfig.toolbar = this.chTypeListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToActivationTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.chTypeGridData.findIndex(record => record.chTypePk == e.data.chTypePk);
                    this.changeSelectedRow();
                    this.setAccess();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow(): void {
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
        let dataGrid: dxDataGrid = this.chTypeListDataGrid.getGridInstance();
        dataGrid.selectRows([ this.domain.currentSelectedRecord ], false).then(() => {
            setTimeout(() => {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
            }, 0);
        });
        this.setAccess();
    }

    chTypeFilter(): void {
        let previousLength: number = this.domain.chTypeGridData.length;
        this.domain.chTypeGridData = this.domain.chTypeGridOriginalData.filter(item => item.chType.startsWith(this.domain.chTypeFilterValue));
        if (previousLength != this.domain.chTypeGridData.length) {
            let dataGrid: dxDataGrid = this.chTypeListDataGrid.getGridInstance();
            dataGrid.clearSelection();
            this.domain.currentSelectedRecord = {};
        }
        this.domain.refreshMapSource();
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('CH', businessUnit, selectedModuleType);
    }
}
