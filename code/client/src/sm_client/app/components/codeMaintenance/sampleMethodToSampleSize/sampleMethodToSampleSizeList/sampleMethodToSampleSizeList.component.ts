// LINT_TAG 1E62EE6FA274539B3CD53727C8A4A125D81A20714EF392D7D275E22ED6E9A36B
'use strict';
import $log from 'hlog';
import { SampleMethodToSampleSizeCommonController } from '../sampleMethodToSampleSizeCommon.controller';
import { SampleMethodToSampleSizeListService } from './sampleMethodToSampleSizeList.service';
import { SampleMethodToSampleSizeDomain } from '../sampleMethodToSampleSize.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import lodash from 'lodash';
import dxDataGrid from 'devextreme/ui/data_grid';
import { GSamplePlansDTO } from 'src/sm_client/app/common/dataservice/dto/gSamplePlansDTO.model';

@Component({
    selector: 'sample-method-to-sample-size-list',
    templateUrl: './sampleMethodToSampleSizeList.html'
})
export class SampleMethodToSampleSizeList extends SampleMethodToSampleSizeCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SampleMethodToSampleSizeDomain;
    sampleMethodToSampleSizeListService: SampleMethodToSampleSizeListService;
    sampleMethodGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sampleMethodGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sampleMethodGridConfig: TipGridConfig<any>;
    sampleMethodGridHelper: GridHelper;
    sampleMethodGridDataSource: TipGridDataSource<any>;

    @ViewChild(GridComponent) sampleMethodGridComponent: GridComponent;
    sampleMethodGridData: GSamplePlansDTO[];

    constructor(sampleMethodToSampleSizeListService: SampleMethodToSampleSizeListService, sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain, tipSharedService: TipSharedService) {
        super("sampleMethodToSampleSizeList", sampleMethodToSampleSizeDomain, tipSharedService);

        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeListService = sampleMethodToSampleSizeListService;

        this.sampleMethodGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER;
        this.sampleMethodGenericName = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME;
    }
    ngOnInit(): void {
        super.onInit();
    
        this.subscribeToEventQueueService(this.domain, 'SAMPLE_METHOD_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        // this.loadGridData();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.sampleMethodGridComponent = this.sampleMethodGridComponent;
        this.sampleMethodGridHelper = new GridHelper(this.tipSharedService.dataService, this.sampleMethodGridContainer, this.sampleMethodGenericName, this.sampleMethodGridComponent.getGridInstance());
        this.sampleMethodGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentSampleMethodListGridData.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentSelectedIndex.bind(this.domain),
            this.domain.setCurrentSampleMethodListGridData.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentSelectedIndex.bind(this.domain)
        )
        this.loadGridData();
    }

    loadGridData() {
        if( !this.domain.originalGridData ) {
            this.domain.originalGridData = [];
        }
        if(this.domain.firstLoad) {
            this.domain.currentSampleMethodListGridData = lodash.cloneDeep(this.domain.originalGridData);
        }
        this.sampleMethodGridConfig = this.getListGridConfig();
        /* this.mapSource = new DevExpress.data.DataSource({
            "store":    sampleMethodListData.slice(),
            "paginate": false
        });
        this.timeout(() => {
            getGridInstance(this.sampleMethodGridContainer).refresh();
            getGridInstance(this.sampleMethodGridContainer).repaint();
        }, 0); */
    }

    changeSelectedRow() {
        let sampleMethodGridComponent = this.domain.sampleMethodGridComponent.getGridInstance();
        sampleMethodGridComponent.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(sampleMethodGridComponent);
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number) {
        if(rowIndex >= 0) {
            dataGrid.beginUpdate();
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            dataGrid.pageIndex(pageIndex);
            dataGrid.endUpdate();
        }
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.sampleMethodGridContainer);
        gridConfig.columns = this.sampleMethodToSampleSizeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig['bindingOptions'] = {
            "dataSource": 'results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.domain.firstLoad = false;
            this.sampleMethodGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.sampleMethodGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.sampleMethodGridDataSource.storeState(e.component, this.domain.setSampleMethodGridListState.bind(this.domain));
            /* let dataGrid = getGridInstance(this.sampleMethodGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || this.objectIsEmpty(lastSelectedRow))) {
                    e.component.selectRowsByIndexes(0);
                    let sampleMethodRowData = e.component.getSelectedRowsData(0)[0];
                    if (sampleMethodRowData) {
                        this.domain.currentSelectedRecord = sampleMethodRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentSampleMethodGridResults = this.mapSource.store()._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            this.domain.currentSampleMethodGridResults = items;
                            if (!this.domain.firstLoad && (lastSelectedRow == null || this.objectIsEmpty(lastSelectedRow))) {
                                this.domain.currentRecordIndex = 0;
                                this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
                                this.changeSelectedRow();
                            } else {
                                this.domain.firstLoad = false;
                                this.setRecord(this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex]);
                                this.changeSelectedRow();
                            }
                        });
                }
            } */
        };
        // gridConfig.stateStoring = initGridStateStoring(this, this.sampleMethodGridContainer, this.sampleMethodGenericName);
        /* gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.sampleMethodGridContainer, this.sampleMethodGenericName, this.gridConfigList, this.vari[0]);
        }; */
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    // this.uiRouter.stateService.go('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizeformview');
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedIndex = this.domain.currentSampleMethodListGridData.findIndex(item => item.planCode == e.data.planCode);
                    this.changeSelectedRow();
                }
                //this.domain.currentSelectedRecord = e.data;
                //this.setRecord(e.data);
                //this.domain.currentRecordIndex = this.domain.currentSampleMethodGridResults.indexOf(e.data);
                // this.domain.currentRecordIndex = e.rowIndex;
                // this.domain.currentSelectedRecord = this.domain.currentSampleMethodGridResults[this.domain.currentRecordIndex];
                // this.setRecord(this.domain.currentSelectedRecord);
                // this.changeSelectedRow();
            }
        };

        gridConfig.stateStoring = this.sampleMethodGridHelper.initGridStateStoring(this.domain.getSampleMethodGridListState());
        gridConfig.toolbar = this.sampleMethodGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
