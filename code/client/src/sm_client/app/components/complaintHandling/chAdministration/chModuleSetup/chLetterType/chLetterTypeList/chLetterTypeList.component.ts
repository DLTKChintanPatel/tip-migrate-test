import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ChLetterTypeCommonController } from "../chLetterTypeCommon.controller";
import { ChLetterTypeDomain } from "../chLetterType.domain";
import { ChLetterTypeListService } from "./chLetterTypeList.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { ChStandardLetter } from "src/sm_client/app/common/dataservice/domain/chStandardLetter.model";
import { getGridInstance, GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Component({
    selector: 'ch-letter-type-list',
    templateUrl: './chLetterTypeList.html',
})

export class ChLetterTypeList extends ChLetterTypeCommonController implements OnInit, OnDestroy, AfterViewInit{
    chLetterTypeListService: ChLetterTypeListService;
    dataService: DataService;
    domain: ChLetterTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    chLetterTypeListData: ChStandardLetter[];

    chLetterTypeGridContainer: string;
    chLetterTypeGenericName: string;
    chLetterTypeGridConfig: any;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<any>;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(chLetterTypeListService: ChLetterTypeListService, dataService: DataService, chLetterTypeDomain: ChLetterTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("chLetterTypeList", dataService, uiRouter, chLetterTypeDomain, tipSharedService);
        this.chLetterTypeListService = chLetterTypeListService;
        this.dataService = dataService;
        this.domain = chLetterTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.chLetterTypeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_LETTER_TYPE_LIST_GRID_CONTAINER;
        this.chLetterTypeGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_LETTER_TYPE_LIST_GRID_GENERIC_NAME;

        if (this.domain.loadGrid) {
            this.domain.loadGrid = false;
            this.loadData();
        } else {
            this.loadGridData();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.dataService, this.chLetterTypeGridContainer, this.chLetterTypeGenericName, this.dataGrid.getGridInstance());
    }

    loadData() {
        let params : BaseRequestDTO = {
            businessUnit: this.userData.businessUnit,
            queryLbu:     this.showChildBUCheckBox()
        };
        this.chLetterTypeListService.getChLetterTypeList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let modifiedData = data.chLetterTypeList.map(row => {
                    return this.convertStringToBoolean(row);
                });
                this.domain.originalGridData = modifiedData;
                this.loadGridData();
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = this.domain.getDataGrid().getGridInstance();
        dataGrid.selectRows([this.domain.getCurrentSelectedRecord()], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.getCurrentRecordIndex(), this.domain.getCurrentSelectedRecord());
    }

    loadGridData() {
        if (this.domain.originalGridData) {
            this.chLetterTypeListData = this.domain.originalGridData;
        } else {
            this.chLetterTypeListData = [];
        }
        this.domain.loadIntroductionMemo = true;
        this.domain.loadClosingMemo = true;
        this.chLetterTypeGridConfig = this.getListGridConfig();
    }

     getListGridConfig() {
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig.columns = self.chLetterTypeListService.getListGridColumns(this.vari[0]);
    //     gridConfig.export = {
    //         "enabled": true
    //     };
    //     gridConfig.scrolling = {
    //         "mode": 'infinite'
    //     };
    //     gridConfig.height = 500;
    //     gridConfig.bindingOptions = {
    //         "dataSource": 'vm.results'
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady');
    //         superOnContentReady(e);
    //         let dataGrid = getGridInstance(self.chLetterTypeGridContainer);

    //         if (this.domain.originalGridData.length > 0) {
    //             let filter = dataGrid.getCombinedFilter();
    //             $log.info('filter', filter);
    //             let sortOptions = dataGrid.getDataSource().sort();

    //             let lastSelectedRow = self.domain.currentSelectedRecord;
    //             let keys = dataGrid.getSelectedRowKeys();
    //             if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
    //                 e.component.selectRowsByIndexes(0);
    //                 self.chLetterTypeRowData = e.component.getSelectedRowsData(0)[0];
    //                 if (self.chLetterTypeRowData) {
    //                     this.domain.currentSelectedRecord = self.chLetterTypeRowData;
    //                     this.domain.modifiedRecord = angular.copy(this.domain.currentSelectedRecord);
    //                 }
    //             } else if (lastSelectedRow) {
    //                 this.changeSelectedRow();
    //             }

    //             self.mapSource.filter(filter ? filter : null);
    //             self.mapSource.sort(sortOptions ? sortOptions : null);

    //             self.domain.currentChLetterTypeGridResults = self.mapSource.store()._array;

    //             if (filter || sortOptions) {
    //                 self.mapSource.load()
    //                     .done(function (items) {
    //                         $log.info('My filtered datasource', items);
    //                         self.domain.currentChLetterTypeGridResults = items;
    //                         if (!self.domain.firstLoad) {
    //                             self.domain.currentRecordIndex = 0;
    //                             self.setRecord(self.domain.currentChLetterTypeGridResults[self.domain.currentRecordIndex]);
    //                             self.changeSelectedRow();
    //                         } else {
    //                             self.domain.firstLoad = false;
    //                         }
    //                     });
    //             }
    //         }
    //     };
    //     gridConfig.stateStoring = initGridStateStoring(self, self.chLetterTypeGridContainer, self.chLetterTypeGenericName);
    //     gridConfig.onToolbarPreparing = (e) => {
    //         getToolBarConfig(e, self, self.chLetterTypeGridContainer, self.chLetterTypeGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns);
    //     };
    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             if (gridDoubleClick(e)) {
    //                 this.$state.go('app.chlettertype.chlettertypegeneral');
    //             }
    //             this.domain.currentSelectedRecord = e.data;
    //             this.domain.modifiedRecord = angular.copy(this.domain.currentSelectedRecord);
    //             this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
    //             this.domain.loadIntroductionMemo = true;
    //             this.domain.loadClosingMemo = true;
    //             this.changeSelectedRow();
    //         }
    //     };

    //     return gridConfig;
    }
}