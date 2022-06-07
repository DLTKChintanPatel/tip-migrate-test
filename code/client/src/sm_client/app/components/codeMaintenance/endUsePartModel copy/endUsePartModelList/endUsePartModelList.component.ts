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
import { GActionCodes } from '../../../../common/dataservice/domain/gActionCodes.model';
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
    actionGridContainer: string;
    actionListGridGenericName: string;
    actionListData: GActionCodes[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    actionGridConfig: TipGridConfig<any>;
    $state: any;
    actionGridHelper: GridHelper;
    actionGridDataSource: any;

    constructor(endUsePartModelListService: EndUsePartModelListService, dataService: DataService, 
        endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("actionList", dataService, uiRouter, endUsePartModelDomain, rootScope, messageDialogBoxService);
        
        this.endUsePartModelListService = endUsePartModelListService;

        this.actionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACTION_LIST_GRID_CONTAINER;
        this.actionListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACTION_LIST_GRID_GENERIC_NAME;

        this.actionListData = [];
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "ACTION_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.actionGridHelper = new GridHelper(this.dataService, this.actionGridContainer, this.actionListGridGenericName, this.dataGrid.getGridInstance());
        this.actionGridDataSource = new TipGridDataSource(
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
        this.actionGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.actionGridContainer);
        gridConfig.columns = self.actionListService.getListGridColumns(this.vari[0]);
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
            this.actionGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.actionGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.actionGridDataSource.storeState(e.component, this.domain.setActionGridState.bind(this.domain));
            this.setAccess();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go('app.codemaintenance.action.actionformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.actionGridHelper.initGridStateStoring(this.domain.getActionGridState());
        gridConfig.toolbar = this.actionGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }
}
