// LINT_TAG 42BB19541B822BD1461BF6DBD4563D0C6F84A35EC7491287A9BF6098BFFC46AF
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaStatusListService } from './criteriaStatusList.service';
import { CriteriaStatusService } from '../criteriaStatus.service';
import {CriteriaStatusDomain} from '../criteriaStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CriteriaStatusCommonController } from '../criteriaStatusCommon.controller';

import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'criteria-status-list',
	templateUrl: './criteriaStatusList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],  })
export class CriteriaStatusList extends CriteriaStatusCommonController implements OnInit, OnDestroy, AfterViewInit {
    criteriaStatusListService: CriteriaStatusListService;
    criteriaStatusService: CriteriaStatusService;
    criteriaStatusGridContainer: string;
    criteriaStatusGridGenericName: string;
    criteriaStatusGridData: any[];
    criteriaStatusGridDataSource: TipGridDataSource<any>;
    domain: CriteriaStatusDomain;
    criteriaStatusGridConfig: TipGridConfig<any>;
    criteriaStatusGridHelper: GridHelper;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(criteriaStatusListService: CriteriaStatusListService, angularDataService: AngularDataService,
        criteriaStatusDomain: CriteriaStatusDomain, criteriaStatusService: CriteriaStatusService, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("criteriaStatusList", angularDataService, navigationService, criteriaStatusDomain, tipSharedService);

        this.criteriaStatusListService = criteriaStatusListService;
        this.criteriaStatusService = criteriaStatusService;

        this.criteriaStatusGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COUNTRY_CODE_GRID_CONTAINER;
        this.criteriaStatusGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.COUNTRY_CODE_GRID_GENERIC_NAME;

        this.domain = criteriaStatusDomain;
        this.criteriaStatusGridData = [];
        this.navigationService = navigationService;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "CRITERIA_STATUS_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.criteriaStatusGridHelper = new GridHelper(this.angularDataService, this.criteriaStatusGridContainer, this.criteriaStatusGridGenericName, this.dataGrid.getGridInstance());
        this.criteriaStatusGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentCriteriaStatusGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentCriteriaStatusGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.domain.originalGridDataResults = this.domain.originalGridData;
        } else {
            this.domain.originalGridDataResults = [];
        }

        this.criteriaStatusGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.criteriaStatusGridContainer);
        gridConfig.columns = this.criteriaStatusService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.export = {
            "enabled": true,
            "fileName": "DataFile",
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.criteriaStatusGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.criteriaStatusGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.criteriaStatusGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };

        gridConfig.stateStoring = this.criteriaStatusGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.criteriaStatusGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.clearDomainFlags();
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}
