// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaProcessReportTypeListService } from './caProcessReportTypeList.service';
import {CaProcessReportTypeDomain} from '../caProcessReportType.domain';
import {UIRouter} from '@uirouter/angular';
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../../../common/enums-angular";
import DataService from "../../../../../../common/dataservice/dataService";
import {TipGridConfig} from "../../../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../../../tipBasicComponents/grid/grid.component";
import {GridHelper} from "../../../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../../../tipBasicComponents/grid/gridDataSource.util";
import {CaProcessReportTypeCommonController} from "../caProcessReportTypeCommon.controller";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import $log from "hlog";
import {gridDoubleClick} from "../../../../../grid/grid.controller";
import lodash from "lodash";
import {CaProcessReportRequestDTO} from "../../../../../../common/dataservice/dto/caProcessReportRequestDTO.model";

@Component({
	selector: 'ca-process-report-type-list',
	templateUrl: './caProcessReportTypeList.html'
  })
export class CaProcessReportTypeList extends CaProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    caProcessReportTypeListService: CaProcessReportTypeListService;
    domain: CaProcessReportTypeDomain;
    dataService: DataService;
    uiRouter: UIRouter;
    vari: any[]

    gridListConfig: TipGridConfig<any>;
    gridListContainer: string;
    gridListGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    caProcessReportTypeGridHelper: GridHelper;
    caProcessReportTypeGridDataSource: TipGridDataSource<any>;

    constructor(caProcessReportTypeListService: CaProcessReportTypeListService, dataService: DataService,
                caProcessReportTypeDomain: CaProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caProcessReportTypeList", dataService, caProcessReportTypeDomain, messageDialogBoxService, uiRouter, tipSharedService);

        this.caProcessReportTypeListService = caProcessReportTypeListService;
        this.dataService = dataService;
        this.domain = caProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.caProcessReportTypeGridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.getCaProcessReportTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getCaProcessReportTypeList() {
        if (!this.domain.originalGridData || this.domain.originalGridData.length < 1) {
            let params : CaProcessReportRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "queryLbu":     this.showChildBUCheckBox(),
            };
            this.caProcessReportTypeListService.getCaProcessReportList(params)
                .subscribe(data => {
                if (data.message) {
                    this.showMessageBox(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.caProcessReportList;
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
        this.caProcessReportTypeGridDataSource = new TipGridDataSource(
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
        gridConfig.columns = this.caProcessReportTypeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.caProcessReportTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.caProcessReportTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.caProcessReportTypeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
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
        gridConfig.stateStoring = this.caProcessReportTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.caProcessReportTypeGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
