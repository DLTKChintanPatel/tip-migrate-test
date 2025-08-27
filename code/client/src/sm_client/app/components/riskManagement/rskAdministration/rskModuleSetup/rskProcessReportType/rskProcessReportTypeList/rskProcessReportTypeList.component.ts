// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskProcessReportTypeListService } from './rskProcessReportTypeList.service';
import {RskProcessReportTypeDomain} from '../rskProcessReportType.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {RskProcessReportTypeCommonController} from "../rskProcessReportTypeCommon.controller";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
// TODO: Fix hlog import - import $log from "hlog";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import * as lodash from 'lodash';

@Component({
	selector: 'rsk-process-report-type-list',
	templateUrl: './rskProcessReportTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
  })
export class RskProcessReportTypeList extends RskProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    rskProcessReportTypeListService: RskProcessReportTypeListService;
    domain: RskProcessReportTypeDomain;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[]

    gridListConfig: TipGridConfig<any>;
    gridListContainer: string;
    gridListGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    rskProcessReportTypeGridHelper: GridHelper;
    rskProcessReportTypeGridDataSource: TipGridDataSource<any>;

    constructor(rskProcessReportTypeListService: RskProcessReportTypeListService, angularDataService: AngularDataService,
                rskProcessReportTypeDomain: RskProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("rskProcessReportTypeList", angularDataService, rskProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.rskProcessReportTypeListService = rskProcessReportTypeListService;
        this.angularDataService = angularDataService;
        this.domain = rskProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;

    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.rskProcessReportTypeGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.getRskProcessReportTypeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getRskProcessReportTypeList() {
        if (!this.domain.originalGridData || this.domain.originalGridData.length < 1) {
            let params : BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.rskProcessReportTypeListService.getRskProcessReportList(params)
                .subscribe(data => {
                if (data.message) {
                    this.showMessageBox(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.rskProcessReportList;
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
        this.rskProcessReportTypeGridDataSource = new TipGridDataSource(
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
        gridConfig.columns = this.rskProcessReportTypeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.rskProcessReportTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.rskProcessReportTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.rskProcessReportTypeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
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
        gridConfig.stateStoring = this.rskProcessReportTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.rskProcessReportTypeGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
