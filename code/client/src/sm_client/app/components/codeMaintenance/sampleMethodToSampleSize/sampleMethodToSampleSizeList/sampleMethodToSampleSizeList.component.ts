// LINT_TAG 1E62EE6FA274539B3CD53727C8A4A125D81A20714EF392D7D275E22ED6E9A36B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { SampleMethodToSampleSizeCommonController } from '../sampleMethodToSampleSizeCommon.controller';
import { SampleMethodToSampleSizeListService } from './sampleMethodToSampleSizeList.service';
import { SampleMethodToSampleSizeDomain } from '../sampleMethodToSampleSize.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import dxDataGrid from 'devextreme/ui/data_grid';
import { GSamplePlansDTO } from 'src/sm_client/app/common/dataservice/dto/gSamplePlansDTO.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/GSamplePlans.model';

@Component({
    selector: 'sample-method-to-sample-size-list',
    templateUrl: './sampleMethodToSampleSizeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})
export class SampleMethodToSampleSizeList extends SampleMethodToSampleSizeCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: SampleMethodToSampleSizeDomain;
    sampleMethodToSampleSizeListService: SampleMethodToSampleSizeListService;
    sampleMethodGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sampleMethodGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sampleMethodGridConfig: TipGridConfig<GSamplePlans>;
    sampleMethodGridHelper: GridHelper;
    sampleMethodGridDataSource: TipGridDataSource<GSamplePlans>;

    @ViewChild(GridComponent) sampleMethodDataGrid: GridComponent;
    sampleMethodGridData: GSamplePlansDTO[];

    constructor(sampleMethodToSampleSizeListService: SampleMethodToSampleSizeListService, sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain, tipSharedService: TipSharedService) {
        super("sampleMethodToSampleSizeList", sampleMethodToSampleSizeDomain, tipSharedService);
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeListService = sampleMethodToSampleSizeListService;

    }
    ngOnInit(): void {
        super.onInit();
    
        this.subscribeToEventQueueService(this.domain, 'SAMPLE_METHOD_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.sampleMethodGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER;
        this.sampleMethodGenericName = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME;
        this.sampleMethodDataGrid = this.sampleMethodDataGrid;
        this.sampleMethodGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.sampleMethodGridContainer, this.sampleMethodGenericName, this.sampleMethodDataGrid.getGridInstance());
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

    loadGridData(): void {
        if( !lodash.size(this.domain.originalGridData) ) { // lodash.size
            this.domain.originalGridData = [];
        }
        if(this.domain.firstLoad) {
            this.domain.currentSampleMethodListGridData = lodash.cloneDeep(this.domain.originalGridData);
        }
        this.sampleMethodGridConfig = this.getListGridConfig();
    }

    changeSelectedRow(): void {
        let sampleMethodDataGrid = this.sampleMethodDataGrid.getGridInstance();
        sampleMethodDataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(sampleMethodDataGrid);
    }

    getListGridConfig(): TipGridConfig<GSamplePlans> {
        let gridConfig: TipGridConfig<GSamplePlans> = GridComponent.getGridDefaultConfig<GSamplePlans>(this.sampleMethodGridContainer);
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
            // TODO: Fix hlog usage - $log.info('onContentReady');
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
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    // check below line. maybe banan vul ase.
                    this.domain.currentSelectedIndex = this.domain.currentSampleMethodListGridData.findIndex(item => item.gSamplePlansPk == e.data.gSamplePlansPk);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.sampleMethodGridHelper.initGridStateStoring(this.domain.getSampleMethodGridListState());
        gridConfig.toolbar = this.sampleMethodGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
