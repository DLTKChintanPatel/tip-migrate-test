// LINT_TAG C6719B3170EA871576A27F1AF343A8465D5EE669E9FF4E7367073F71B9C2D149
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { TaskCodeCommonController } from '../taskCodeCommon.controller';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskCodeListService } from './taskCodeList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TaskCodeDomain } from '../taskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GTaskCode } from 'src/sm_client/app/common/dataservice/domain/gtaskCode.model';
import * as lodash from 'lodash'
import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'task-code--list',
	templateUrl: './taskCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class TaskCodeList extends TaskCodeCommonController implements OnInit, OnDestroy {

    taskCodeListService: TaskCodeListService;
    taskCodeGridContainer: string;
    taskCodeListGridGenericName: string;
    taskCodeListGridData: GTaskCode[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    taskCodeGridConfig: TipGridConfig<any>;
    taskCodeGridHelper: GridHelper;
    domain: TaskCodeDomain;
    taskCodeGridDataSource: any;
    firstLoad: boolean;

    constructor(taskCodeListService: TaskCodeListService, angularDataService: AngularDataService, taskCodedomain: TaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        
        super('taskCodeList', angularDataService, navigationService, taskCodedomain, tipSharedService);
        
        this.taskCodeListService = taskCodeListService;

        this.domain = taskCodedomain;
        this.taskCodeListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.APPR_REJECT_LIST_GRID_CONTAINER;
        this.taskCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APPR_REJECT_LIST_GRID_GENERIC_NAME;
        
        this.activate();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
       });

       this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
           this.changeSelectedRow();
      });
            
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.taskCodeGridHelper = new GridHelper(this.angularDataService, this.taskCodeGridContainer, this.taskCodeListGridGenericName, this.dataGrid.getGridInstance());
        this.taskCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentTaskCodeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentTaskCodeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.taskCodeGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.domain.createMapSource();
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskCodeGridContainer);
        gridConfig.columns = self.taskCodeListService.getListGridColumns(this.vari[0]);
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
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.taskCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.taskCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.taskCodeGridDataSource.storeState(e.component, this.domain.setTaskCodeGridState.bind(this.domain));
            this.setAccess();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.taskcode.taskcodeformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.currentTaskCodeGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.taskCodeGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.taskCodeGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }
    
}
