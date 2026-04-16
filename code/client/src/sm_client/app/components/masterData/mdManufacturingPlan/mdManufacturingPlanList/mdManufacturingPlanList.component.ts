// LINT_TAG AB9B3C5BD6E7AAD2D8F31180C7400DE2A289F07CF6ABE5B7E79509BCD659DACF
'use strict';
import $log from 'hlog';
import BaseComponentController from '../../../baseComponent.controller';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, signal, viewChild, effect } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MdManufacturingPlanListService } from './mdManufacturingPlanList.service';
import { MdManufacturingPlanDomain } from '../mdManufacturingPlan.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS } from '../../../common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { QueryParamsType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { MdManufacturingPlanComponent } from '../mdManufacturingPlan.component';
import DataSource from 'devextreme/data/data_source';
import { MdManufacturingPlanCommonController } from '../mdManufacturingPlanCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MfgPlanforDashboardRequestDTO } from 'src/sm_client/app/common/dataservice/dto/MfgPlanforDashboardRequestDTO.model';
@Component({
	selector: 'md-manufacturing-plan-list',
    templateUrl: './mdManufacturingPlanList.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        QueryBuilderComponent,
        GridComponent
    ]
})
export class MdManufacturingPlanListComponent extends MdManufacturingPlanCommonController implements OnInit, OnDestroy  {
    domain: MdManufacturingPlanDomain;
    mdManufacturingPlanListService: MdManufacturingPlanListService;
    angularDataService: AngularDataService;
    readonly gridListContainer = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.MD_MANUFACTURING_PLAN_GRID_LIST_CONTAINER);
    readonly gridListGenericName = signal<string>(GRID_CONTAINERS_GENERIC_NAMES.MD_MANUFACTURING_PLAN_GRID_LIST_GENERIC_NAME);
    gridListConfig = signal<any>(null);
    queryArg = signal<any>(null);
    valsrc: any;
    colsrc: any;
    mfgPlanGridListHelper = signal<GridHelper | null>(null);
    mfgPlanListGrid = viewChild.required<GridComponent>('mfgPlanListGrid');
    mdManufacturingPlanComponent : MdManufacturingPlanComponent;
    mapSource: DataSource;
    filter: any = null;
    sortOptions: any = null;
    stateParams: any;

    // ✅ Component-specific refresh signal for OnPush change detection
    private readonly refreshListGrid = signal<number>(0);

    constructor(mdManufacturingPlanService : MdManufacturingPlanListService, mdManufacturingPlanDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, angularDataService: AngularDataService, mdManufacturingPlanComponent: MdManufacturingPlanComponent, protected router: Router, private activatedRoute: ActivatedRoute, navigationService: NavigationService, private cdr: ChangeDetectorRef) {
        super("mdManufacturingPlanList", angularDataService, navigationService, mdManufacturingPlanDomain,  tipSharedService, router);
        this.angularDataService = angularDataService;
        this.domain = mdManufacturingPlanDomain;
        this.mdManufacturingPlanListService = mdManufacturingPlanService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.tipSharedService = tipSharedService;
        let self = this;

        this.mdManufacturingPlanComponent = mdManufacturingPlanComponent;
        //marker
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('/mdmanufacturingplan')) {
            this.domain.displayDetail.set(false);
        }

        this.stateParams = this.navigationService.getCurrentParams();
        if (this.stateParams.data) {
            this.qeueryFromDashboard();
        }

        if (!this.domain.addCol) {
            this.domain.addCol = {};
        }

        this.domain.addCol.radio = {
            "model":  "latestWip",
            "radio1": { "val": "latestWip", "display": "LATEST_WIP_APPROVAL_REVISIONS", "check": true },
            "radio2": { "val": "latestAppr", "display": "LATEST_APPROVAL_REVISIONS", "check": false },
            "radio3": { "val": "all", "display": "ALL_PLANS_AND_REVISIONS", "check": false }
        };

        this.queryArg.set({
            "queryType":           'MANUFAC_PLAN',
            "accessName":          '',
            "useDefault":          true,
            "loadFunction":        this.queryData,
            "autoLoad":            true,
            "ctx":                 this,
            "addCol":              this.domain.addCol,
            "hideQueryBuilder":    true,
            "hideSavedQueries":    true,
            "barCodeHandleMethod": this.barCodeHandleMethod,
        });

        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
            this.domain.dispatchEvent("PREP_QUERYBUILDER", self.queryArg());
        });

        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            self.updateGridRow();
        });
        this.domain.lockedSn = 0;
        this.domain.lockedByOther = false;

        // ✅ Watch refresh signal and trigger change detection
        effect(() => {
            this.refreshListGrid();  // Track THIS component's signal
            this.cdr.markForCheck();  // Trigger OnPush change detection
        });

        // Setup effect for grid initialization
        effect(() => {
            const gridRef = this.mfgPlanListGrid();
            if (gridRef) {
                this.mfgPlanGridListHelper.set(new GridHelper(
                    this.angularDataService,
                    this.gridListContainer(),
                    this.gridListGenericName(),
                    gridRef.getGridInstance()
                ));
                this.gridListConfig.set(this.getListGridConfigs(this));
                this.updateMapsource();
            }
        }, { allowSignalWrites: true });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit(): void {
        // Grid initialization moved to effect() in constructor
    }

    barCodeHandleMethod() {
        let barCodeString = this.valsrc['criteria-1'];
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Part Number') {
                if (keyValuePair['PN']) {
                    this.valsrc['criteria-1'] = keyValuePair['PN'];
                }
            }
        }
    }

    qeueryFromDashboard() {
        let params: MfgPlanforDashboardRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "respForAppr": this.stateParams.data.params.respForAppr
        };
        this.mdManufacturingPlanListService.getManufacturingPlanForDashboard(params).subscribe(res => {
            if (res.message) {
                this.tipSharedService.messageDialogBoxService.show(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.manufacturingPlanListGridData = res.manufacturingPlanList;
                this.domain.currentRecordIndex.set(0);
                this.updateMapsource();
                // ✅ Trigger change detection for OnPush
                this.refreshListGrid.update(v => v + 1);
            }
        });
    }

    queryData(queryParams: QueryParamsType){
        this.loadQueryData(queryParams.params, queryParams.querySource);
    }

    loadQueryData(params, qsource) {
        if (!params) {
            params = {};
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }

        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.addCol.showLine.val ? 'A' : 'I';
        $log.info('queryData: ', params);
        this.domain.lastQuery = lodash.cloneDeep(params);
        this.mdManufacturingPlanListService.getManufacturingPlanQueryList(params).subscribe(data => {
            $log.info('getManufacturingPlanQueryList: ', data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let tempData = data.manufacturingPlanList.map(item => {
                    item.priorPlanOnHoldValue = item.priorPlanOnHold === 'T' ? true : false;
                    return item;
                });
                this.domain.manufacturingPlanListGridData = tempData;
                this.domain.currentRecordIndex.set(0);
                this.updateMapsource();
                // ✅ Trigger change detection for OnPush
                this.refreshListGrid.update(v => v + 1);
                if (tempData.length > 0) {
                    this.domain.currentSelectedRecord = lodash.cloneDeep(tempData[0]);
                    this.mdManufacturingPlanComponent.getManufacturingPlanRouteCodeData();
                    this.updateGridRow();
                    this.domain.hideReactiveBtn.set(tempData[0].rStatus && tempData[0].rStatus == 'A');
                } else {
                    this.domain.hideReactiveBtn.set(true);
                    this.domain.currentSelectedRecord = {};
                }
            }
        });
    }

    updateGridRow() {
        let dataGrid = this.mfgPlanListGrid().getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        GridHelper.scrollToSelectedListRowAndPage(this.mfgPlanListGrid().getGridInstance(), this.domain.currentRecordIndex(), this.domain.currentSelectedRecord);
    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer()); //Load default config from Grid Component
        //When user reload the page then lang is null that's why we are passing empty object to prevent exception
        gridConfig.columns = this.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            if (self.domain.manufacturingPlanListGridData.length > 0) {
                let dataGrid = this.mfgPlanListGrid().getGridInstance();
                let newFilter = dataGrid.getCombinedFilter();
                $log.info('filter', dataGrid);
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && lodash.isEqual(self.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes([0]);
                    self.domain.currentRecordIndex.set(0);
                    self.domain.currentSelectedRecordOriginalData = e.component.getSelectedRowsData()[0];
                    self.domain.currentSelectedRecord = lodash.cloneDeep(self.domain.currentSelectedRecordOriginalData);
                    self.domain.isScreenReadOnly.set(self.domain.isScreenReadOnly()
                    || self.domain.currentSelectedRecord.rStatus == 'I' || self.planAccessType != 'E');
                    this.mdManufacturingPlanComponent.getManufacturingPlanRouteCodeData();
                } else {
                    self.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(self.domain.currentSelectedRecord);
                    dataGrid.selectRows(this.domain.currentSelectedRecord, false);
                }
                this.domain.setDisableUpdatedPlanStatus(false);
                this.mapSource.filter(newFilter ? newFilter : null);
                this.mapSource.sort(newSortOptions ? newSortOptions : null);

                this.domain.manufacturingPlanListGridDataResult = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];

                if (GridHelper.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions)) {
                    this.filter = newFilter;
                    this.sortOptions = newSortOptions;
                    this.mapSource.load()
                        .then((items) => {
                            $log.info('My filtered datasource', items);
                            this.domain.manufacturingPlanListGridDataResult = items;
                            const newCurrentRecordIndex = this.domain.manufacturingPlanListGridDataResult.
                                                          findIndex(data => data.gManufacturingPlanPk === this.domain.currentSelectedRecord.gManufacturingPlanPk);
                            if(newCurrentRecordIndex != -1) {
                                this.domain.currentRecordIndex.set(newCurrentRecordIndex);
                                this.updateGridRow();
                            }
                        });
                }
            }
        };

        let rowClickTimer: ReturnType<typeof setTimeout> | null = null;
        let rowClickRowIndex: number | null = null;

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                const clickedData = e.data;
                const clickedRowIndex = e.rowIndex;
                if (rowClickTimer !== null && rowClickRowIndex === clickedRowIndex) {
                    clearTimeout(rowClickTimer);
                    rowClickTimer = null;
                    rowClickRowIndex = null;
                    this.domain.setDisableUpdatedPlanStatus(false);
                    //this.clearDomainFlags();
                    this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanformview'], {});
                } else {
                    if (rowClickTimer !== null) {
                        clearTimeout(rowClickTimer);
                    }
                    rowClickRowIndex = clickedRowIndex;
                    rowClickTimer = setTimeout(() => {
                        rowClickTimer = null;
                        rowClickRowIndex = null;
                        this.domain.setDisableUpdatedPlanStatus(false);
                        self.domain.currentSelectedRecordOriginalData = clickedData;
                        self.domain.currentSelectedRecord = lodash.cloneDeep(clickedData);
                        self.domain.currentRecordIndex.set(self.domain.manufacturingPlanListGridDataResult.indexOf(clickedData));
                        this.mdManufacturingPlanComponent.getManufacturingPlanRouteCodeData();
                    }, 350);
                }
            }
        };

        gridConfig.stateStoring = this.mfgPlanGridListHelper()?.initGridStateStoring();
        gridConfig.toolbar = this.mfgPlanGridListHelper()?.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    updateMapsource() {
        this.mapSource = new DataSource({
            "store":    this.domain.manufacturingPlanListGridData.slice(),
            "paginate": false,
        });
    }

    getListGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> =  [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang["PART_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang["COMMODITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   lang["END_USE_PART_MODEL_NUM"]
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["PLAN_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["PLAN_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'planApprovalStatus',
                "caption":   lang["PLAN_APPROVAL_STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'planningType',
                "caption":   lang["PLANNING_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption":   lang["PLAN_APPROVAL_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang["ALTERNATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang["PLANNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'routingRevision',  // TFS-2506384: Changed from mrpRouteRev
                "caption":   lang["ROUTING_REVISION"]  // TFS-2506384: Changed from MRP_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang["ROUTING_NUMBER"]
            }
        ];

        return columns;
    }
}

