import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import BaseComponentController from "../../baseComponent.controller";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../common/enums-angular";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { ChartWizardService } from "./ChartWizard.service";
import $log from 'hlog';
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { DashboardResponseDTO } from "src/sm_client/app/common/dataservice/dto/dashboardResponseDTO.model";
import { CellClickEvent } from "devextreme/ui/data_grid";
import { QFieldDTO } from "src/sm_client/app/common/dataservice/dto/qFieldDTO.model";
import Globalize from "jquery/globalize";
import lodash from "lodash";
import { DashboardQueryDTO } from "src/sm_client/app/common/dataservice/dto/dashboardQueryDTO.model";



@Component({
    selector: 'chart-wizard',
	templateUrl: './chartWizard.html'
})
export class ChartWizardComponent extends BaseComponentController implements OnInit, OnDestroy {
    canSaveChart: boolean;
    addingChart: boolean;
    chartWizardGridConfig: TipGridConfig<DashboardResponseDTO>;
    chartWizardGridContainer: string;
    chartWizardGridData: DashboardResponseDTO[];
    chartWizardConfigGenericName: string;
    isRstatus: boolean;
    addChart: ChartType;
    lastClickedCell: CellClickEvent;
    queries: DashboardResponseDTO[];
    dataSetQueries: DashboardResponseDTO[];
    fieldsForQueryType: QFieldDTO[];
    chartTypes: { displayLabel: string; value: string; }[];
    yAxisColumn: any;



    constructor(private chartWizardService: ChartWizardService, tipSharedService: TipSharedService) {
        super("chartWizard", tipSharedService.dataService, tipSharedService.uiRouter, null, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        // REST.set(this, dataService);
        this.canSaveChart = false;
        this.addingChart = false;

        super.activate();

        let lastPasswordChangeDate = this.userData.lastPasswordChangeDate;
        let frcPasswordChg = 0;

        this.setLanguage()

        this.tipSharedService.rootScope.$on('UPDATE_LANG', (event, arg) => {
            this.vari = this.dataService.returnLanguage();
        })

        Globalize.addCultureInfo("en", {
            "messages": {
                "dxList-selectAll":              "Select all",
                "dxDataGrid-headerFilterOK":     "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText":         "No data"
            }
        });

        if (this.vari) {
            this.chartWizardGridConfig = this.getChartWizardGridConfig();
            this.lang = this.vari[0];
        } else {
            this.tipSharedService.rootScope.$on('LANGUAGE_READY', (event, arg) => {
                this.vari = this.dataService.returnLanguage();
                this.chartWizardGridConfig = this.getChartWizardGridConfig();
            });
        }

        this.chartWizardGridContainer = 'chartWizardGridContainer';
        this.chartWizardGridData = [];
        this.chartWizardConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.CHARTWIZARD_GRID_GENERIC_NAME;

        this.isRstatus = false;
        this.addChart = {};
        this.loadChartWizardGrid();
        // this.loadDataSources();
        this.loadQueries();
        this.loadChartTypes();
    }


    setLanguage(): void {
        this.vari = this.dataService.returnLanguage();
    }

    getChartWizardGridConfig(): TipGridConfig<DashboardResponseDTO> {
       
        let gridConfig = GridComponent.getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig.columns = this.chartWizardService.getChartWizardGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "allowAdding": false,
            "allowUpdating": true,
            "allowDeleting": true
        }

        gridConfig.filterRow = {
            "visible": true
        };
        gridConfig.paging = {
            "pageSize": 15
        };
        // gridConfig.toolbarOptions = {}; to do
        gridConfig.onCellClick =  (clickedCell) => {
            if (typeof clickedCell.data === "undefined" || (clickedCell.column.dataField !== "actionDeactivate" && clickedCell.column.dataField !== "actionEdit")) {
                return;
            }

            this.lastClickedCell = clickedCell;
            if (clickedCell.column.dataField === "actionEdit") {
                this.loadAddChartModalWithRecordData();
            } else  if (clickedCell.column.dataField === "actionDeactivate") {
                showModal("#DeleteChartModal");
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

    deactivateChart(): void {
        this
            .chartWizardService
            .deactivateChart({
                "chartId": this.lastClickedCell.data.chartId
            })
            .subscribe(data => {
                // if (data && data.message) {
                //     this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                // } else {
                //     this.loadChartWizardGrid(); // to do
                // }
                this.loadChartWizardGrid();
            }, err => {
                this.loadChartWizardGrid();
            });
    }

    loadAddChartModalWithRecordData(): void {
        this.initAddChart();
        this
            .chartWizardService
            .getChart({
                "chartId": this.lastClickedCell.data.chartId
            })
            .subscribe(data => {
                var chartDetails = data;
                // itemId is the queryId
                if (chartDetails && chartDetails.itemId) {
                    var selectedQuery = this.queries.filter((query) => {
                        return query.itemId === chartDetails.itemId;
                    })[0];

                    this.addChart.chartName = chartDetails.chartName;
                    this.addChart.chartType = chartDetails.chartType;
                    this.addChart.queryId = chartDetails.itemId;
                    // this.addChart.dataSource = chartDetails.queryType;
                    this.addChart.xAxis = chartDetails.xAxisLabel;
                    this.addChart.yAxis = chartDetails.yAxisLabel;
                    //this.addChart.yAxis = chartDetails.yAxisField;
                    this.addChart.chartPointsToPlot = chartDetails.chartPointsToPlot;
                    this.chartModified();

                    this
                        .chartWizardService
                        .getQueryDetails({
                            "gDashboardConfigWebPk": selectedQuery.gDashboardConfigWebPk
                        })
                        .subscribe(data => {
                            var queryDetails = data;
                            this
                                .fetchFieldsForQueryType(queryDetails.queryType)
                                .then( (data) => {
                                    this.fieldsForQueryType = data;
                                   
                                    this.addingChart = false;
                                   showModal("#AddChartWizardModal");
                                });
                        });
                }
            });
    }

    loadChartWizardGrid(): void {
         this.chartWizardService.getCharts({})
            .subscribe(data => {
                $log.info('loadChartWizardGrid Received: ', data);
                if (data && data[0].message) {
                    this.tipSharedService.uiRouter.stateService.go('error', { "data": data[0].message });
                } else {
                    this.chartWizardGridData = data;
                  
                }
            });
    }
   

    loadQueries(): void {
        this
            .chartWizardService
            .getQueries()
            .subscribe(data => {
                this.queries = data;
                this.dataSetQueries = lodash.cloneDeep(this.queries).sort((a, b) => {
                    if(a.description < b.description) return -1;
                    if(a.description > b.description) return 1;
                    return 0;
                })
                // description, itemId, gDashboardConfigWebPk
            });
    }

    onChangeOfDataset(): void {
        console.log(this.addChart.queryId);
        var selectedQuery = this.queries.filter((rec) => {
            return rec.itemId === this.addChart.queryId;
        })[0];
        this
            .chartWizardService
            .getQueryDetails({
                "gDashboardConfigWebPk": selectedQuery.gDashboardConfigWebPk
            })
            .subscribe(data => {
                var queryDetails = data;
                this.addChart.chartPointsToPlot = data.pointsToPlot;
                this
                    .fetchFieldsForQueryType(queryDetails.queryType)
                    .then((data1) => {
                        this.fieldsForQueryType = data1;
                       
                        this.chartModified();
                    });
            });
    }

    loadChartTypes(): void {
        this.chartTypes = [
            {
                "displayLabel": 'Bar',
                "value":        'bar'
            },
            {
                "displayLabel": 'Line',
                "value":        'line'
            },
            {
                "displayLabel": this.getVariMessage('CIRCLE_GAUGE'),
                "value":        'circleGauge'
            }
        ];
    }

    fetchFieldsForQueryType(queryType: string): Promise<QFieldDTO[]> {
        return  firstValueFrom(this
            .chartWizardService
            .getFieldsForQueryType({
                "queryType": queryType
            }));
    }

    addChartMethod(): void {
        this.initAddChart();
        showModal("#AddChartWizardModal");
    }

    saveUpdateChart(): void {
        var dataToBeSaved: DashboardQueryDTO = {
            "chartName":         this.addChart.chartName,
            "chartType":         this.addChart.chartType,
            "queryId":           this.addChart.queryId,
            "yAxisColumn":       this.yAxisColumn,
            "chartPointsToPlot": this.addChart.chartPointsToPlot,
            "xAxisLabel":        this.addChart.xAxis,
            "yAxisLabel":        this.addChart.yAxis
            // yAxisColumn: this.addChart.yAxis,
        };

        var methodToBeCalled = 'saveChart';
        if (this.lastClickedCell && this.lastClickedCell.data && this.lastClickedCell.data.chartId) {
            dataToBeSaved['chartId'] =  this.lastClickedCell.data.chartId;
            methodToBeCalled = 'updateChart';
        }

        let observerCall;

        if(methodToBeCalled ==='saveChart') {
            observerCall = this.chartWizardService.saveChart(dataToBeSaved);
        } else {
            observerCall = this.chartWizardService.updateChart(dataToBeSaved);
        }

        observerCall.subscribe(data => {
            this.lastClickedCell = null;
            this.loadChartWizardGrid();
        })
       
    }

    initAddChart(): void {
        this.addChart = {};
        this.addChart.chartName = '';
        this.addChart.chartType = 'line';
        this.addChart.dataSource = '';
        this.addChart.xAxis = 'Time';
        this.addChart.yAxis = 'Value';
        this.addChart.queryId = 0;
        this.addChart.chartPointsToPlot = 1;
        this.addingChart = true;
    }

    chartModified(): void {
        this.canSaveChart = (this.addChart.chartName != "" && this.addChart.queryId > 0);
        // this.canSaveChart = (this.addChart.chartName != "" && this.addChart.queryId > 0 && this.addChart.yAxis != "");
    }

    goBackToDashboard(): void {
        this.tipSharedService.uiRouter.stateService.go('app.dashboard');
    }



}


type ChartType = {

    chartName?: string;
    chartType?: string;
    queryId?: number;
    xAxis?: string;
    yAxis?: string;
    chartPointsToPlot?: number;
    dataSource?: string

}