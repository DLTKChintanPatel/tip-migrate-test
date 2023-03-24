import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { StateParams, UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { InspectionLevelToLotQtyCommonController } from "../inspectionLevelToLotQtyCommon.controller";
import { InspectionLevelToLotQtyDomain } from "../inspectionLevelToLotQty.domain";
import { InspectionLevelListService } from "./inspectionLevelList.service";
import lodash from "lodash";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";

@Component({
    selector: 'inspection-level-list',
    templateUrl: './inspectionLevelList.html',
})

export class InspectionLevelList extends InspectionLevelToLotQtyCommonController implements OnInit, OnDestroy{
    inspectionLevelListService: InspectionLevelListService;
    dataService: DataService;
    domain: InspectionLevelToLotQtyDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    inspectionLevelListGridContainer: string;
    inspectionLevelListGenericName: string;
    // inspectionLevelHistoryGridContainer: string;
    // inspectionLevelHistoryGenericName: string;
    stateParams: StateParams;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;

    constructor(inspectionLevelListService: InspectionLevelListService, dataService: DataService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("inspectionLevelList", dataService, uiRouter, inspectionLevelToLotQtyDomain, tipSharedService);
        this.inspectionLevelListService = inspectionLevelListService;
        this.dataService = dataService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();

        this.inspectionLevelListGridContainer = "ri" + this.enums.INSPECTION_LEVEL_LIST_GRID_CONTAINER;
        this.inspectionLevelListGenericName = "ri" + this.enums.INSPECTION_LEVEL_LIST_GENERIC_NAME;
        // this.inspectionLevelHistoryGridContainer = "ri" + this.enums.INSPECTION_LEVEL_HISTORY_GRID_CONTAINER;
        // this.inspectionLevelHistoryGenericName = "ri" + this.enums.INSPECTION_LEVEL_HISTORY_GRID_GENERIC_NAME;
        this.domain.inspectionLevelGridData = [];
        let self = this;

        this.stateParams = this.tipSharedService.uiRouter.globals.params;
		if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }

        this.domain.isScreenReadOnly = this.domain.accessType != 'E';

        // this.loadInspectionLevelList().then(() => {
        //     this.domain.createMapSource();
        //     this.loadData();
        // });
        this.loadInspectionLevelList();

        this.subscribeToEventQueueService(this.domain,  'tip:logout', () => {
            $log.info( "inspectionLevelList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if (lodash.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        this.subscribeToEventQueueService(this.domain, 'INSPECTION_LEVEL_RECORD_CHANGED', ()=> {
            //self.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'UPDATED_INSPECTION_LEVEL_LIST', ()=> {
            //getGridInstance(this.inspectionLevelListGridContainer).refresh();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        //this.inspectionLevelListCurrentGridConfig = this.getInspectionLevelListCurrentGridConfig(this);
    }

    // getInspectionLevelListCurrentGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig.columns = self.inspectionLevelListService.getInspectionLevelListCurrentGridColumns(this.vari[0]);
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.export = {
    //         "enabled": true
    //     };
    //     gridConfig.scrolling = {
    //         "mode": 'infinite'
    //     };
    //     gridConfig.paging = {
    //         "enabled": false
    //     };
    //     gridConfig.height = 500;
    //     gridConfig.bindingOptions = {
    //         "dataSource": 'vm.results'
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady');
    //         superOnContentReady(e);
    //         let dataGrid = getGridInstance(self.inspectionLevelListGridContainer);

    //         if (this.domain.inspectionLevelGridData.length > 0) {
    //             let filter = dataGrid.getCombinedFilter();
    //             $log.info('filter', filter);
    //             let sortOptions = getAllSortOptions(dataGrid);
    //             let lastSelectedRow = self.domain.currentSelectedRecord;
    //             let keys = dataGrid.getSelectedRowKeys();
    //             if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
    //                 e.component.selectRowsByIndexes(0);
    //                 self.inspectionLevelRowData = e.component.getSelectedRowsData(0)[0];
    //                 if (self.inspectionLevelRowData) {
    //                     this.domain.currentSelectedRecord = self.inspectionLevelRowData;
    //                     this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
    //                     this.changeSelectedRow();
    //                 }
    //             } else if (lastSelectedRow) {
    //                 this.changeSelectedRow();
    //             }

    //             self.domain.mapSource.filter(filter ? filter : null);
    //             self.domain.mapSource.sort(sortOptions ? sortOptions : null);

    //             self.domain.inspectionLevelGridResults = self.domain.mapSource.store()._array;

    //             if (filter || sortOptions || self.isFilteredOrSorted) {
    //                 self.isFilteredOrSorted = filter || sortOptions;
    //                 self.domain.mapSource.load()
    //                     .done(function (items) {
    //                         $log.info('My filtered datasource', items);
    //                         self.domain.inspectionLevelGridResults = items;
    //                         if (!self.domain.firstLoad) {
    //                             let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
    //                             if (newCurrentRecordIndex === -1) {
    //                                 self.domain.currentRecordIndex = 0;
    //                                 self.setRecord(self.domain.inspectionLevelGridResults[self.domain.currentRecordIndex]);
    //                                 self.changeSelectedRow();
    //                             } else {
    //                                 self.domain.currentRecordIndex = newCurrentRecordIndex;
    //                             }
    //                         } else {
    //                             self.domain.firstLoad = false;
    //                         }
    //                     });
    //             }
    //         }
    //     };
    //     gridConfig.stateStoring = initGridStateStoring(self, self.inspectionLevelListGridContainer, self.inspectionLevelListGenericName);
    //     gridConfig.onToolbarPreparing = (e) => {
    //         getToolBarConfig(e, self, self.inspectionLevelListGridContainer, self.inspectionLevelListGenericName, self.inspectionLevelListCurrentGridConfig, self.vari[0]);
    //     };
    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             if (gridDoubleClick(e)) {
    //                 this.$state.go('app.riinspectionleveltolotqty.inspectionlevellotqtyrel');
    //             } else {
    //                 this.domain.currentSelectedRecord = e.data;
    //                 this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
    //                 this.domain.currentRecordIndex = this.domain.inspectionLevelGridResults.indexOf(e.data);
    //                 this.changeSelectedRow();
    //             }
    //         }
    //     };

    //     return gridConfig;
    // }

    // changeSelectedRow() {
    //     let dataGrid = getGridInstance(this.inspectionLevelListGridContainer);
    //     dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    //     let element = dataGrid.getRowElement(dataGrid.getRowIndexByKey(this.domain.currentSelectedRecord));
    //     dataGrid.getScrollable().scrollToElement(element);
    // }

    loadInspectionLevelList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        return this.inspectionLevelListService.getInspectionLevelListForCodeMaintenance(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.inspectionLevelGridData = data.inspectionLevelList;
                if (this.domain.inspectionLevelGridData.length) {
                    this.domain.currentSelectedRecord = this.domain.inspectionLevelGridData[0];
                }
                this.domain.dispatchEvent('UPDATED_INSPECTION_LEVEL_LIST');
            }
            this.domain.createMapSource();
            this.loadData();
        });
    }
}