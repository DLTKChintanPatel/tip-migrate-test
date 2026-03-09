'use strict';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, effect, Inject, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { OperationCodeListService } from './operationCodeList.service';
import { OperationCodeDomain } from '../operationCode.domain';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { OperationCodeQueryService } from '../operationCodeQuery/operationCodeQuery.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import {MdManufacturingPlanDomain} from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { showModal } from '../../../../utils/htmlComponentUtils';
import { OperationCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeQueryRequestDTO.model';
import { getGridInstance, GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import BaseComponentController from '../../../baseComponent.controller';
import DevExpress from "devextreme/bundles/dx.all";
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'operation-code-list',
    templateUrl: './operationCodeList.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class OperationCodeListComponent extends BaseComponentController implements OnInit, OnDestroy {
    operationCodeListService : OperationCodeListService;
    angularDataService : AngularDataService;
    domain : OperationCodeDomain;
    messageDialogBoxService : MessageDialogBoxService;
    navigationService : NavigationService;
    operationCodeQueryService: OperationCodeQueryService;
    qyeryButton: boolean;
    operationCodeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    operationCodeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    operationCodeListGridCanEdit: boolean;
    warningMessage: string;
    filter: any;
    sortOptions: any;
    operationCodeListGridConfig = signal<TipGridConfig<any>>({} as TipGridConfig<any>);
    tipSharedService : TipSharedService;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    gridHelper: GridHelper;
    operationCodeListGrid = viewChild.required<GridComponent>('operationCodeListGrid');

    // ✅ Component-specific refresh signal (not shared!)
    private readonly refreshListGrid = signal<number>(0);

    constructor(operationCodeListService : OperationCodeListService, operationCodeQueryService:OperationCodeQueryService, angularDataService : AngularDataService, operationcodedomain : OperationCodeDomain, messageDialogBoxService : MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufacturingPlanDomain: MdManufacturingPlanDomain, protected router: Router, private cdr: ChangeDetectorRef) {
        super("operationCodeList", angularDataService, navigationService, operationcodedomain,  tipSharedService, router);
        super.activate();
        this.operationCodeListService = operationCodeListService;
        this.domain = operationcodedomain;
        this.operationCodeQueryService = operationCodeQueryService;
        this.qyeryButton = false;
        this.operationCodeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_LIST_GRID_CONTAINER;
        this.operationCodeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_LIST_GENERIC_NAME;
        this.operationCodeListGridCanEdit = false;
        this.warningMessage = "";
        this.domain.createNewDisable.set(false);
        this.filter = null;
        this.sortOptions = null;
        this.domain.firstLoad = true;
        this.navigationService = navigationService;
        this.tipSharedService = tipSharedService;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.angularDataService = angularDataService;

        // ✅ Watch ONLY this component's signal
        effect(() => {
            this.refreshListGrid();  // Track THIS component's signal
            // ✅ Just mark for check - let Angular handle the update naturally
            this.cdr.markForCheck();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'OPERATION_RECORD_CHANGED', () => {
            this.refreshListGrid.update(v => v + 1);
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'PLAN_ADDED_TO_OPERATION_CODE', () => {
            this.loadData();
        });
        //uncomment the following line after migration of the mdManufacturingPlan Module
        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.domain.clearDomain();
            this.loadData();
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
        });
        this.subscribeToEventQueueService(this.domain, 'REFRESH_OPERATION_CODE_LIST', () => {
            this.domain.clearDomain();
            this.getOperationCodeForPlan();
        });
        this.subscribeToEventQueueService(this.domain, 'CHANGE_CURRENT_PLAN', () => {
            this.filterChange(this);
        });
        if (!this.navigationService.getCurrentState().name.includes("/app/operationcode")) {
            if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
                this.domain.clearDomain();
            }
        } else if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/operationcode")) {
            this.domain.clearDomain();
        }
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.operationCodeListGridContainer, this.operationCodeListGenericName, this.operationCodeListGrid().getGridInstance());
        this.loadData();
        if (!this.domain.gridSettings) {
            this.domain.gridSettings = {};
        }
        this.domain.lockedSn = 0;
        this.domain.lockedByOther = false;
    }

    loadData() {
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
            if (this.domain.operationCodeGridData && this.domain.operationCodeGridData.length < 1) {
                this.getOperationCodeForPlan();
            } else {
                // ✅ Trigger refresh for THIS component only
                this.refreshListGrid.update(v => v + 1);
            }
        } else {
            // Initialize empty array if operationCodeGridData is null or undefined
            if (!this.domain.operationCodeGridData) {
                this.domain.operationCodeGridData = [];
            }
            // ✅ Trigger refresh for THIS component only
            this.refreshListGrid.update(v => v + 1);
        }

        this.operationCodeListGridConfig.set(this.listGetGridConfig(this));
    }

    getOperationCodeForPlan() {
        let params: OperationCodeQueryRequestDTO = {
            "planNumber":   this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
            "planRevision": this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
            "businessUnit": this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit,
            "rStatus":      "A",
            "queryLbu":     false,
        };
        //added queryLbu
        this.operationCodeQueryService.getOperationCodeQueryResult(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#operationCodeQueryWarningModal");
            } else {
                if (data.operationCodeList) {
                    this.domain.operationCodeGridData = data.operationCodeList;
                } else {
                    this.domain.operationCodeGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedOperationRecord = {};

                // ✅ Trigger refresh for THIS component
                this.refreshListGrid.update(v => v + 1);
            }
        });
    }

    listGetGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(self.operationCodeListGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.operationCodeListService.getListGridColumns(this.lang());
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            "enabled": true
        };
        gridConfig['height'] = 500;

        gridConfig['paging'] = {
            "enabled":  false,
            "pageSize": 8
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            e.component.beginUpdate();
          
            if (self.domain.operationCodeGridData && self.domain.operationCodeGridData.length > 0) {
                if (self.domain.firstLoad) {
                    if (!self.domain.copiedRecord && !self.objectIsEmpty(self.domain.gridSettings)) {
                        const currentDataSource = e.component.getDataSource();
                        if (currentDataSource && currentDataSource.items) {
                            e.component.state(self.domain.gridSettings);
                        }
                    }
                    self.domain.firstLoad = false;
                    // Get current grid results from grid's dataSource
                    const gridDataSource = e.component.getDataSource();
                    if (gridDataSource && gridDataSource.items) {
                        self.domain.currentOperationCodeGridResults = gridDataSource.items();
                    } else {
                        self.domain.currentOperationCodeGridResults = self.domain.operationCodeGridData || [];
                    }

                    let keys = e.component.getSelectedRowKeys();

                    if (self.domain.copiedRecord) {
                        self.domain.copiedRecord = null;
                        if (self.domain.currentOperationCodeGridResults &&
                            self.domain.currentOperationCodeGridResults.length > 0) {
                            self.domain.currentRecordIndex = 0;
                            self.domain.currentSelectedOperationRecord = self.domain.currentOperationCodeGridResults[0];
                            self.domain.commonOperationCheckbox = self.domain.currentSelectedOperationRecord?.commonOperation == 'T';
                            self.changeSelectedRow();
                        } else {
                            self.domain.currentSelectedOperationRecord = {} as GOperation;
                            self.domain.currentRecordIndex = -1;
                        }
                    } else if ( keys.length == 0 && self.objectIsEmpty(self.domain.currentSelectedOperationRecord)) {
                        if (self.domain.currentOperationCodeGridResults &&
                            self.domain.currentOperationCodeGridResults.length > 0) {
                            self.domain.currentRecordIndex = 0;
                            self.domain.currentSelectedOperationRecord = lodash.cloneDeep(self.domain.currentOperationCodeGridResults[0]);
                            self.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord?.commonOperation == 'T';
                        } else {
                            // ✅ Handle empty array case gracefully
                            self.domain.currentSelectedOperationRecord = {} as GOperation;
                            self.domain.currentRecordIndex = -1;
                        }
                        self.changeSelectedRow();
                    } else  {
                        self.domain.currentRecordIndex = self.domain.currentOperationCodeGridResults.findIndex(row =>
                            self.domain.currentSelectedOperationRecord
                                && row.operationCode == self.domain.currentSelectedOperationRecord.operationCode
                                && row.planNumber == self.domain.currentSelectedOperationRecord.planNumber
                                && row.planRevision == self.domain.currentSelectedOperationRecord.planRevision);
                        self.changeSelectedRow();
                    }
                } else if (self.domain.copiedRecord) {
                    const copiedRec = self.domain.copiedRecord;
                    self.domain.copiedRecord = null;
                    self.domain.currentRecordIndex = self.domain.currentOperationCodeGridResults.length - 1;
                    self.domain.currentSelectedOperationRecord = copiedRec;
                    self.changeSelectedRow();
                }

                let newFilter = e.component.getCombinedFilter();
                // ✅ Add defensive check for DataSource to prevent "Cannot read properties of undefined (reading 'sorting')" error
                let newSortOptions = null;
                const dataSource = e.component.getDataSource();
                if (dataSource && typeof dataSource.sort === 'function') {
                    newSortOptions = dataSource.sort();
                }
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;

                    // Get filtered/sorted results from grid's dataSource
                    const gridDataSource = e.component.getDataSource();
                    if (gridDataSource && gridDataSource.items) {
                        self.domain.currentOperationCodeGridResults = gridDataSource.items();
                    }
                    self.setRecordAfterSortOrFilterChanged();
                }
            }

            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

       // let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig['onSelectionChanged'] = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.gridSettings.selectedRowKeys = e.selectedRowsData;
                self.domain.currentSelectedOperationRecord = lodash.cloneDeep(e.selectedRowsData[0]);
                self.domain.deleteDisable.set(!self.domain.isRecordEditableBasedOnOpMethod());
                self.domain.currentRecordIndex = self.domain.currentOperationCodeGridResults.findIndex(row =>
                    self.domain.currentSelectedOperationRecord
                        && row.operationCode == self.domain.currentSelectedOperationRecord.operationCode
                        && row.planNumber == self.domain.currentSelectedOperationRecord.planNumber
                        && row.planRevision == self.domain.currentSelectedOperationRecord.planRevision);
                self.domain.commonOperationCheckbox = self.domain.currentSelectedOperationRecord?.commonOperation == 'T' ? true : false;
            } else if (!isNullOrUndefined(this.domain.currentSelectedOperationRecord)) {
                // ✅ Check if array has data before accessing [0]
                if (self.domain.currentOperationCodeGridResults && self.domain.currentOperationCodeGridResults.length > 0) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedOperationRecord = lodash.cloneDeep(self.domain.currentOperationCodeGridResults[0]);
                    self.domain.commonOperationCheckbox = self.domain.currentSelectedOperationRecord?.commonOperation == 'T';
                    self.changeSelectedRow();
                }
            } else {
                self.clearGridSelection();
            }
           // superOnRowScroll(e);
        };

        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    if (this.tipSharedService.stateInfoService.getCurrentState().includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodedetails'], {});
                    } else {
                        this.navigate(['/app/operationcode/operationcodedetails'], {});
                    }
                } else {
                    this.domain.currentSelectedOperationRecord = lodash.cloneDeep(e.data);
                    this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.findIndex(row =>
                        this.domain.currentSelectedOperationRecord
                            && row.operationCode == this.domain.currentSelectedOperationRecord.operationCode
                            && row.planNumber == this.domain.currentSelectedOperationRecord.planNumber
                            && row.planRevision == this.domain.currentSelectedOperationRecord.planRevision);
                    this.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord?.commonOperation == 'T' ? true : false;
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.operationCodeListGrid().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedOperationRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedOperationRecord);

    }

    filterChange(self) {
        if (!self) {
            self = this;
        }

        let opFilter;
        let comboFilter: any = [];

        if (self.domain.showCurrentOperationSelected) {
            if (self.mdManufacturingPlanDomain.currentSelectedRecord) {
                let currentOp = self.mdManufacturingPlanDomain.currentSelectedRecord;
                opFilter = [
                    [ "planNumber", "=", currentOp.planNumber ],
                    [ "planRevision", "=", currentOp.planRevision ]
                ];
                comboFilter.push(opFilter);
            }
        }

        let dataGrid = this.operationCodeListGrid().getGridInstance();
        if (dataGrid && comboFilter.length > 0) {
            dataGrid.filter(comboFilter);
        } else if (dataGrid && comboFilter.length == 0) {
            dataGrid.clearFilter();
        }
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedOperationRecord = {};
        let dataGrid = this.operationCodeListGrid().getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.findIndex(row =>
            this.domain.currentSelectedOperationRecord
                && row.operationCode == this.domain.currentSelectedOperationRecord.operationCode
                && row.planNumber == this.domain.currentSelectedOperationRecord.planNumber
                && row.planRevision == this.domain.currentSelectedOperationRecord.planRevision);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentOperationCodeGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedOperationRecord = lodash.cloneDeep(this.domain.currentOperationCodeGridResults[0]);
                this.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord?.commonOperation == 'T';
            } else {
                this.clearGridSelection();
            }
        }

        this.changeSelectedRow();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

