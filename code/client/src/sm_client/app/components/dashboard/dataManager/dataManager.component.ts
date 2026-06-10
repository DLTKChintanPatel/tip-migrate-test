import { OnInit, OnDestroy, Component, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import BaseComponentController from "../../baseComponent.controller";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DataManagerService } from "./dataManager.service";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { DashboardResponseDTO } from "src/sm_client/app/common/dataservice/dto/dashboardResponseDTO.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { DefaultDashboardNotificationTemplateDTO } from "src/sm_client/app/common/dataservice/dto/defaultDashboardNotificationTemplateDTO.model";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { CellClickEvent } from "devextreme/ui/data_grid";
import { QueryTypeDTO } from "src/sm_client/app/common/dataservice/dto/queryTypeDTO.model";
import { QFieldDTO } from "src/sm_client/app/common/dataservice/dto/qFieldDTO.model";
import { QueryCriteria } from "src/sm_client/app/common/dataservice/util/queryCriteria.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { DashboardQueryDTO } from "src/sm_client/app/common/dataservice/dto/dashboardQueryDTO.model";
import Globalize from "jquery/globalize";
import { QueryOperationDTO } from "src/sm_client/app/common/dataservice/dto/queryOperationDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { QuerySetupResponseDTO } from "src/sm_client/app/common/dataservice/dto/querySetupResponseDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GDashboardConfigWebQuery } from "src/sm_client/app/common/dataservice/util/gDashboardConfigWebQuery.model";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'data-manager',
	templateUrl: './dataManager.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        NotificationTemplateFindFormComponent,
        TipQaUiComponent,
        TipAttributeDirectivesModule
    ]
})
export class DataManagerComponent extends BaseComponentController implements OnInit, OnDestroy {
    dataManagerGridConfig: TipGridConfig<DashboardResponseDTO>;
    dataManagerGridContainer: string;
    dataManagerGridData: DashboardResponseDTO[];
    dataManagerConfigGenericName: string;
    isRstatus: boolean;
    addDataSet: any;
    isFreeFormDataset: boolean;
    isQueryViewLengthZero: boolean;
    isRequiredFieldEmpty: boolean;
    isFreeFormDataSetAllowed: boolean;
    entityMapping: { AM: string; CA: string; IP: string; NC: string; RI: string; FME: string; RSK: string; };
    dataSourceForFreeForm: { value: string; }[];
    avaliableBusinessUnitList: {id: number, value: string}[];
    refreshedDataset: number[];
    isDrillDown: string;
    queryView: TipQaUiElement[];
    plusButtonClicked: boolean;
    lastClickedCell: CellClickEvent;
    fieldsForQueryType: QFieldDTO[];
    fieldOperators: Array<QueryOperationDTO>;
    queryConditions: QueryCriteria[];
    dataSourcesData: QueryTypeDTO[];
    frequencyOptions: { displayLabel: string; value: string; }[];
    frequencyIntervals: { displayLabel: string; value: string; }[];
    aggregateFunctionDisabled: boolean;
    colsrc: any;
    columns: ColumnType[];
    ops: Map<any, any>;
    opsrc: {};
    valsrc: {};
    bindCounter: number;
    counter: number;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    currentQuery: { conditions: QueryCriteria[]; };
    aggregateColumnEnabled: boolean;
    aggregateFunctions: { id: string; displayLabel: string; value: string; }[];
    isFromHigh: boolean;
    screenIsViewOnly: boolean;

    notificationFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set notificationFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationFindForm.componentSetter(element);
    }

    constructor(private dataManagerService: DataManagerService, tipSharedService: TipSharedService, router: Router) {
        super("dataManager", tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {

        // REST.set(this, angularDataService);
     
        // this.vari;

        super.activate();

        this.userData = this.angularDataService.getUser().getUserData();

        this.setLanguage();
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.loadAggregateFunctions();
        });

        if (this.vari) {
            this.dataManagerGridConfig = this.getDataManagerGridConfig();
            this.lang = this.vari[0];
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.dataManagerGridConfig = this.getDataManagerGridConfig();
                this.lang = this.vari[0];
                this.loadAggregateFunctions();
            });
        }

        Globalize.addCultureInfo("en", {
            "messages": {
                "dxList-selectAll":              "Select all",
                "dxDataGrid-headerFilterOK":     "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText":         "No data"
            }
        }); 

        this.dataManagerGridContainer = 'dataManagerGridContainer';
        this.dataManagerGridData = [];
        this.dataManagerConfigGenericName =GRID_CONTAINERS_GENERIC_NAMES.DATAMANAGER_GRID_GENERIC_NAME;

        this.isRstatus = false;
        this.addDataSet = {};
        this.isFreeFormDataset = false;
        this.isQueryViewLengthZero = false;
        this.isRequiredFieldEmpty = false;
        this.isFreeFormDataSetAllowed = this.userData.consolidatedSecurityGroup.allowFreeformToUser === "T"
        && this.userData.setupObj.allowFreeFormDataset === "T";
        this.loadDataManagerGrid();
        this.loadDataSources();
        this.loadAllFrequencies();
        this.loadAllFrequenceIntervals();
        // this.loadAllFieldOperators();
        if (this.vari) {
            this.loadAggregateFunctions();
        }
        this.entityMapping = {
            "AM":  "AM_RECORD",
            "CA":  "CORRECT",
            "IP":  "IP_RECORD",
            "NC":  "NONCONFORM",
            "RI":  "RI_RECORD",
            "FME": "FME_RECORD",
            "RSK": "RSK_RECORD"
        };

        this.dataSourceForFreeForm = [
            { "value": "AM_RECORD" },
            { "value": "CORRECT" },
            { "value": "IP_RECORD" },
            { "value": "NONCONFORM" },
            { "value": "RI_RECORD" },
            { "value": "FME_RECORD" },
            { "value": "RSK_RECORD" }
        ];

       this.getAllowedBusinessunits();

        this.refreshedDataset = [];
    }

    setLanguage(): void {
        this.vari = this.angularDataService.returnLanguage();
        if (this.vari && this.vari.length > 0) {
            this.lang = this.vari[0];
        }
    }

    isAddDataSetModalSubmitBtnDisabled(): boolean {
        // return !!this.addDataSet.title && !!this.addChart.chartType ? false : true;
        if (!this.isFreeFormDataset) {
            var isDisabled = !!this.addDataSet.dataSetName &&
                !!this.addDataSet.dataSource &&
                !!this.addDataSet.updateFrequency &&
                !!this.addDataSet.aggregateFunction &&
                (this.addDataSet.selectedColumns && this.addDataSet.selectedColumns.length) ? false : true;

            if (!isDisabled && (this.addDataSet.aggregateFunction != "count")) {
                isDisabled =  !this.isAggregateColumnValid();
            }

            if (!isDisabled && this.addDataSet.updateFrequency === 'custom') {
                isDisabled = !this.isCustomFrequencyTypeValid();
            }
        } else {
            isDisabled = !this.addDataSet.description
            || this.addDataSet.description === ""
            || ((this.isDrillDown === "T" && this.addDataSet.fromClause === "")
            || (this.isDrillDown === "F" && this.addDataSet.query === "select count(*) from"));
        }

        return isDisabled;
    }

    isAggregateColumnValid(): boolean {
        let isValid = false;
        if (this.addDataSet.aggregateColumn != 0) {
            if (this.addDataSet.aggregateColumns.length > 0) {
                let aggregateColumns = this.addDataSet.aggregateColumns.filter(row => row.id == this.addDataSet.aggregateColumn);
                if (aggregateColumns.length > 0) {
                    isValid = true;
                }
            } else {
                isValid = true;
            }
        }
        return isValid;
    }

    isCustomFrequencyTypeValid(): boolean {
        let isNotValid = !!this.addDataSet.customFrequencyType &&
                    !!this.addDataSet.customFrequencyNumber ? false : true;
        try {
            let n = parseInt(this.addDataSet.customFrequencyNumber);
            if (n > 0) {
                isNotValid = false;
            } else {
                isNotValid = true;
            }
        } catch (e) {
            isNotValid = true;
        }
        return !isNotValid;
    }

    getDataManagerGridConfig(): TipGridConfig<DashboardResponseDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig.columns = this.dataManagerService.getDataManagerGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing =  {
            mode: 'row',
            allowUpdating: true,
            allowDeleting: true,
            allowAdding:   false,
            
        };
     
        gridConfig.filterRow = {
            "visible": true
        };
        gridConfig.paging = {
            "pageSize": 15
        };
        gridConfig.onCellClick =  (clickedCell) => {
            if (typeof clickedCell.data === "undefined" || (clickedCell.column.dataField !== "actionDeactivate" && clickedCell.column.dataField !== "actionEdit")) {
                return;
            }

            this.lastClickedCell = clickedCell;
            if (clickedCell.column.dataField === "actionEdit") {
                this.loadAddDataSetModalWithRecordData();
            } else  if (clickedCell.column.dataField === "actionDeactivate" && clickedCell.row.data.rStatus === "A") {
                showModal("#DeleteDataSetModal");
            }
        };
        gridConfig.headerFilter = {
            "visible": false
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
     
        return gridConfig;
    }

    initAddDataSet(): void {
        this.addDataSet = {};
        this.addDataSet.remainingColumns = [];
        this.addDataSet.selectedColumns = [];
        this.addDataSet.customFrequencyNumber = 2;
        this.addDataSet.customFrequencyType = 'weeks';
        this.addDataSet.updateFrequency = "monthly";
        // this.addDataSet.dataSource = this.dataSourcesData[0].qType;
        this.addDataSet.aggregateColumns = [];
        this.addDataSet.aggregateColumn = 0;
        this.addDataSet.aggregateFunction = '';
        this.addDataSet.pointsToPlot = 100;
        this.addDataSet.pointsToSave = 9999;
        this.queryView = [];
        let currentDate = dateToFrmtDateDetailed(new Date());
        this.addDataSet.dateModified = currentDate;
        this.addDataSet.whoModified = this.userData.loginId;
        this.addDataSet.isDefined = "T";
        this.addDataSet.query = "";
        this.addDataSet.selectClause = "";
        this.addDataSet.whereClause = "";
        this.addDataSet.fromClause = "";
        this.addDataSet.cronBusinessUnit = this.userData.businessUnit;
        this.isFreeFormDataset = false;
        this.isDrillDown = "";
        this.plusButtonClicked = false;
    }

    loadAddDataSetModalWithRecordData(): void {
        this.initAddDataSet();

        let params: DashboardQueryDTO = {"gDashboardConfigWebPk": this.lastClickedCell.data.gDashboardConfigWebPk };

        this
            .dataManagerService
            .getQueryDetails(params).  // {"gDashboardConfigWebPk": this.lastClickedCell.data.gDashboardConfigWebPk }
            subscribe(data => {
                var recordDetails = data;
                if (recordDetails) {
                    this.setNotificationTemplateValue(recordDetails);
                    if (recordDetails.isDefined === "T" && recordDetails.queryType) {
                        this.fetchOperatorsForQueryType(recordDetails.queryType).subscribe( data => {
                            this.fieldsForQueryType =data.fields;
                            this.addDataSet.remainingColumns = this.filterRemainingColumns(data);
                            this.addDataSet.selectedColumns = [];
                            this.fieldOperators = data &&data.operations &&data.operations.length ?data.operations : [];

                            showModal("#AddDataSetModal");
                            this.initQueryBuilder();
                            this.addDataSet.dataSetName = recordDetails.description;
                            this.addDataSet.dataSource = recordDetails.queryType;
                            this.addDataSet.updateFrequency = recordDetails.scheduleType;
                            this.addDataSet.customFrequencyNumber = recordDetails.scheduleIntervalTime ? parseInt(recordDetails.scheduleIntervalTime) : 2;
                            this.addDataSet.customFrequencyType = recordDetails.scheduleInterval;
                            // var selectedColumns = recordDetails.columnList;
                            this.addDataSet.aggregateFunction = recordDetails.aggregateFunction;
                            this.addDataSet.executeBusinessUnit = recordDetails.executeBusinessUnit;
                            this.addDataSet.aggregateColumn = parseInt(recordDetails.aggregateColumn);
                            this.addAggregateColumns();
                            this.onChangeOfAggregateFunction();
                            this.queryConditions = recordDetails.conditions || [];
                            this.normalizeQueryConditionsData();
                            this.addDataSet.columnsToSelect = recordDetails.columnList;
                            this.addToSelectedColumns();
                            this.loadExistingQuery();

                            this.addDataSet.pointsToPlot = recordDetails.pointsToPlot;
                            this.addDataSet.pointsToSave = recordDetails.pointsToSave;
                            this.addDataSet.alertHigh = recordDetails.alertHigh;
                            this.addDataSet.alertLow = recordDetails.alertLow;
                            this.addDataSet.alarmHigh = recordDetails.alarmHigh;
                            this.addDataSet.alarmLow = recordDetails.alarmLow;
                            this.addDataSet.trendHigh = recordDetails.trendHigh;
                            this.addDataSet.trendLow = recordDetails.trendLow;
                            this.addDataSet.dateModified = dateToFrmtDateDetailed(recordDetails.dateModified);
                            this.addDataSet.whoModified = recordDetails.whoModified;
                            this.addDataSet.isDefined = recordDetails.isDefined;
                            this.disableUniqueSelectedColumn(this.addDataSet.selectedColumns);
                        });
                    } else if (recordDetails.isDefined === "F") {
                        this.isFreeFormDataset = true;
                        this.addDataSet.dataSetName = recordDetails.description;
                        this.addDataSet.description = recordDetails.description;
                        this.addDataSet.dataSource = recordDetails.queryType;
                        this.addDataSet.updateFrequency = recordDetails.scheduleType;
                        this.addDataSet.customFrequencyNumber = recordDetails.scheduleIntervalTime ? parseInt(recordDetails.scheduleIntervalTime) : 2;
                        this.addDataSet.customFrequencyType = recordDetails.scheduleInterval;
                        this.addDataSet.executeBusinessUnit = recordDetails.executeBusinessUnit;
                        this.addDataSet.cronBusinessUnit = recordDetails.executeBusinessUnit;
                        if (recordDetails.drillDownTable && recordDetails.drillDownTable !== "") {
                            let queryClauses: any = this.parseQuery(recordDetails.freeFormQuery);
                            this.addDataSet.selectClause = queryClauses.selectClause;
                            this.addDataSet.fromClause = queryClauses.fromClause;
                            this.addDataSet.whereClause = queryClauses.whereClause;
                            this.isDrillDown = "T";
                        } else {
                            this.addDataSet.query = recordDetails.freeFormQuery;
                            this.isDrillDown = "F";
                        }

                        this.addDataSet.pointsToPlot = recordDetails.pointsToPlot;
                        this.addDataSet.pointsToSave = recordDetails.pointsToSave;
                        this.addDataSet.alertHigh = recordDetails.alertHigh;
                        this.addDataSet.alertLow = recordDetails.alertLow;
                        this.addDataSet.alarmHigh = recordDetails.alarmHigh;
                        this.addDataSet.alarmLow = recordDetails.alarmLow;
                        this.addDataSet.trendHigh = recordDetails.trendHigh;
                        this.addDataSet.trendLow = recordDetails.trendLow;
                        this.addDataSet.dateModified = dateToFrmtDateDetailed(recordDetails.dateModified);
                        this.addDataSet.whoModified = recordDetails.whoModified;
                        this.addDataSet.isDefined = recordDetails.isDefined;

                        this.plusButtonClicked = true;
                        showModal("#AddDataSetModal");
                    }

                }
            });
    }

    normalizeQueryConditionsData(): void {
        if (this.queryConditions && this.queryConditions.length) {
            this.queryConditions.forEach((item) => {
                item.columnValue = parseInt(item.columnValue).toString();
            });
        }
    }

    setUpDataForEditDataSet(data): void {  // found no usage
        this.addDataSet.dataSetName = data.description;
        this.addDataSet.dataSource = data.queryType;
        this.addDataSet.updateFrequency = data.scheduleType;
        this.addDataSet.customFrequencyNumber = data.scheduleIntervalTime ? parseInt(data.scheduleIntervalTime) : 2;
        this.addDataSet.customFrequencyType = data.scheduleInterval;
        var selectedColumns = data.columnList || [];
        this.queryConditions = data.conditions || [];
        this.normalizeQueryConditionsData();
       
        this
            .fetchFieldsForQueryType(this.addDataSet.dataSource)
            .then(res => {
                this.fieldsForQueryType = data;
                // this.addDataSet.remainingColumns = this.filterRemainingColumns(res); // to do
                this.addDataSet.selectedColumns = [];
                this.addDataSet.columnsToSelect = selectedColumns;
                this.addToSelectedColumns();
                this.loadExistingQuery();
                this.addAggregateColumns();
            });
    }

    loadDataSources(): void {
        this
            .dataManagerService
            .getDataManagerDataSources()
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('loadDataSources Received: ', data);
                if (data && data.message) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.dataSourcesData = data && data.queryTypes ? data.queryTypes : [];
                }
            });
    }

    loadAllFrequencies(): void {
        this.frequencyOptions = [
            {
                "displayLabel": 'Daily',
                "value":        'daily'
            },
            {
                "displayLabel": 'Hourly',
                "value":        'hourly'
            },
            {
                "displayLabel": 'Weekly',
                "value":        'weekly'
            },
            {
                "displayLabel": 'Monthly',
                "value":        'monthly'
            },
            {
                "displayLabel": 'Custom',
                "value":        'custom'
            }
        ];
    }

    loadAllFrequenceIntervals(): void {
        this.frequencyIntervals = [
            {
                "displayLabel": 'Days',
                "value":        'days'
            },
            {
                "displayLabel": 'Hours',
                "value":        'hours'
            },
            {
                "displayLabel": 'Weeks',
                "value":        'weeks'
            },
            {
                "displayLabel": 'Months',
                "value":        'months'
            }
        ];
    }

    fetchFieldsForQueryType(queryType: string) {
        return firstValueFrom(this
            .dataManagerService
            .getFieldsForQueryType({
                "queryType": queryType
            }));
    }

    fetchOperatorsForQueryType(queryType: string) {
        return this
            .dataManagerService
            .getOperatorsForQueryType({
                "queryType": queryType
            });
    }

    onChangeOfDataSource() {
        if (!this.isFreeFormDataset) {
            this.fetchOperatorsForQueryType(this.addDataSet.dataSource).subscribe( data => {
                // TODO: Fix hlog usage - $log.info("fetchOperatorsForQueryType result: ", data);
                this.fieldsForQueryType = data.fields;
                this.addDataSet.remainingColumns = this.filterRemainingColumns(data);
                this.addDataSet.selectedColumns = [];
                this.updateSelectedColumns(this.addDataSet.remainingColumns);
                this.addDataSet.aggregateColumn = 0;
                this.addDataSet.aggregateFunction = '';
                this.addAggregateColumns();

                this.fieldOperators = (data && data.operations && data.operations.length) ? data.operations : [];

                this.initQueryBuilder();
            });
        }
    }

    updateSelectedColumns(remainingColumns) {
        this.addDataSet.columnsToSelect = [];
        let uniqueId = 0;
        if (this.addDataSet.dataSource) {
            uniqueId = this.getUniqueIdByModule();
        }
        if (uniqueId != 0 ) {
            for (var i = 0; i  < remainingColumns.length; i++) {
                if (remainingColumns[i].id == uniqueId) {
                    remainingColumns[i].isDisabled = true;
                    this.addDataSet.columnsToSelect.push(remainingColumns[i].id);
                    this.addToSelectedColumns();
                }
            }
        }
    }

    disableUniqueSelectedColumn(selectedColumns) {
        let uniqueId = 0;
        if (this.addDataSet.dataSource) {
            uniqueId = this.getUniqueIdByModule();
        }
        let uniqueIndex = selectedColumns.findIndex(column => column.id = uniqueId);
        if (uniqueIndex > -1) {
            selectedColumns[uniqueIndex].isDisabled = true;
        }
    }

    getUniqueIdByModule() {
        let uniqueId = 0;
        switch (this.addDataSet.dataSource) {
            case "NC":
                uniqueId = 115;
                this.aggregateFunctionDisabled = false;
                break;
            case "CA":
                uniqueId = 53;
                this.aggregateFunctionDisabled = false;
                break;
            case "AM":
                uniqueId = 21;
                this.aggregateFunctionDisabled = false;
                break;
            case "IP":
                uniqueId = 532;
                this.aggregateFunctionDisabled = false;
                break;
            case "RI":
                uniqueId = 356;
                this.aggregateFunctionDisabled = false;
                // this.addDataSet.aggregateFunction = this.aggregateFunctions[0].value;
                break;
            case "APQ":
                uniqueId = 912;
                this.aggregateFunctionDisabled = false;
                break;
            case "RSK":
                uniqueId = 1186;
                this.aggregateFunctionDisabled = false;
                break;
            case "FME":
                uniqueId = 1111;
                this.aggregateFunctionDisabled = false;
                break;
            case "CM":
                uniqueId = 1263;
                this.aggregateFunctionDisabled = false;
                break;
            default:
                break;
        }
        return uniqueId;
    }

    loadDataManagerGrid() {
          this.dataManagerService.getQueries()
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('loadDataManagerGrid Received: ', data);
                if (data && data[0].message) { // to do
                    this.navigate(['error'], { "data": data[0].message });
                } else {
                    this.dataManagerGridData = data;
                    // this.gridData = data.data;
                    // this.filterRstatus(this.gridData);
                }
                this.normalizeScheduleData(this.dataManagerGridData);
            });
    }
    /* This code is for toggling Active/Inactive rstatus*/

    // filterRstatus(result){
    //     var activeStatus = [];
    //     if(this.isRstatus){
    //         this.dataManagerGridData = result;
    //     }else{
    //         for(var i=0; i< result.length; i++){
    //             if(result[i].rStatus == "A"){
    //                 activeStatus.push(result[i]);
    //             }
    //         }
    //         this.dataManagerGridData = activeStatus;
    //     }
    // }

    // rstatusToggle(){
    //     this.filterRstatus(this.gridData);
    // }

    normalizeScheduleData(dataManagerGridData: DashboardResponseDTO[]) {
        for (var i = 0; i < dataManagerGridData.length; i++) {
            var record: any = dataManagerGridData[i];
            var scheduleValue = "";
            if (record.scheduleType) {
                scheduleValue = record.scheduleType;
            } else if (record.scheduleInterval && record.scheduleIntervalTime) {
                scheduleValue = record.scheduleIntervalTime + " " + record.scheduleInterval;
            }
            record.scheduleValue = scheduleValue;
        }
    }

    addDataset() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataManagerService.getDefaultEmailTemplate(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.lastClickedCell = null;
                this.initAddDataSet();
                this.setNotificationTemplateValue(data);
                showModal("#AddDataSetModal");
            }
        });
    }

    saveUpdateDataSet() {
        var dataToBeSaved: any = {
            "description":       this.addDataSet.dataSetName,
            "queryType":         this.addDataSet.dataSource,
            "scheduleType":      this.addDataSet.updateFrequency,
            "aggregateFunction": this.addDataSet.aggregateFunction,
            "aggregateColumn":   this.addDataSet.aggregateColumn,
            "isDefined":         this.addDataSet.isDefined,

        };
        if (dataToBeSaved.scheduleType === 'custom') {
            dataToBeSaved['scheduleInterval'] = this.addDataSet.customFrequencyType;
            dataToBeSaved['scheduleIntervalTime'] = this.addDataSet.customFrequencyNumber;
        }
        dataToBeSaved.columnList = this.addDataSet.selectedColumns.map(function (rec) {
            return rec.id;
        });

        this.isRequiredFieldEmpty = false;
        dataToBeSaved.conditions = this.captureConditions();

        if (!this.isRequiredFieldEmpty) {
            var methodToBeCalled = 'saveQuery';
            if (this.lastClickedCell && this.lastClickedCell.data && this.lastClickedCell.data.gDashboardConfigWebPk) {
                dataToBeSaved['gDashboardConfigWebPk'] =  this.lastClickedCell.data.gDashboardConfigWebPk;
                dataToBeSaved['queryId'] =  this.lastClickedCell.data.itemId;
                methodToBeCalled = 'updateQuery';
                dataToBeSaved["businessUnit"] = this.addDataSet.executeBusinessUnit;
            } else {
                dataToBeSaved["businessUnit"] = this.userData.businessUnit;
            }

            dataToBeSaved.highAlert = this.addDataSet.alertHigh;
            dataToBeSaved.lowAlert = this.addDataSet.alertLow;
            dataToBeSaved.highAlarm = this.addDataSet.alarmHigh;
            dataToBeSaved.lowAlarm = this.addDataSet.alarmLow;
            dataToBeSaved.trendLow = this.addDataSet.trendLow;
            dataToBeSaved.trendHigh = this.addDataSet.trendHigh;
            dataToBeSaved.pointsToSave = this.addDataSet.pointsToSave;
            dataToBeSaved.pointsToPlot = this.addDataSet.pointsToPlot;
            dataToBeSaved.highAlertNotiTemplatePk = this.addDataSet.highAlertNotiTemplatePk;
            dataToBeSaved.lowAlertNotiTemplatePk = this.addDataSet.lowAlertNotiTemplatePk;

            if (this.isFreeFormDataset) {
                dataToBeSaved.sqlQuery = this.getFreeFormQuery();
                dataToBeSaved.businessUnit = this.addDataSet.cronBusinessUnit;
                dataToBeSaved.description = this.addDataSet.description;
                if (this.isDrillDown) {
                    dataToBeSaved.drillDownTable = this.addDataSet.fromClause;
                }
            } else {
                dataToBeSaved.drillDownTable = this.entityMapping[this.addDataSet.dataSource];
            }

            firstValueFrom(this.dataManagerService[methodToBeCalled](dataToBeSaved)).then(data => {
                this.lastClickedCell = null;
                this.loadDataManagerGrid();
            });

            hideModal("#AddDataSetModal");
        } else {
            let warningMessage = this.getVariMessage("REQUIRED_FIELDS_FOR_THE_QUERY_BUILDER_ARE_MISSING");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    deactivateDataSet() {
        this
            .angularDataService
            .deactivateDataSet({
                "queryId": this.lastClickedCell.data.itemId
            })
            .subscribe(data => {
                this.loadDataManagerGrid();
            });
    }

    addToSelectedColumns() {
        if (this.addDataSet.columnsToSelect.length === 0) {
            return;
        }
        var removeIndex, valueSelected;
        for (var i = 0; i  < this.addDataSet.columnsToSelect.length; i++) {
            valueSelected = this.addDataSet.columnsToSelect[i];
            removeIndex = -1;
            for (var j = 0; j < this.addDataSet.remainingColumns.length; j++) {
                if (this.addDataSet.remainingColumns[j].id === valueSelected) {
                    removeIndex = j;
                    break;
                }
            }
            if (removeIndex !== -1) {
                var el = this.addDataSet.remainingColumns.splice(removeIndex, 1);
                this.addDataSet.selectedColumns.push(el[0]);
            }
        }
    }

    removeSelectedColumns() {
        if (this.addDataSet.columnsSelected.length === 0) {
            return;
        }

        var removeIndex, valueSelected;
        for (var i = 0; i  < this.addDataSet.columnsSelected.length; i++) {
            valueSelected = this.addDataSet.columnsSelected[i];
            removeIndex = -1;
            for (var j = 0; j < this.addDataSet.selectedColumns.length; j++) {
                if (this.addDataSet.selectedColumns[j].id === valueSelected) {
                    removeIndex = j;
                    break;
                }
            }
            if (removeIndex !== -1) {
                var el = this.addDataSet.selectedColumns.splice(removeIndex, 1);
                this.addDataSet.remainingColumns.push(el[0]);
            }
        }
    }

    initQueryBuilder() {
        this.colsrc = {};
        this.columns = [];
        this.colsrc.columns = this.columns;
        this.ops = new Map(); // group name, then array of operations for that group
        this.opsrc = {};
        this.valsrc = {};
        this.queryView = [];
        this.bindCounter = 0;
        this.counter = 1;
        this.setupQueryBuilder();
    }

    addCondition() {
        // TODO: Fix hlog usage - $log.info('addCondition:counter: ', this.counter);
        this.bindCounter++;
        let columnField: TipQaUiElement = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        true,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "colsrc",
            "dataSource":        this.colsrc,
            "dropdownselection": "columns",
            "bindValue":         "column" + this.bindCounter,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEvent":   this.onColumnChange.bind(this)
        };
        columnField.ngChangeEvent = (bindValue, id) => {
            this.onColumnChange(bindValue, id);
        };
        this.queryView.push(columnField);

        let operationField: TipQaUiElement = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        true,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "opsrc",
            "dataSource":        this.opsrc,
            "dropdownselection": "",
            "bindValue":         "operation" + this.bindCounter,
            "width":             'col-xs-12 col-sm-6 col-md-4',
            "ngChangeEvent":  this.onOperationChange.bind(this)
        };
        operationField.ngChangeEvent = (bindValue, id) => {
            this.onOperationChange(bindValue, id);
        }; 
        this.queryView.push(operationField);

        let criteriaField: TipQaUiElement = {
            "id":               this.counter++,
            "elementType":      "QBinput",
            "isVisible":        true,
            "isReadOnly":       false,
            "isRequired":       false,
            "drawRedBorder":    false,
            "dataSourceName":   "valsrc",
            "dataSource":       this.valsrc,
            "bindValue":        "criteria" + this.bindCounter,
            "displayLabelID":   "BLANK",
            "width":            'col-xs-12 col-sm-6 col-md-4',
            "ngClickEvent": this.deleteCondition.bind(this)
        };
       
        this.queryView.push(criteriaField);
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView ]);
        if (this.queryView.length > 0) {
            this.isQueryViewLengthZero = false;
        }
        // TODO: Fix hlog usage - $log.info('addCondition:counter: ', this.counter);
    }

    setupQueryBuilder() {
        let fields = this.fieldsForQueryType;
        let operators = this.fieldOperators;

        for ( let item of fields ) {
            let newc = {
                "id":      item.id,
                "name":    this.getVariMessage(item.displayKey),
                "group":   this.getVariMessage(item.groupingKey),
                "opGroup": item.qOpGroupName
            };
            this.columns.push(newc);
        }
        // let newName;
        for ( let item2 of operators ) {
            let newo = {
                "id":         item2.id,
                "name":       this.getVariMessage(item2.displayKey),
                "opGroup":    item2.qOpGroupName,
                "valAllowed": item2.valueAllowed,
                "valType":    item2.valueType
            };
            if ( this.ops.get(item2.qOpGroupName) ) {
                this.ops.get(item2.qOpGroupName).push(newo);
            } else {
                this.ops.set(item2.qOpGroupName, [ newo ]);
            }
            if ( item2.choices ) {
                let myOptName = "op" + item2.id;
                let choices = [];
                for ( var choice of item2.choices ) {
                    let newSelect: any = {
                        "id": choice.id
                    };
                    if ( choice.name && choice.name.length > 0 ) {
                        newSelect.name = this.getVariMessage(choice.name);
                    } else {
                        newSelect.name = choice.id;
                    }
                    choices.push(newSelect);
                }
                this.valsrc[myOptName] = choices;
            }
        }
        this.ops.forEach((val, key, map) => {
            let name = "op" + key;
            this.opsrc[name] = val;
        });
    }

    loadExistingQuery() {
        var newq = {
            "conditions": this.queryConditions
        };
        this.currentQuery = newq;
        this.prepareUIFields();
    }

    prepareUIFields() {
        this.isQueryViewLengthZero = false;
        let column = {
            // id: this.counter++,
                "elementType":       "QBdropdownOper",
                "displayLabelID":    "BLANK",
                "isRequired":        true,
                "isVisible":         true,
                "isReadOnly":        false,
                "datasourceName":    "colsrc",
                "dropdownselection": "columns",
                "width":             'col-xs-12 col-sm-6 col-md-3',
                // bindValue: "column" + this.bindCounter,
                "ngChangeEventName": "onColumnChange"
            },
            operation = {
            // id: this.counter++,
                "elementType":       "QBdropdownOper",
                "displayLabelID":    "BLANK",
                "isRequired":        true,
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "opsrc",
                "width":             'col-xs-12 col-sm-6 col-md-4 col-sm-2',
                //dropdownselection: "ops",
                // bindValue: "operation" + this.bindCounter,
                "ngChangeEventName": "onOperationChange",
            },
            criteria = {
            // id: this.counter++,
            //elementType: "QBinput",
                "displayLabelID":   "CRITERIA",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "width":            'col-xs-12 col-sm-6 col-md-4 col-sm-2',
                // bindValue: "criteria" + this.bindCounter,
                "ngClickEvent":  this.deleteCondition.bind(this)
            };

        this.queryView = [];
        this.counter = 1;
        this.bindCounter = 0;

        if (this.currentQuery.conditions.length === 0) {
            this.isQueryViewLengthZero = true;
        }
        if (this.currentQuery && this.currentQuery.conditions) {
            this.currentQuery.conditions.forEach((item, index) => {
                this.bindCounter++;
                // TODO: Fix hlog usage - $log.info("columnValue: " + item.columnValue);
                let columnField: any = lodash.cloneDeep(column);
                columnField.id = this.counter++;
                columnField.bindValue = "column" + this.bindCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = this.colsrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = (bindValue, id) => {
                    this.onColumnChange(bindValue, id);
                };

                let field = this.getColumnById(item.columnValue);
                let opGroup = "op" + field.opGroup;
                // TODO: Fix hlog usage - $log.info("prepareUIFields opGroup: " + opGroup);

                let operationField: any = lodash.cloneDeep(operation);
                operationField.id = this.counter++;
                operationField.dropdownselection = opGroup;
                operationField.bindValue = "operation" + this.bindCounter;
                operationField.defaultValue = String(item.operationValue);
                operationField.dataSource = this.opsrc;
                operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
                operationField.ngChangeEvent = (bindValue, id) => {
                    this.onOperationChange(bindValue, id);
                };

                let op = this.getOpById(item.operationValue);
                let oid = op.id;
                // TODO: Fix hlog usage - $log.info("prepareUIFields op: " + op);

                let criteriaField: any = lodash.cloneDeep(criteria);
                criteriaField.id = this.counter++;
                criteriaField.bindValue = "criteria" + this.bindCounter;
                criteriaField.dataSource = this.valsrc;
                switch ( op.valType ) {
                    case "date":
                        criteriaField.elementType = "QBinputDate";
                        break;
                    case "number":
                        criteriaField.elementType = "QBinputNumber";
                        break;
                    case "doubledate":
                        criteriaField.elementType = "QBinputDoubledate";
                        break;
                    case "doublenumber":
                        criteriaField.elementType = "QBinputDoublenumber";
                        break;
                    case "choice":
                        criteriaField.elementType = "QBchoice";
                        criteriaField.dropdownselection = "op" + oid;
                        break;
                    case "choicemulti":
                        criteriaField.elementType = "QBchoicemulti";
                        criteriaField.dropdownselection = "op" + oid;
                        break;
                    default:
                        criteriaField.elementType = "QBinput";
                        break;
                }
                switch ( op.valType ) {
                    case "listtext":
                        criteriaField.defaultValue = item.criteriaValue.join(',');
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "doubledate":
                    case "doublenumber":
                        criteriaField.defaultValue2 = item.criteriaValue[1];
                        criteriaField.bindValue2 = criteriaField.bindValue + "-2";
                        criteriaField.dataSource[criteriaField.bindValue2] = criteriaField.defaultValue2;
                        criteriaField.defaultValue = item.criteriaValue;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "choicemulti":
                        criteriaField.defaultValue = item.criteriaValue;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    default:
                        criteriaField.defaultValue = item.criteriaValue && item.criteriaValue.length ? item.criteriaValue[0] : null;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                }
                criteriaField.ngClickEvent = (id) => {
                    this.deleteCondition(id);
                };
                if ( op.valAllowed === "F" ) {
                    criteriaField.isReadOnly = true;
                }

                this.queryView.push(columnField);
                this.queryView.push(operationField);
                this.queryView.push(criteriaField);
            });
        }
        //this.assignUILayoutDataSources(this.queryView);
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView ]);
    }

    getColumnById(cid) {
        return this.columns.find((o) => {
            return o.id == cid;
        });
    }

    onColumnChange(event: Event, lookUpElem: TipQaUiElement) {
        let id = lookUpElem.id as number;
        let menu = lookUpElem;
        let oid = menu.dataSource[menu.bindValue];
        // TODO: Fix hlog usage - $log.info("onColumnChange.oid = " + oid);
        let field = this.getColumnById(oid);
        let ogName = field.opGroup;
        // TODO: Fix hlog usage - $log.info("ogName: " + ogName);
        this.lookUpUIElementById.get(id + 1).dropdownselection = "op" + ogName;
        let selectedOp = this.lookUpUIElementById.get(id + 1);
        let selectedVal = this.lookUpUIElementById.get(id + 2);
        selectedOp.dataSource[selectedOp.bindValue] = "";
        selectedVal.dataSource[selectedVal.bindValue] = "";
        selectedVal.elementType = "QBinput";
    }

    onOperationChange(event: Event, lookUpElem: TipQaUiElement) {
        let id = lookUpElem.id as number;
        let menu = lookUpElem;
        let oid = menu.dataSource[menu.bindValue];
        // TODO: Fix hlog usage - $log.info("onOperationChange.oid = " + oid);
        if ( oid ) {
            let op = this.getOpById(oid);
            var element = this.lookUpUIElementById.get(id + 1);
            element.elementType = "QBinput";
            if ( op.valAllowed == "F" ) {
                element.isReadOnly = true;
                element.dataSource[element.bindValue] = "";
            } else {
                element.isReadOnly = false;
                switch ( op.valType ) {
                    case "date":
                        element.elementType = "QBinputDate";
                        break;
                    case "number":
                        element.elementType = "QBinputNumber";
                        break;
                    case "doubledate":
                        element.elementType = "QBinputDoubledate";
                        break;
                    case "doublenumber":
                        element.elementType = "QBinputDoublenumber";
                        break;
                    case "choice":
                        element.elementType = "QBchoice";
                        element.dropdownselection = "op" + oid;
                        break;
                    case "choicemulti":
                        element.elementType = "QBchoicemulti";
                        element.dropdownselection = "op" + oid;
                        break;
                    default:
                        element.elementType = "QBinput";
                        break;
                }
            }
        }
    }

    captureConditions() {
        // TODO: Fix hlog usage - $log.info("captureConditions");
        let conditions = [];
        let delim = "[" + this.angularDataService.getListDelimiters() + "]";
        // TODO: Fix hlog usage - $log.info("delim: " + delim);
        let sreg = new RegExp(delim);
        // TODO: Fix hlog usage - $log.info("sreg: " + sreg);

        let tempCondition: any = {};
        this.queryView.every((element, index) => {
            let key = null;
            switch ( index % 3 ) {
                case 0:
                    key = "columnValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    } else {
                        this.isRequiredFieldEmpty = true;
                    }
                    break;
                case 1:
                    key = "operationValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    } else {
                        this.isRequiredFieldEmpty = true;
                    }
                    break;
                case 2:
                    {
                        key = "criteriaValue";
                        let op = this.getOpById(tempCondition.operationValue);
                        if ( op.valAllowed == "T" ) {
                            switch ( op.valType ) {
                                case "listtext":
                                    {
                                        var result = [];
                                        let str = element.dataSource[element.bindValue];
                                        // TODO: Fix hlog usage - $log.info("str: " + str);
                                        let temp = str.split(sreg);
                                        temp.forEach((s) => {
                                            // TODO: Fix hlog usage - $log.info("s: " + s);
                                            if ( s.trim() ) {
                                                result.push(s.trim());
                                            }
                                        });
                                        tempCondition[key] = result;
                                    }
                                    break;
                                case "doubledate":
                                    tempCondition[key] = [ dateToFrmtDate(element.dataSource[element.bindValue]) ];
                                    tempCondition[key].push(dateToFrmtDate(element.dataSource[element.bindValue2]));
                                    break;
                                case "doublenumber":
                                    tempCondition[key] = [ (element.dataSource[element.bindValue]) ];
                                    tempCondition[key].push(element.dataSource[element.bindValue2]);
                                    break;
                                case "date":
                                    {
                                        let tdate = element.dataSource[element.bindValue];
                                        let tstr = dateToFrmtDate(tdate);
                                        tempCondition[key] = [ tstr ];
                                    }
                                    break;
                                case "choicemulti":
                                    tempCondition[key] = element.dataSource[element.bindValue] == "" ? [] : element.dataSource[element.bindValue];
                                    break;
                                default:
                                    tempCondition[key] = [ (element.dataSource[element.bindValue]) ];
                                    break;
                            }
                        }

                        conditions.push(tempCondition);
                        tempCondition = {};
                    }
                    break;
                default:
                    break;
            }

            if (this.isRequiredFieldEmpty) {
                conditions = [];
                return false;
            }

            return true;
        });

        // TODO: Fix hlog usage - $log.info("captureConditions: " + JSON.stringify(conditions) );
        return  conditions;
    }

    deleteCondition(id: number) {
        var index = -1;
        var i;
        for (i in this.queryView) {
            if (this.queryView[i].id == id) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            for (var j = index - 2; j <= index; j++) {
                if (this.queryView[j].dataSource && this.queryView[j].bindValue) {
                    delete this.queryView[j].dataSource[this.queryView[j].bindValue];
                }
            }
            this.queryView.splice(index - 2, 3);
        }

        if (this.queryView.length === 0) {
            this.isQueryViewLengthZero = true;
        }
    }

    clearFilters() {
        // TODO: Fix hlog usage - $log.info("clear");
        try {
            while (this.queryView.length) {
                this.deleteCondition(this.queryView[2].id as number);
            }
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
    }

    getOpById(oid: string) {
        let iter = this.ops.values();
        let arr;
        while ( (arr = iter.next().value) ) {
            let op = arr.find((o) => {
                return o.id === oid;
            });
            if ( op ) {
                return op;
            }
        }
    }

    addAggregateColumns() {
        this.addDataSet.aggregateColumns = [];

        var fields = this.fieldsForQueryType;

        for ( var item of fields ) {
            if (item.qOpGroupName == 'number') {
                var newc = {
                    "id":      item.id,
                    "name":    this.getVariMessage(item.displayKey),
                    "group":   this.getVariMessage(item.groupingKey),
                    "opGroup": item.qOpGroupName
                };
                this.addDataSet.aggregateColumns.push(newc);
            }
        }
    }

    onChangeOfAggregateFunction() {
        this.aggregateColumnEnabled = (this.addDataSet.aggregateFunction != 'count');
        if (!this.aggregateColumnEnabled) {
            this.addDataSet.aggregateColumn = 0;
            if (this.addDataSet) {
                let uniqueId = this.getUniqueIdByModule();
                this.addDataSet.aggregateColumn = uniqueId;
            }
        }
        // this.addDataSet.aggregateColumn = '';
        // this.addDataSet.aggregateFunction = '';

        // if (this.addDataSet.aggregateColumn != '') {
        //     let oid = this.addDataSet.aggregateColumn;
        //     $log.info(oid);
        //     let field = this.getColumnById(oid);
        //     // let op = this.getOpById(oid);
        //     $log.info(this.addDataSet.aggregateColumn + " " + field.opGroup);
        //     this.loadAggregateFunctions(field.opGroup);
        // }
    }

    loadAggregateFunctions() {
        this.aggregateFunctions = [
            {
                "id":           "1",
                "displayLabel": this.vari[0].AGGREGATE_COUNT,
                "value":        'count'
            },
            {
                "id":           "2",
                "displayLabel": this.vari[0].AGGREGATE_SUM,
                "value":        'sum'
            },
            {
                "id":           "3",
                "displayLabel": this.vari[0].AGGREGATE_AVG,
                "value":        'avg'
            }
        ];
    }

    onDatasetTypeChange() {
        if (this.addDataSet) {
            this.isFreeFormDataset = this.addDataSet.isDefined == "F" ? true : false;
        }
        if (this.addDataSet && this.addDataSet.dataSource) {
            this.onChangeOfDataSource();
        }
    }

    addFreeformQuery() {
        let warningMessage = this.vari[0].FREEFORM_QUERY_MODAL_TYPE_QUESTION;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.isDrillDown = "T";
                    this.addDataSet.selectClause = "count(*)";
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.isDrillDown = "F";
                    this.addDataSet.query = "select count(*) from";
                }
                this.plusButtonClicked = true;
            });
    }

    getAllowedBusinessunits() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataManagerService.getAllowedbusinessUnitList(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.avaliableBusinessUnitList = [];
                let idx = 1;
                data.businessUnitList.forEach(element => {
                    this.avaliableBusinessUnitList.push({
                        "id":    idx,
                        "value": element
                    });
                    idx++;
                });
                data.businessUnitList;
            }
        });
    }

    getFreeFormQuery() {
        let freeFormQuery = "";
        if (this.isDrillDown == "T") {
            freeFormQuery =  "SELECT " + this.addDataSet.selectClause
            + " FROM " + this.addDataSet.fromClause;
            if (this.addDataSet.whereClause && this.addDataSet.whereClause !== "") {
                freeFormQuery += " WHERE " + this.addDataSet.whereClause;
            }
        } else if (this.isDrillDown == "F") {
            freeFormQuery =  this.addDataSet.query;
        }
        return freeFormQuery;
    }

    parseQuery(sqlQuery: string) {
        sqlQuery = sqlQuery.toUpperCase();
        let res: any = {};
        if (sqlQuery.indexOf("WHERE") > -1) {
            let whereClauseIndex = sqlQuery.indexOf("WHERE");
            res.whereClause = sqlQuery.substring(whereClauseIndex+5).trim();
            sqlQuery = sqlQuery.substring(0,whereClauseIndex);
        }
        if (sqlQuery.indexOf("FROM") > -1) {
            let tokens = sqlQuery.split("FROM");
            res.fromClause = tokens[1].trim();
            sqlQuery = tokens[0];
        }
        if (sqlQuery.indexOf("SELECT") > -1) {
            let tokens = sqlQuery.split("SELECT");
            res.selectClause = tokens[1].trim();
        }
        return res;
    }

    testQuery() {
        if (!this.isTestQueryParamsValid()) {
            return;
        }

        let querySQL = this.getFreeFormQuery();
        if (!querySQL.toUpperCase().startsWith("SELECT")) {
            let warningMessage = this.vari[0].QUERY_MISSING_STARTING_SELECT;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params = {
            "querySQL":     querySQL,
            "businessUnit": this.userData.businessUnit
        };
        this.dataManagerService.testQuery(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let successMessage = this.vari[0].SUCCESSFUL_QUERY_TEST.replace('%d%', data.queryResult);
                this.tipSharedService.messageDialogBoxService.show(successMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    isTestQueryParamsValid() {
        let isValid = false;
        let warningMessage = "";
        if (this.isDrillDown === "T" && isNullOrEmptyString(this.addDataSet.selectClause)) {
            warningMessage = this.getVariMessage(this.vari[0].PROVIDE_SELECT_CLAUSE);
        } else if (this.isDrillDown === "T" && isNullOrEmptyString(this.addDataSet.fromClause)) {
            warningMessage = this.getVariMessage(this.vari[0].PROVIDE_FROM_CLAUSE);
        } else if (this.isDrillDown === "F" && (isNullOrEmptyString(this.addDataSet.query) || this.addDataSet.query === "select count(*) from")) {
            warningMessage = this.getVariMessage(this.vari[0].PROVIDE_VALID_QUERY);
        } else {
            isValid = true;
        }

        if (!isValid) {
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    getKeyByValue(object, value) { // found no usage
        return Object.keys(object).find(key => object[key] === value);
    }

    refreshData() {
        if (this.lastClickedCell && this.lastClickedCell.data && this.lastClickedCell.data.gDashboardConfigWebPk) {
            this.refreshedDataset.push(this.lastClickedCell.data.itemId);
            localStorage.setItem('refreshData', JSON.stringify(this.refreshedDataset));
        }
    }

    goBackToDashboard() {
        this.navigate(['/app/dashboard'], {});
    }

    testDefinedQuery() {
        if (!this.isTestDefinedQueryParamsValid()) {
            return;
        }

        var params: GDashboardConfigWebQuery = {
            "queryType":         this.addDataSet.dataSource,
            "aggregateFunction": this.addDataSet.aggregateFunction,
            "aggregateColumn":   this.addDataSet.aggregateColumn,

        };
        params.columnList = this.addDataSet.selectedColumns.map(function (rec) {
            return rec.id;
        });

        this.isRequiredFieldEmpty = false;
        params.conditions = this.captureConditions();

        if (!this.isRequiredFieldEmpty) {
            params.executeBusinessUnit = this.addDataSet.executeBusinessUnit ? this.addDataSet.executeBusinessUnit : this.userData.businessUnit;

            this.dataManagerService.testDefinedQuery(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let successMessage = this.vari[0].SUCCESSFUL_QUERY_TEST.replace('%d%', data.queryResult);
                    this.tipSharedService.messageDialogBoxService.show(successMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            let warningMessage = this.getVariMessage("REQUIRED_FIELDS_FOR_THE_QUERY_BUILDER_ARE_MISSING");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    isTestDefinedQueryParamsValid() {
        let isValid = false;
        let warningMessage = "";
        if (!this.addDataSet.dataSource) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_DATASOURCE);
        } else if (!this.addDataSet.updateFrequency) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_UPDATE_FREQUENCY);
        } else if (this.addDataSet.updateFrequency === 'custom' && !this.isCustomFrequencyTypeValid()) {
            warningMessage = this.getVariMessage(this.vari[0].INVALID_CUSTOM_FREQUENCY);
        } else if (!(this.addDataSet.selectedColumns && this.addDataSet.selectedColumns.length > 0)) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_DRILLDOWN_COLUMNS);
        } else if (!this.addDataSet.aggregateFunction) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_AGGREGATE_FUCTION);
        } else if (this.addDataSet.aggregateFunction != "count" && !this.isAggregateColumnValid()) {
            warningMessage = this.getVariMessage(this.vari[0].SELECT_AGGREGATE_COLUMN);
        } else {
            isValid = true;
        }

        if (!isValid) {
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    openNotificationTemplateFindForm(isFromHigh: boolean) {
        this.isFromHigh = isFromHigh;
        // openNotificationTemplateFindForm(this, 'DASHBO');
        this.notificationFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent) {
        if (template) {
            if ( this.isFromHigh) {
                this.addDataSet.highAlertNotiTemplate = template.description;
                this.addDataSet.highAlertNotiTemplatePk = template.gNotificationTemplatePk;
            } else {
                this.addDataSet.lowAlertNotiTemplate = template.description;
                this.addDataSet.lowAlertNotiTemplatePk = template.gNotificationTemplatePk;
            }
        }
    }

    setNotificationTemplateValue(data: DefaultDashboardNotificationTemplateDTO) {
        this.addDataSet.highAlertNotiTemplate = data.highAlertNotiTemplate;
        this.addDataSet.highAlertNotiTemplatePk = data.highAlertNotiTemplatePk;
        this.addDataSet.lowAlertNotiTemplate = data.lowAlertNotiTemplate;
        this.addDataSet.lowAlertNotiTemplatePk = data.lowAlertNotiTemplatePk;
    }
    filterRemainingColumns(data: QuerySetupResponseDTO) {
        let remColumns = [];
        lodash.forEach(data.fields, (field: any)=>{
            let fieldName = field.dbField;
            if (fieldName.includes("SHAND_")) {
                if (data.specialHandlingMaps.hasOwnProperty(fieldName)) {
                    remColumns.push(field);
                }
            } else {
                remColumns.push(field);
            }
        });
        return remColumns;
    }

    getClassForTipQaUi(element: TipQaUiElement) {
        return element.width === null ? 'col-xs-12 col-sm-6 col-md-4' : element.width;
    }

}

type ColumnType = {
    "id":      number,
    "name":    string,
    "group":   string,
    "opGroup": string
}

