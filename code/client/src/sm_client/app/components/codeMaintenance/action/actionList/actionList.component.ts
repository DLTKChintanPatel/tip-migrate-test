'use strict';
import $log from 'hlog';
import { ActionCommonController } from '../actionCommon.controller';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActionListService } from './actionList.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { ActionDomain } from '../action.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GActionCodes } from '../../../../common/dataservice/domain/gActionCodes.model';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import lodash from "lodash";
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';

@Component({
	selector: 'action-list',
	templateUrl: './actionList.html'
})
export class ActionList extends ActionCommonController implements OnInit, OnDestroy, AfterViewInit {
    actionListService: ActionListService;
    actionGridContainer: string;
    actionListGridGenericName: string;
    actionListData: GActionCodes[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    actionGridConfig: TipGridConfig<any>;
    $state: any;
    actionGridHelper: GridHelper;

    constructor(actionListService: ActionListService, dataService: DataService, 
        actionDomain: ActionDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("actionList", dataService, uiRouter, actionDomain, rootScope);
        
        this.actionListService = actionListService;

        this.actionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACTION_LIST_GRID_CONTAINER;
        this.actionListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACTION_LIST_GRID_GENERIC_NAME;

        this.actionListData = [];

        this.domain.createMapSource();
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
    }

    getListGridConfig(self) {
        let gridConfig = new GridComponent().getGridDefaultConfig(this.actionGridContainer);
        gridConfig.columns = self.actionListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);

            if (this.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    self.actionRowData = e.component.getSelectedRowsData()[0];
                    if (self.actionRowData) {
                        this.domain.currentSelectedRecord = self.actionRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridDataResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.originalGridDataResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.originalGridDataResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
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

        gridConfig.stateStoring = this.actionGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.actionGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }
}
