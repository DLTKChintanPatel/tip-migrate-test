// LINT_TAG 45F0FB1D563AFBC2C811B54FE8CAC201837BB5D89702D631E415217B5E5EC476
'use strict';
import $log from 'hlog';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, effect, Input } from '@angular/core';
import lodash from "lodash";
import { CorrectiveActionCommonController } from '../correctiveActionCommon.controller';
import { CorrectiveActionDomain } from '../correctiveAction.domain';
import { CorrectiveActionService } from '../correctiveAction.service';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipGridConfig, TipGridConfigPreparationParams } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { CAListResultDTO } from 'src/sm_client/app/common/dataservice/dto/cAListResultDTO.model';
import { firstValueFrom } from '../../../utils/observableUtils';
import dxDataGrid, { RowPreparedEvent } from 'devextreme/ui/data_grid';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { MassReassCommForNcCaComponent } from 'src/sm_client/app/components/common/massReassCommForNcCaAngular/massReassCommForNcCa.component';
import { TipConditionFormatComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { TipPivotGridConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { ConditionFormatColumn, ConditionFormatEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { MassRecordLockRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massRecordLockRequestDTO.model';
import { CaListService } from './caList.service';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import CustomStore from 'devextreme/data/custom_store';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { map } from 'rxjs';
import { LoadResultObject } from 'devextreme/common/data';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


export interface CaProcessQueryParams extends QueryRequestDTO {
    previewQuery?: boolean;
}
@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'ca-list',
    templateUrl: './caList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipPivotGridComponent,
        QueryBuilderComponent,
        GridComponent,
        TipConditionFormatComponent,
        MassReassCommForNcCaComponent
    ]
})
export class CaListComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
    // Angular 20 Route Parameter Input Binding - automatically injected from route
    @Input() status?: string;

    passedQuery: any;
    caListGridContainer: string;
    caListConfigGenericName: string;
    addCol: { showLine?: any };
    queryArg: any;
    caListGridConfig: TipGridConfig<CAListResultDTO>;
    caListGridHelper: GridHelper;
    caListGrid = viewChild(GridComponent);
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    pivotGridComponent = viewChild(TipPivotGridComponent);
    pivotGridContainer: string;
    pivotGridGenericName: string;
    paramsForRecLock: MassRecordLockRequestDTO;
    caListGridCustomStore: CustomStore;
    shouldNavigateToIdentification: boolean;

    massReassCommForNcCa = new LazyLoadedChildHelper<MassReassCommForNcCaComponent>();
    massReassCommForNcCaComponent = viewChild(MassReassCommForNcCaComponent);

    conditionFormatComponent = viewChild(TipConditionFormatComponent);

    constructor(private caListService: CaListService, public navigationService: NavigationService, public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public correctiveActionService: CorrectiveActionService, router: Router) {
        super('caList', domain, tipSharedService, notificationService, correctiveActionService, router);

        let currentParams = this.navigationService.getCurrentParams();
        if (currentParams && currentParams.data) {
            this.passedQuery = currentParams.data.params;
            // TODO: Fix hlog usage - $log.info("passedQuery: ", this.passedQuery);
            this.domain.showDetailed = this.passedQuery.taskPlanQuery ? true : false;
        } else if (currentParams) {
            if (currentParams.data) {
                this.passedQuery = currentParams.data.params;
                // TODO: Fix hlog usage - $log.info("passedQuery: ", this.passedQuery);
                this.domain.showDetailed = this.passedQuery.taskPlanQuery ? true : false;
            }
        }

        this.caListService = caListService;
        this.caListGridContainer = 'caListGridContainer';
        this.angularDataService = tipSharedService.angularDataService;
        this.caListConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.CORRECTIVE_ACTION_LIST_GENERIC_NAME;
        this.domain.setProcessEnabled(false);
        this.domain.sName = this.navigationService.getCurrentState().name;
		this.domain.isPivotGridUpdated = false;

        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_LIST_PIVOT_GENERIC_NAME;

        this.domain.setIsStateFromCaUIConfig(false);
        this.applyMenuItemAccess ();

        this.addCol = {};
        this.addCol.showLine = { "val": this.domain.showDetailed === true, "display": "SHOW_LINE_DET" };

        this.queryArg = {
            "queryType": 'CA',
            "accessName": '',
            "useDefault": true,
            "loadFunction": this.loadCAList,
            "autoLoad": !this.domain.getListGridCurrentPageResults()?.length && !this.passedQuery,
            "ctx": this,
            "addCol": this.addCol
        };

        this.domain.currentTab = this.name;

        // Setup effect for viewChild signal with lazy-loaded component
        effect(() => {
            const component = this.massReassCommForNcCaComponent();
            if (component) {
                this.massReassCommForNcCa.componentSetter(component);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
    }

    ngAfterViewInit(): void {
        this.caListGridHelper = new GridHelper(this.angularDataService, this.caListGridContainer,
            this.caListConfigGenericName, this.caListGrid()?.getGridInstance());

        this.domain.pwadminLoaded.then(() => {
            if (isObjectNullOrEmpty(this.lang())) {
                this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                    this.caListGridConfig = this.getListGridConfig();
                });
            } else {
                this.caListGridConfig = this.getListGridConfig();
            }
        });

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent().getPivotInstance());
        this.activate();
        this.conditionFormatComponent().setupConditionFormat();

        this.loadListGridBasedOnPreviousActions();
    }

    refreshData() {
        if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
            this.shouldNavigateToIdentification = true;
            this.loadCAList(this.domain.lastQuery);
        }
    }

    loadListGridBasedOnPreviousActions () {
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.caListGrid());
            this.loadCAList();
        } else if (this.passedQuery) {
            this.shouldNavigateToIdentification = true;
            this.loadCAList(this.passedQuery);
            this.passedQuery = null;
        } else if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
            this.loadCAList(this.domain.lastQuery);
        }
    }

    applyMenuItemAccess() {
        this.domain.userHasEditAccess.set(false);
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
            if (this.getUserHasEditAccess(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
                this.domain.userHasEditAccess.set(true);
            }
        } else {
            this.warningMessage = this.lang().NOT_AUTHORIZED_CA_NEW;
            this.navigate(['error'], { "data": this.warningMessage });
        }
    }

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.caListGridCustomStore,
            "gridContainer": this.caListGridContainer,
            "gridHelper": this.caListGridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": true
        } as TipGridConfigPreparationParams;
    }

    listGridSelect(rowData: CAListResultDTO, navigateToPage: boolean): void {
        navigateToPage ||= this.shouldNavigateToIdentification;
        this.shouldNavigateToIdentification = false;
        GridHelper.scrollToSelectedListRowStandard(this.caListGrid().getGridInstance(), rowData[this.domain.getKeyName()]);
        super.setCurrentRecord(rowData).then(() => {
            if (navigateToPage) {
                this.navigateToIdentification();
            }
        });
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = this.caListGrid().getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.caListService.getListGridColumns(this.lang());
        gridConfig.export = {
            "enabled": this.domain.getCaPwadmin()?.alwProcessGridExport == 'T',
            "allowExportSelectedData": this.domain.getCaPwadmin()?.alwProcessGridExport == 'T'
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            let detailedColumns = self.caListService.getDetailedPartListGridColumns(this.lang());
            if (columns) {
                for (let column of columns) {
                    for (let detailedColumn of detailedColumns) {
                        if (column['dataField'] == detailedColumn.dataField) {
                            column['visible'] = self.domain.showDetailed;
                            break;
                        }
                    }
                }
            }
        };

        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == 'data') {
                self.formatRows(e);
            }
        };

        gridConfig.toolbar = this.caListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.lang(), this.refreshData.bind(this)));
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.lang(), this.openConditionalFormattingModal.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.lang(), this.pivotGridComponent(), (() => this.openPivotGrid())));

        return gridConfig;
    }

    openPivotGrid() {
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();
		}
	}

    openConditionalFormattingModal() {
        this.conditionFormatComponent().openConditionFormat();
    }

    queryCa(queryParams: QueryParamsType): void {
        if (queryParams.querySource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(queryParams.params);
        }
        this.domain.initGridStateInfo();
        this.shouldNavigateToIdentification = !queryParams.params.previewQuery;
        this.loadCAList(queryParams.params);
    }

    clearCaQuery(): void {
        this.domain.qfQuery = null;
    }

    loadCAList(params?: QueryBuilderQueryType) {
        this.domain.gridStateInfo.listQueryInitiated = true;
        if (isObjectNullOrEmpty(params)) {
            params = { queryType: "CA", conditions: '{}' };
        }

        if (!listNullOrEmpty(this.caListGrid()?.getGridInstance()?.getCombinedFilter())) {
            let loadoption = {filter: this.caListGrid().getGridInstance().getCombinedFilter()};
            params.loadOptions = this.caListGrid().extractValidLoadOptionsAsPlainObject(loadoption);
        }

        this.domain.lastQuery = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.setupCustomStoreForQuery(params);
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        this.caListGridCustomStore = this.caListGrid()?.setupCustomStoreForQuery(
            this.domain.getKeyName(),
            params,
            (params) => this.performCaListQuery(params)
        );
    }

    async performCaListQuery(params: QueryBuilderQueryType, isPivotGridQuery = false): Promise<LoadResultObject> {
        try {
            const data = await firstValueFrom(this.angularDataService.queryCAList(params).pipe(map(res => res.body)));
            let caListGridData = data.caresponseDTO ?? [];
            this.shouldNavigateToIdentification &&= caListGridData.length == 1;
            this.domain.isPivotGridUpdated = isPivotGridQuery;
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.showWarningMessage(data.message);
            } else if (!isPivotGridQuery && !params.exportingData) {
                this.domain.showDetailed = params.showLine;
                this.updateDateGridColumnsToMapSource(caListGridData);
                this.domain.setCaPwadmin(data.caPwadmin);
                this.domain.lastQuery = params;
            }
            return Promise.resolve({
                "data": caListGridData,
                "totalCount": data.totalCount ?? 0
            });
        } catch(err) {
            this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.resolve({
                "data":       [],
                "totalCount": 0
            });
		};
    }

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.caListGrid().getGridInstance();
        let columns = this.caListService.getListGridColumns(this.lang());

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.lang(), dataGrid,
            this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
        if (isObjectNullOrEmpty(this.domain.lastQuery)) {
            return;
        }
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};
		this.performCaListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		})
    }

    updateDateGridColumnsToMapSource(caListGridData: CAListResultDTO[]) {
        const datagrid = this.caListGrid().getGridInstance();
        const columnCount = datagrid.columnCount();
        const dateFields = [];

        for (let i = 0; i < columnCount; i++) {
            const column = datagrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column['dataField']);
            }
        }

        for (const element of caListGridData) {
            for (const dateField of dateFields) {
                if (element[dateField]) {
                    element[dateField] = new Date(element[dateField]);
                }
            }
        }
    }

    openMassCommentReass(): void {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let allSelectRows = this.caListGrid().getGridInstance().getSelectedRowsData();
            let selectRows = this.arrayUnique(allSelectRows);
            if (!listNullOrEmpty(selectRows)) {
                let selectedRowData = [];
                this.paramsForRecLock = {
                    "recordLokingList": [],
                    "operationType": "LOCK"
                };
                let recListForLockingRecord = [];
                for (let i = 0; i < selectRows.length; i++) {
                    let rec = {
                        "caNumber": selectRows[i].canumber,
                        "casn": selectRows[i].casn,
                        "caStatus": selectRows[i].caStatus,
                        "businessUnit": selectRows[i].businessUnit,
                        "caWhoResp": selectRows[i].caWhoResp
                    };
                    let rec2 = {
                        "lockSN": selectRows[i].casn,
                        "moduleCode": "CA",
                        "businessUnit": selectRows[i].businessUnit,
                        "loginId": this.userData.loginId
                    };
                    selectedRowData.push(rec);
                    recListForLockingRecord.push(rec2);
                }
                this.paramsForRecLock.recordLokingList = recListForLockingRecord;
                this.caListService.massLockRecords(this.paramsForRecLock);
                this.massReassCommForNcCa.loadComponent().then(element => {
                    element.openMassReassCommForNcCa("CA", selectedRowData);
                });
            }
        }, 0);
    }

    arrayUnique(arr: any[]): any[] {
        return arr.filter((item, index) => arr.indexOf(item) >= index);
    }

    cancelMassReassComm() {
        this.paramsForRecLock.operationType = "UNLOCK";
        this.angularDataService.massLockRecords(this.paramsForRecLock);
    }

    massCommentsReassignEnable(): boolean {
        if (this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowMassComments == 'T') {
            return true;
        }
        return false;
    }

    formatRows(e: RowPreparedEvent<CAListResultDTO>) {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.CORRECTIVE_ACTION);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("caNextEscDate").columnValue, (data) => data.nextEscDate);
        getterMap.set(conditionalFormatMap.get("caPriority").columnValue, (data) => data.caPriority);
        getterMap.set(conditionalFormatMap.get("caStatus").columnValue, (data) => data.caStatus);
        this.conditionFormatComponent().formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.CORRECTIVE_ACTION);
    }

    formatConditionsUpdated(e: ConditionFormatEvent) {
        this.caListGrid().getGridInstance().refresh();
    }
}
