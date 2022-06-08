'use strict';
import $log from 'hlog';
import { EndUsePartModelCommonController } from '../endUsePartModelCommon.controller';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { EndUsePartModelListService } from './endUsePartModelList.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { EndUsePartModelDomain } from '../endUsePartModel.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GModelNumber } from '../../../../common/dataservice/domain/gModelNumber.model';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'end-use-part-model-list',
	templateUrl: './endUsePartModelList.html'
})
export class EndUsePartModelList extends EndUsePartModelCommonController implements OnInit, OnDestroy, AfterViewInit {
    endUsePartModelListService: EndUsePartModelListService;
    endUsePartModelGridContainer: string;
    endUsePartModelListGridGenericName: string;
    endUsePartModelListData: GModelNumber[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    endUsePartModelGridConfig: TipGridConfig<any>;
    $state: any;
    endUsePartModelGridHelper: GridHelper;
    endUsePartModelGridDataSource: any;

    constructor(endUsePartModelListService: EndUsePartModelListService, dataService: DataService, 
        endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("endUsePartModelList", dataService, uiRouter, endUsePartModelDomain, rootScope, messageDialogBoxService);
        
        this.endUsePartModelListService = endUsePartModelListService;

        this.endUsePartModelGridContainer = GRID_CONTAINERS_GENERIC_NAMES.END_USE_PART_MODEL_LIST_GRID_CONTAINER;
        this.endUsePartModelListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.END_USE_PART_MODEL_LIST_GRID_GENERIC_NAME;

        this.endUsePartModelListData = [];
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "END_USE_PART_MODEL_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.endUsePartModelGridHelper = new GridHelper(this.dataService, this.endUsePartModelGridContainer, this.endUsePartModelListGridGenericName, this.dataGrid.getGridInstance());
        this.endUsePartModelGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


    loadData() {
        this.endUsePartModelGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.endUsePartModelGridContainer);
        gridConfig.columns = this.endUsePartModelListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.endUsePartModelGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.endUsePartModelGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.endUsePartModelGridDataSource.storeState(e.component, this.domain.setEndUsePartModelGridState.bind(this.domain));
            this.setAccess();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go('app.codemaintenance.endUsePartModel.endUsePartModelformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.endUsePartModelGridHelper.initGridStateStoring(this.domain.getEndUsePartModelGridState());
        gridConfig.toolbar = this.endUsePartModelGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }
}
