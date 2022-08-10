// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnProcessReportTypeListService } from './snProcessReportTypeList.service';
import {SnProcessReportTypeDomain} from '../snProcessReportType.domain';
import {UIRouter} from '@uirouter/angular';
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../../common/enums-angular";
import DataService from "../../../../../common/dataservice/dataService";
import {TipGridConfig} from "../../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../../tipBasicComponents/grid/grid.component";
import {GridHelper} from "../../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../../tipBasicComponents/grid/gridDataSource.util";
import {SnProcessReportTypeCommonController} from "../snProcessReportTypeCommon.controller";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import $log from "hlog";
import {gridDoubleClick} from "../../../../grid/grid.controller";
import lodash from "lodash";

@Component({
	selector: 'sn-process-report-type-list',
	templateUrl: './snProcessReportTypeList.html'
  })
export class SnProcessReportTypeList extends SnProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    snProcessReportTypeListService: SnProcessReportTypeListService;
    domain: SnProcessReportTypeDomain;
    dataService: DataService;
    uiRouter: UIRouter;
    vari: any[]

    gridListConfig: TipGridConfig<any>;
    gridListContainer: string;
    gridListGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    snProcessReportTypeGridHelper: GridHelper;
    snProcessReportTypeGridDataSource: TipGridDataSource<any>;

    constructor(snProcessReportTypeListService: SnProcessReportTypeListService, dataService: DataService,
                snProcessReportTypeDomain: SnProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("snProcessReportTypeList", dataService, snProcessReportTypeDomain, messageDialogBoxService, uiRouter, tipSharedService);

        this.snProcessReportTypeListService = snProcessReportTypeListService;
        this.dataService = dataService;
        this.domain = snProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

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
        this.snProcessReportTypeGridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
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
            $log.info( 'onContentReady', e );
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
            $log.info( 'onRowClick', e );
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
