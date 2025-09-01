// LINT_TAG C6719B3170EA871576A27F1AF343A8465D5EE669E9FF4E7367073F71B9C2D149
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { ApprRejectCommonController } from '../apprRejectCommon.controller';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApprRejectListService } from './apprRejectList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApprRejectDomain } from '../apprReject.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GApprReject } from 'src/sm_client/app/common/dataservice/domain/gApprReject.model';
import * as lodash from 'lodash'
import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'appr-reject-list',
	templateUrl: './apprRejectList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ],})
export class ApprRejectList extends ApprRejectCommonController implements OnInit, OnDestroy {

    apprRejectListService: ApprRejectListService;
    apprRejectGridContainer: string;
    apprRejectListGridGenericName: string;
    apprRejectListGridData: GApprReject[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    apprRejectGridConfig: TipGridConfig<any>;
    apprRejectGridHelper: GridHelper;
    domain: ApprRejectDomain;
    apprRejectGridDataSource: any;
    firstLoad: boolean;

    constructor(apprRejectListService: ApprRejectListService, angularDataService: AngularDataService, apprRejectdomain: ApprRejectDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        
        super('apprRejectList', angularDataService, navigationService, apprRejectdomain, tipSharedService);
        
        this.apprRejectListService = apprRejectListService;

        this.domain = apprRejectdomain;
        this.apprRejectListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.APPR_REJECT_LIST_GRID_CONTAINER;
        this.apprRejectGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APPR_REJECT_LIST_GRID_GENERIC_NAME;
        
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
        this.apprRejectGridHelper = new GridHelper(this.angularDataService, this.apprRejectGridContainer, this.apprRejectListGridGenericName, this.dataGrid.getGridInstance());
        this.apprRejectGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.apprRejectGridConfig = this.getListGridConfig(this);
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
        let gridConfig = GridComponent.getGridDefaultConfig(this.apprRejectGridContainer);
        gridConfig.columns = self.apprRejectListService.getListGridColumns(this.vari[0]);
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
            this.apprRejectGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.apprRejectGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.apprRejectGridDataSource.storeState(e.component, this.domain.setApprRejectGridState.bind(this.domain));
            this.setAccess();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.apprreject.apprrejectformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.currentGridDataResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.apprRejectGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.apprRejectGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }
    
}
