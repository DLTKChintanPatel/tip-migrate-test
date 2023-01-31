// LINT_TAG BB2396C8B6CDB743BEC6A1DE9AE5C9BDE1B2C8966BF482F721583657B5E36019
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { ChType } from 'src/sm_client/app/common/dataservice/domain/ChType.model';
import { ChTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeListRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';
import { ChTypeDomain } from '../chType.domain';
import { chTypeCommonController } from '../chTypeCommon.controller';
import { ChTypeListService } from './chTypeList.service';

@Component({
    selector: 'ch-type-list',
    templateUrl: './chTypeList.html'
})
export class ChTypeListComponent extends chTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    chTypeListService: ChTypeListService;
    domain: ChTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    chTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    listGridConfig: TipGridConfig<ChType>;
    chTypeListGridHelper: TipPivotGridHelper;
    chTypeListGridDataSource: TipGridDataSource<ChType>;
    @ViewChild(GridComponent) chTypeListDataGrid: GridComponent;
    constructor(chTypeListService: ChTypeListService, chTypeDomain: ChTypeDomain, tipSharedService: TipSharedService) {
        super("chTypeList", chTypeDomain, tipSharedService);
        this.chTypeListService = chTypeListService;
        this.domain = chTypeDomain;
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
            getGridInstance(this.chTypeListGridContainer).refresh();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.chTypeListGridHelper = new GridHelper(this.tipSharedService.dataService, this.chTypeListGridContainer, this.chTypeListGenericName, this.chTypeListDataGrid.getGridInstance());
        this.domain.chTypeListGridDataSource = new TipGridDataSource(
            this.domain.getChTypeGridOriginalData.bind(this.domain),
            this.domain.getChTypeGridData.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setChTypeGridData.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )

        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.listGridConfig = this.getChTypeListCurrentGridConfig();
        if (!this.domain.chTypeGridOriginalData || this.domain.chTypeGridOriginalData.length < 1) {
            let params: ChTypeListRequestDTO = {
                "queryLbu":     this.showChildBUCheckBox(),
                "businessUnit": this.userData.businessUnit
            };
            this.chTypeListService.getChTypeCurrentList(params).subscribe(data => {
                if (data.message) {
                    // let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    let warningMessage: string = this.getVariMessage(data.message) ? this.getVariMessage(data.message) : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeList) {
                        let dateModifiedData = data.chTypeList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.chTypeGridOriginalData = dateModifiedData;
                        this.domain.chTypeGridData = lodash.cloneDeep(this.domain.chTypeGridOriginalData);
                        /* this.domain.currentSelectedRecord = this.domain.chTypeGridData[0];
                        this.domain.currentRecordIndex = 0; */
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

    getChTypeListCurrentGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.chTypeListGridContainer);
        gridConfig.columns = this.chTypeListService.getChTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig['bindingOptions'] = {
            "dataSource": 'results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            e.component.beginUpdate();
            // let dataGrid = getGridInstance(this.chTypeListGridContainer);
            this.domain.chTypeListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.chTypeListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            // this.setAccess();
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
                    // this.domain.currentRecordIndex = this.domain.chTypeGridResults.indexOf(e.data);
                    this.domain.currentRecordIndex = this.domain.chTypeGridData.findIndex(record => record.chTypePk == e.data.chTypePk);
                    this.changeSelectedRow();
                    this.setAccess();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.chTypeListDataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid); // copied from sampleMethodToSampleSizeList.component.ts
        this.setAccess();
    }

    chTypeFilter() {
        let previousLength = this.domain.chTypeGridData.length;
        this.domain.chTypeGridData = this.domain.chTypeGridOriginalData.filter(item => item.chType.startsWith(this.domain.chTypeFilterValue.toUpperCase()));
        if (previousLength != this.domain.chTypeGridData.length) {
            let dataGrid = this.chTypeListDataGrid.getGridInstance();
            dataGrid.clearSelection();
            this.domain.currentSelectedRecord = {};
        }
        this.domain.createMapSource();
    }
}
