import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { InspectionLevelToLotQtyCommonController } from "../inspectionLevelToLotQtyCommon.controller";
import { InspectionLevelToLotQtyDomain } from "../inspectionLevelToLotQty.domain";
import { InspectionLevelListService } from "./inspectionLevelList.service";
import * as lodash from 'lodash';
import { getAllSortOptions, GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GSampleLevelsDTO } from "src/sm_client/app/common/dataservice/domain/gSampleLevelsDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
@Component({
    selector: 'inspection-level-list',
    templateUrl: './inspectionLevelList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})

export class InspectionLevelList extends InspectionLevelToLotQtyCommonController implements OnInit, OnDestroy, AfterViewInit{
    inspectionLevelListService: InspectionLevelListService;
    angularDataService: AngularDataService;
    domain: InspectionLevelToLotQtyDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    inspectionLevelListGridContainer: string;
    inspectionLevelListGenericName: string;
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;
    inspectionLevelListCurrentGridConfig: TipGridConfig<GSampleLevelsDTO>;
    inspectionLevelRowData: any;
    isFilteredOrSorted: any;

    constructor(inspectionLevelListService: InspectionLevelListService, angularDataService: AngularDataService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("inspectionLevelList", angularDataService, navigationService, inspectionLevelToLotQtyDomain, tipSharedService, router);
        this.inspectionLevelListService = inspectionLevelListService;
        this.angularDataService = angularDataService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngAfterViewInit(): void {
       this.gridHelper = new GridHelper(this.angularDataService, this.inspectionLevelListGridContainer, this.inspectionLevelListGenericName, this.dataGrid.getGridInstance());
    }

    ngOnInit(): void {
        super.onInit();

        this.inspectionLevelListGridContainer = "ri" + this.enums.GRID_CONTAINERS_GENERIC_NAMES.INSPECTION_LEVEL_LIST_GRID_CONTAINER;
        this.inspectionLevelListGenericName = "ri" + this.enums.GRID_CONTAINERS_GENERIC_NAMES.INSPECTION_LEVEL_LIST_GENERIC_NAME;
        this.domain.inspectionLevelGridData = [];
        let self = this;

        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }

        this.domain.isScreenReadOnly = this.domain.accessType != 'E';
        this.loadInspectionLevelList();

        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            // TODO: Fix hlog usage - $log.info( "inspectionLevelList tip:logout" );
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
            self.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'UPDATED_INSPECTION_LEVEL_LIST', ()=> {
            this.dataGrid.getGridInstance().refresh();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.inspectionLevelListCurrentGridConfig = this.getInspectionLevelListCurrentGridConfig();
    }

    getInspectionLevelListCurrentGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.inspectionLevelListGridContainer);
        gridConfig.columns = self.inspectionLevelListService.getInspectionLevelListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();

            if (this.domain.inspectionLevelGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    self.inspectionLevelRowData = e.component.getSelectedRowsData()[0];
                    if (self.inspectionLevelRowData) {
                        this.domain.currentSelectedRecord = self.inspectionLevelRowData || {};
                        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.changeSelectedRow();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.inspectionLevelGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.domain.mapSource.load()
                        .done(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self.domain.inspectionLevelGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.domain.setRecord(self.domain.inspectionLevelGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToTab('inspectionLevelLotQtyRel');
                } else {
                    this.domain.currentSelectedRecord = e.data || {};
                    this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.inspectionLevelGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
    }

    loadInspectionLevelList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.inspectionLevelListService.getInspectionLevelListForCodeMaintenance(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.inspectionLevelGridData = data.inspectionLevelList;
                if (this.domain.inspectionLevelGridData.length) {
                    this.domain.currentSelectedRecord = this.domain.inspectionLevelGridData[0] || {};
                }
                this.domain.dispatchEvent('UPDATED_INSPECTION_LEVEL_LIST');
            }
            this.domain.createMapSource();
            this.loadData();
        });
    }
}// Missing CommonModule export
