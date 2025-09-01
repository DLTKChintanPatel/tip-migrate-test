// LINT_TAG F46804D09E66BDEC9BA4E794C1EB56F14CBD3110CAD8FFE6509B2BDC322E56DF
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
import { ApqTypeListService } from './apqTypeList.service';
import { ApqTypeService } from '../apqType.service';
import {ApqTypeDomain} from '../apqType.domain';
import ApqTypeCommonController from '../apqTypeCommonController';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'apq-type-list',
	templateUrl: './apqTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        DownloadModuleTypeSettingsComponent,        GridComponent,        FormsModule
    ],    
  })
export class ApqTypeList extends ApqTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    apqTypeListService: ApqTypeListService;
    apqTypeService: ApqTypeService;
    apqTypeListGridContainer: string;
    apqTypeListGenericName: string;
    apqTypeGridData: any[];
    apqTypeGridDataSource: TipGridDataSource<any>;
    domain: ApqTypeDomain;
    apqTypeListCurrentGridConfig: TipGridConfig<any>;
    apqTypeGridHelper: GridHelper;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[];
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(apqTypeListService: ApqTypeListService, apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("apqTypeList", apqTypeService, apqTypeDomain, navigationService, tipSharedService);
        this.apqTypeListService = apqTypeListService;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.apqTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_TYPE_LIST_GRID_CONTAINER;
        this.apqTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_TYPE_LIST_GRID_GENERIC_NAME;
        
        this.subscribeToEventQueueService(this.domain, "APQ_TYPE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "APQ_SHOW_HISTORY_CHANGED", () => {
            this.domain.createMapSource();
            this.domain.dataGrid.getGridInstance().refresh();
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.apqTypeGridHelper = new GridHelper(this.angularDataService, this.apqTypeListGridContainer, this.apqTypeListGenericName, this.dataGrid.getGridInstance());
        this.domain.apqTypeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentApqTypeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentApqTypeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.apqTypeGridData.length == 0 && !this.domain.showHistory) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.apqTypeListService.getApqTypeList(params).subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.apqTypeList && data.apqTypeList.length > 0) {
                        let dateModifiedData = data.apqTypeList.map(row => {
                            this.prepareDataForUi(row);
                            return row;
                        });
                        this.domain.apqTypeGridOriginalData = dateModifiedData;
                        this.domain.apqTypeGridData = lodash.cloneDeep(dateModifiedData);
                        this.domain.apqTypeGridResults = lodash.cloneDeep(this.domain.apqTypeGridData);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecordOriginalData = this.domain.apqTypeGridResults[0];
                        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
                        this.domain.createMapSource();
                    } else {
                        this.domain.apqTypeGridData = [];
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecordOriginalData = {};
                        this.domain.currentSelectedRecord = {};
                    }
                    this.setScreenReadOnly();
                }
            });
        }
        this.apqTypeListCurrentGridConfig = this.getApqTypeListCurrentGridConfig();
    }

    getApqTypeListCurrentGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqTypeListGridContainer);
        gridConfig.columns = this.apqTypeListService.getApqTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling.mode = "infinite";

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.domain.apqTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.apqTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.domain.apqTypeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };
        gridConfig.stateStoring = this.apqTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.apqTypeGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.apqtype.apqtypeactivation')]));
                } else {
                    this.setRecord(e.data);
                    this.domain.currentRecordIndex = this.domain.apqTypeGridResults.indexOf(e.data);
                    // this.changeSelectedRow();
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance(this.apqTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('APQ', businessUnit, selectedModuleType);
    }
}
