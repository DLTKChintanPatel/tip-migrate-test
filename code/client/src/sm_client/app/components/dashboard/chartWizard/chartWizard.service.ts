import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DashboardQueryDTO } from "src/sm_client/app/common/dataservice/dto/dashboardQueryDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { Observable } from "rxjs";
import { DashboardResponseDTO } from "src/sm_client/app/common/dataservice/dto/dashboardResponseDTO.model";
import { QFieldDTO } from "src/sm_client/app/common/dataservice/dto/qFieldDTO.model";

@Injectable({
    providedIn: 'root'
})
export class ChartWizardService {

    constructor(private angularDataService: AngularDataService) {}

    getCharts(params: DashboardQueryDTO): Observable<DashboardResponseDTO[]> {
        return this.angularDataService.getCharts(params).pipe(
            map(response => response.body)
        );
    }

    getQueries() {
        return this.angularDataService.getQueries().pipe(
            map(response => response.body)
        )
    }

    getQueryDetails(params: DashboardQueryDTO): Observable<DashboardResponseDTO> {
        return this.angularDataService.getQueryDetails(params).pipe(
            map(response => response.body)
        );
    }

    getFieldsForQueryType(params: DashboardQueryDTO): Observable<QFieldDTO[]> {
        return this.angularDataService.getFieldsForQueryType(params).pipe(
            map(response => response.body)
        );
    }

    deactivateChart(params: DashboardQueryDTO) {
        return this.angularDataService.deactivateChart(params).pipe(
            map(response => response.body)
        )
    }

    getChart(params: DashboardQueryDTO): Observable<DashboardResponseDTO> {
        return this.angularDataService.getChart(params).pipe(
            map(response => response.body)
        )
    }

    saveChart(params: DashboardQueryDTO) {
        return this.angularDataService.saveChart(params).pipe(
            map(response => response.body)
        )
    }

    updateChart(params: DashboardQueryDTO) {
        return this.angularDataService.updateChart(params).pipe(
            map(response => response.body)
        )
    }

    getChartWizardGridColumns(lang){
        let columns: TipGridColumn[] = [
            {
                dataField: "rStatus";
                width: 35;
                allowFiltering: false;
                allowSorting: true;
                caption: lang.STATUS;
                visible: false;
                sortOrder: 'desc'
            },
            {
                dataField: "actionEdit";
                width: 35;
                allowFiltering: false;
                allowSorting: false;
                cellTemplate: function (container, options) {
                    $('<i class="fa fa-pencil action-icon"></i>').appendTo(container);
                },
                caption: lang.EDIT
            },
            {
                dataField: "actionDeactivate";
                width: 50;
                allowFiltering: false;
                allowSorting: false;
                cellTemplate: function (container, options) {
                    if (options && options.data && options.data.rStatus === 'A') {
                        $('<i class="fa fa-trash action-icon"></i>').appendTo(container);
                    } else {
                        $('<div class="deactivated-dataset"></div>').appendTo(container);
                    }
                },
                caption: lang.DELETE
            },
            {
                alignment: 'left';
                dataField: 'chartName';
                caption: lang.CHART_NAME;
                allowSorting: true;
                sortOrder: 'asc'
            },
           {
            alignment: 'left';
            dataField: 'queryName';
            caption: lang.DATASET_NAME;
            allowSorting: true
            },
           {
               alignment: 'left';
               dataField: 'chartType';
               allowFiltering: false;
               allowSorting: false;
               caption: lang.CHART_TYPE
           },
           {
               alignment: 'left';
               dataField: 'lastModified';
               allowFiltering: false;
               allowSorting: false;
               dataType !: 'date';
               caption: lang.DATE_MODIFIED
           },
           {
               alignment: 'left';
               dataField: 'whoModified';
               allowFiltering: false;
               allowSorting: false;
               caption: lang.WHO_MODIFIED
           }
       ];
       return columns;
    }
}