// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnProcessReportTypeListService } from './snProcessReportTypeList.service';
import {SnProcessReportTypeDomain} from '../snProcessReportType.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {SnProcessReportTypeCommonController} from "../snProcessReportTypeCommon.controller";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';

@Component({
	selector: 'sn-process-report-type-list',
	templateUrl: './snProcessReportTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],  })
export class SnProcessReportTypeList extends SnProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    snProcessReportTypeListService: SnProcessReportTypeListService;
    domain: SnProcessReportTypeDomain;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[]

    gridListConfig: TipGridConfig<any>;
    gridListContainer: string;
    gridListGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    snProcessReportTypeGridHelper: GridHelper;
    snProcessReportTypeGridDataSource: TipGridDataSource<any>;

    constructor(snProcessReportTypeListService: SnProcessReportTypeListService, angularDataService: AngularDataService,
                snProcessReportTypeDomain: SnProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("snProcessReportTypeList", angularDataService, snProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.snProcessReportTypeListService = snProcessReportTypeListService;
        this.angularDataService = angularDataService;
        this.domain = snProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.SN_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SN_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;

    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.snProcessReportTypeGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.getSnProcessReportTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getSnProcessReportTypeList() {
        if (!this.domain.originalGridData || this.domain.originalGridData.length < 1) {
            this.snProcessReportTypeListService.getSnProcReportTypeList()
                .subscribe(data => {
                if (data.message) {
                    this.showMessageBox(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.reportTypeList;
                    this.activate();
                }
            });
        } else {
            this.activate();
        }
    }

    activate() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.snProcessReportTypeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.gridListConfig = this.getListGridConfigs(this);
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);

    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer)
        gridConfig.columns = this.snProcessReportTypeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.snProcessReportTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.snProcessReportTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.snProcessReportTypeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            this.setAccess();
            this.domain.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToGeneralTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    this.domain.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.setAccess();
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = this.snProcessReportTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.snProcessReportTypeGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
