import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { DashboardQueryDTO } from "src/sm_client/app/common/dataservice/dto/dashboardQueryDTO.model";
import { QuerySetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/querySetupRequestDTO.model";
import { TestQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/testQueryRequestDTO.model";
import { GDashboardConfigWebQuery } from "src/sm_client/app/common/dataservice/util/gDashboardConfigWebQuery.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable(
    {providedIn: 'root'}
)
export class DataManagerService {
    constructor(private angularDataService: AngularDataService) {};

    getDataManagerGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "dataField":      "rStatus",
                "width":          35,
                "allowFiltering": false,
                "allowSorting":   true,
                "caption":        lang.STATUS,
                "visible":        false
            },
            {
                "dataField":      "actionEdit",
                "width":          35,
                "allowFiltering": false,
                "allowSorting":   false,
                "cellTemplate":   function (container, options) {
                    $('<i class="fa fa-pencil action-icon"></i>').appendTo(container);
                },
                "caption": lang.EDIT
            },
            {
                "dataField":      "actionDeactivate",
                "width":          50,
                "allowFiltering": false,
                "allowSorting":   false,
                "cellTemplate":   function (container, options) {
                    if (options && options.data && options.data.rStatus === 'A') {
                        $('<i class="fa fa-trash action-icon"></i>').appendTo(container);
                    } else {
                        $('<div class="deactivated-dataset"></div>').appendTo(container);
                    }
                },
                "caption": lang.DELETE
            },
            {
                "alignment":    'left',
                "dataField":    'description',
                "caption":      lang.DATASET_NAME,
                "allowSorting": true,
                "sortOrder":    'asc'
            },
            {
                "alignment":      'left',
                "dataField":      'scheduleValue',
                "allowFiltering": false,
                "caption":        lang.UPDATE_FREQUENCY
            },
            {
                "alignment":      'left',
                "dataField":      'lastModified',
                "allowFiltering": false,
                "caption":        lang.DATE_MODIFIED
            },
            {
                "alignment":      'left',
                "dataField":      'whoModified',
                "allowFiltering": false,
                "caption":        lang.WHO_MODIFIED
            }
        ];
        return columns;
    }

    getAllowedbusinessUnitList(params: BaseRequestDTO) {
        return this.angularDataService.getAllowedbusinessUnitList(params).pipe(
            map(response => response.body)
        );
    }

    testQuery(params: TestQueryRequestDTO) {
        return this.angularDataService.testQuery(params).pipe(
            map(response => response.body)
        );
    }

    testDefinedQuery(params: GDashboardConfigWebQuery) {
        return this.angularDataService.testDefinedQuery(params).pipe(
            map(response => response.body)
        );
    }

    getColumnListForFreeForm(params: DashboardQueryDTO) {
        return this.angularDataService.getColumnListForFreeForm(params).pipe(
            map(response => response.body)
        );
    }

    getDefaultEmailTemplate(params: BaseRequestDTO) {
        return this.angularDataService.getDefaultDashboardEmailTemplate(params).pipe(
            map(response => response.body)
        );
    }

    getQueries() {
        return this.angularDataService.getQueries().pipe(
            map(response => response.body)
        )
    }

    getQueryDetails(params: DashboardQueryDTO) {
        return this.angularDataService.getQueryDetails(params).pipe(
            map(response => response.body)
        )
    }

    getDataManagerDataSources() {
        return this.angularDataService.getDataManagerDataSources().pipe(
            map(response => response.body)
        )
    }

    getOperatorsForQueryType(params: QuerySetupRequestDTO) {
        return this.angularDataService.getOperatorsForQueryType(params).pipe(
            map(response => response.body)
        )
    }

    getFieldsForQueryType(params: DashboardQueryDTO) { 
        return this.angularDataService.getFieldsForQueryType(params).pipe(
            map(response => response.body)
        )
    }

    saveQuery(params: DashboardQueryDTO) {
        return this.angularDataService.saveQuery(params).pipe(
            map(response => response.body)
        )
    }

    updateQuery(params: DashboardQueryDTO) {
        return this.angularDataService.updateQuery(params).pipe(
            map(response => response.body)
        )
    }

}