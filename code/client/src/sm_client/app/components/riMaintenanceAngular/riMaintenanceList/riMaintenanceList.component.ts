// LINT_TAG 951031106FA66DF2C6F2C6F66B4FD88EA4BAE2EF60EC27237DE2E2052E97E2E5
'use strict';
import $log from 'hlog';
import RiMaintenanceController from '../riMaintenance.controller';
// import GridController from '../../grid/grid.controller';
// import {
//     getGridInstance,
//     getToolBarConfig,
//     initGridStateStoring,
//     gridDoubleClick,
//     activatePivotGrid,
//     updatePivotGridConfig,
//     getAllSortOptions
// } from '../../grid/grid.controller';

import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';

import { gridDoubleClick } from '../../tipBasicComponents/grid/grid.component'

import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
// import { IpInspectCommonController } from '../ipInspectCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
// import { IpInspectDomain } from '../ipInspect.domain';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// import { IpInspectService } from '../ipInspect.service';
// import { ipInspectListService } from './ipInspectList.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { ItemMasterControlFindFormComponent } from '../../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { TipSfeClockComponent } from '../../common/tipSfeClockAngular/tipSfeClock.component';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { IpTypeParamsDomain } from '../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { RiMaintenanceListService } from './riMaintenanceList.service';
import { ReceivingInspectionService } from '../riMaintenance.service';
import { riMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';

@Component({
    templateUrl: './riMaintenanceList.html',
    selector: 'ri-maintenance-list'
})
export class ReceivingInspectionList extends riMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    // ipListService: ipInspectListService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    partHoldChecks: any[];
    firstLoad: boolean;
    ipInspectListgridCanEdit: boolean;
    partOnHold: boolean;
    selectedPartNumber: any;
    selectedDescription: any;
    userHasSkillLevel: boolean;
    selectedPartOnHold: boolean;
    results: any;
    disabledMessage: any;
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    passedQuery: any;
    autoLoad: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    sfedomain: any;
    gridContainer: string;
    ipListGenericName: string;
    ipInspectListGridConfig: TipGridConfig<any>;
    goingToStateWithoutSaving: any;
    goingToStateParam: any;
    standardAuditObjectiveAttachSettings: any;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    // @ViewChild(ItemMasterControlFindFormComponent) set itemMasterControlFormInit(element: ItemMasterControlFindFormComponent) {
    //     this.domain.itemMasterControlForm.componentSetter(element);
    // }
    // @ViewChild(TipSfeClockComponent) set tipSfeClockInit(element: TipSfeClockComponent) {
    //     this.domain.tipSfeClockComponent.componentSetter(element);
    // }
    @ViewChild(GridComponent) dataGrid: GridComponent;
    ipInspectListGridHelper: GridHelper;

    //
    riMaintenanceGridContainer: string;
    riMaintenanceGenericName: string;
    savedQuery: any;
    riMaintenanceGridConfig: TipGridConfig<any>;

    constructor(public domain: RiMaintenanceDomain, receivingInspectionService: ReceivingInspectionService, 
        public riMaintenanceListService: RiMaintenanceListService, public tipSharedService: TipSharedService) {
		super('riMaintenanceList', receivingInspectionService, domain, tipSharedService);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // this.uiRouter = tipSharedService.uiRouter;
        this.stateInfoService = tipSharedService.stateInfoService;
        // this.domain.externalDomain = shopFloorExecutionDomain;
    }

    ngOnInit(): void {
        this.riMaintenanceGridContainer = this.enums.RI_MAINTENANCE_LIST_GRID_CONTAINER;
        this.riMaintenanceGenericName = this.enums.RI_MAINTENANCE_LIST_GENERIC_NAME;
        this.savedQuery = null;

        let self = this;

       

        // this.createMapSource();

        this.riMaintenanceGridConfig = this.getListGridConfig(this);
        0;
        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.queryArg = {
            "queryType":    'RI_M',
            "accessName":   '',
            "useDefault":   true,
            // "loadFunction": this.handleQuery,
            "autoLoad":     true,
            "addCol":       this.addCol
        };

        this.subscribeToEventQueueService(this.domain, 'RI_MAINTENANCE_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        // this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
        //     this.domain.dispatchEvent("PREP_QUERYBUILDER", this.queryArg);
        // });

        this.subscribeToEventQueueService(this.domain, 'RI_MAINTENANCE_RECORD_DELETED', () => {
            // this.createMapSource();
        });

        this.domain.firstRILoad = true;
    }

    ngAfterViewInit(): void {
        // this.loadPivotGrid = true;
        // this.domain.dataGrid = this.dataGrid;
        // this.ipInspectListGridHelper = new GridHelper(this.dataService, this.gridContainer, this.ipListGenericName, this.dataGrid.getGridInstance());
        // this.domain.ipInspectListGridDataSource = new TipGridDataSource(
        //     this.domain.getOriginalGridData.bind(this.domain),
        //     this.domain.getCurrentGridResults.bind(this.domain),
        //     this.domain.getSelectedListRow.bind(this.domain),
        //     this.domain.getCurrentRecordIndex.bind(this.domain),
        //     this.domain.setCurrentGridResults.bind(this.domain),
        //     this.domain.setSelectedListRow.bind(this.domain),
        //     this.domain.setCurrentRecordIndex.bind(this.domain)
        // );

        this.ipInspectListGridConfig = this.getListGridConfig( this.vari[0] );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    refreshList() {
        if (this.savedQuery) {
            this.loadRIListGrid(this.savedQuery);
        }
    }

    handleQuery(params) {
        if (params) {
            //params.skippable = "F";
            if (this.domain && this.domain.queryCheckBoxData) {
                params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
                params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
                params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
                params.waitingSourceInspection = this.domain.queryCheckBoxData.waitingSourceInspection;
                params.startedSourceInspection = this.domain.queryCheckBoxData.startedSourceInspection;
                params.completedSourceInspection = this.domain.queryCheckBoxData.completedSourceInspection;
                if ( this.domain.queryCheckBoxData.skippable ) {
                    params.skippable = "T";
                } else if ( this.domain.queryCheckBoxData.skippable === false) {
                    params.skippable = "F";
                }
            }
            this.savedQuery = lodash.cloneDeep(params);
            this.loadRIListGrid(params);
        }
    }

    loadRIListGrid(params) {
        let self = this;
        $log.info(`queryRIList start: ${new Date().getTime() - this.domain.startMs}`);
        this.riMaintenanceListService.queryRIList(params).subscribe( data => {
            $log.info(`queryRIList received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info("queryRIList result: ", data);
            if ( data.message && data.messageType != "INFO") {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message) {
                    let warningMessage = self.getVariMessage(data.message);
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
                self.domain.clear();
                self.domain.riMaintenanceListData = data.riRecords;
                // self.createMapSource();
                // self.filter = null;
                // self.sortOptions = null;
                self.clearGridSelection();
            }
        });
    }

    // createMapSource() {
    //     this.mapSource = new DevExpress.data.DataSource({
    //         "store":    this.domain.riMaintenanceListData.slice(),
    //         "paginate": false
    //     });
    //     this.domain.currentRiMaintenanceGridResults = this.mapSource.store()._array.slice();
    //     this.sortOptions = null;
    //     this.filter = null;
    // }

    warningClickOk() {
        // nothing at the moment
    }

    changeSelectedRow() {
        // let dataGrid = getGridInstance(this.riMaintenanceGridContainer);
        // dataGrid.selectRows(this.domain.currentSelectedRI, false);
        // this.scrollToSelectedListRow(dataGrid, this.domain.currentRIIndex);
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMaintenanceGridContainer);
        // gridConfig.columns = self.riMaintenanceListService.getListGridColumns(this.vari[0]);
        // gridConfig.columnAutoWidth = true;
        // gridConfig.wordWrapEnabled = true;
        // gridConfig.export = {
        //     "enabled": true
        // };
        // gridConfig.scrolling = {
        //     "mode": 'virtual'
        // };
        // gridConfig.paging = {
        //     "enabled":  false,
        //     "pageSize": 10
        // };
        // gridConfig.scrolling.columnRenderingMode = 'virtual';
        // // gridConfig.scrolling.rowRenderingMode = 'virtual';
        // gridConfig.height = 500;
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
        // let superOnContentReady = gridConfig.onContentReady;
        // gridConfig.onContentReady = (e) => {
        //     $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
        //     e.component.beginUpdate();
        //     $log.info('onContentReady');
        //     superOnContentReady(e, true);

        //     if (self.domain.riMaintenanceListData.length > 0) {
        //         if (self.domain.firstRILoad) {
        //             self.domain.firstRILoad = false;
        //             self.domain.currentRiMaintenanceGridResults = self.mapSource.store()._array.slice();

        //             if (!angular.equals(self.domain.gridSettings, {})) {
        //                 self.domain.gridSettings.selectedRowKeys = [];
        //                 e.component.state(self.domain.gridSettings);
        //             }

        //             let keys = e.component.getSelectedRowKeys();
        //             if (keys.length == 0 && (self.domain.currentSelectedRI == null || angular.equals(self.domain.currentSelectedRI, {}))) {
        //                 self.domain.currentSelectedRI = self.domain.currentRiMaintenanceGridResults[0];
        //             }
        //             self.domain.currentRIIndex = self.domain.currentRiMaintenanceGridResults.indexOf(self.domain.currentSelectedRI);
        //             if (self.domain.currentRIIndex >= 0) {
        //                 self.changeSelectedRow();
        //                 super.initializeRiRecord();
        //             }
        //         }

        //         let newFilter = e.component.getCombinedFilter();
        //         let newSortOptions = getAllSortOptions(e.component);

        //         let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

        //         if (isFilterOrSortChanged) {
        //             self.filter = newFilter;
        //             self.sortOptions = newSortOptions;
        //             self.mapSource.filter(self.filter ? self.filter : null);
        //             self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

        //             self.domain.currentRiMaintenanceGridResults = self.mapSource.store()._array.slice();

        //             self.mapSource.load().done((items) => {
        //                 $log.info('My filtered datasource', items);
        //                 self.domain.currentRiMaintenanceGridResults = items;
        //                 self.setRecordAfterSortOrFilterChanged();
        //             });
        //         }
        //     }
        //     self.domain.gridSettings = e.component.state();
        //     e.component.endUpdate();
        //     $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        // };
        // gridConfig.stateStoring = initGridStateStoring(self, self.riMaintenanceGridContainer, self.riMaintenanceGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.riMaintenanceGridContainer, self.riMaintenanceGenericName, self.gridConfigList, self.vari[0]);
        //     let mr = {
        //         "location": "before",
        //         "widget":   "dxButton",
        //         "options":  {
        //             "hint":    self.vari[0].REFRESH,
        //             "icon":    "refresh",
        //             "onClick": function () {
        //                 self.refreshList();
        //             },
        //         },
        //         "style": "padding-bottom: 6px"
        //     };
        //     e.toolbarOptions.items.unshift(mr);
        // };
        // gridConfig.onRowClick = (e) => {
        //     if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
        //         if (this.doubleClickDelay) {
        //             this.doubleClickDelay = false;
        //             this.domain.currentSelectedRI = e.data;
        //             this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.data);
        //             this.domain.modifiedRiIdentRec = {};
        //             super.initializeRiRecord();
        //             this.changeSelectedRow();
        //             this.timeout(() => {
        //                 this.$state.go("app.rimaintenance.rimaintenanceidentification");
        //             }, 300);
        //         } else {
        //             if (!this.doubleClickDelay) {
        //                 this.doubleClickDelay = true;
        //                 this.timeout(() => {
        //                     if (this.doubleClickDelay) {
        //                         this.doubleClickDelay = false;
        //                         this.domain.currentSelectedRI = e.data;
        //                         this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.data);
        //                         this.domain.modifiedRiIdentRec = {};
        //                         super.initializeRiRecord();
        //                         this.changeSelectedRow();
        //                     }
        //                 }, 305);
        //             }
        //         }
        //     }
        // };

        // gridConfig.onSelectionChanged = (e) => {
        //     if (e.selectedRowsData.length > 0) {
        //         self.domain.currentSelectedRI = e.selectedRowsData[0];
        //         self.domain.currentRIIndex = self.domain.currentRiMaintenanceGridResults.indexOf(e.selectedRowsData[0]);
        //     } else {
        //         self.clearGridSelection();
        //     }
        // };

        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRIIndex = -1;
        this.domain.currentSelectedRI = null;
        // let dataGrid = getGridInstance(this.riMaintenanceGridContainer);
        // if (dataGrid) {
        //     let keys = dataGrid.getSelectedRowKeys();
        //     dataGrid.deselectRows(keys);
        // }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(this.domain.currentSelectedRI);
        if (this.domain.currentRIIndex == -1) {
            if (this.domain.currentRiMaintenanceGridResults.length > 0) {
                this.domain.currentRIIndex = 0;
                this.domain.currentSelectedRI = this.domain.currentRiMaintenanceGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        // super.initializeRiRecord();
        this.changeSelectedRow();
    }

    isSourceInspActive() {
        return this.domain.riSetup && this.domain.riSetup.activateSrcInsp == 'T';
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    clearQuery(): void {
        this.savedQuery = null;
    }

}
