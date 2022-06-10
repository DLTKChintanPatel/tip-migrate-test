// LINT_TAG 8545C7AB4B6AA49CCA44920A22317DB3599CB766F46B54133EF758D99806470F
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import DataService from '../../../common/dataservice/dataService.js';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { CriteriaStatusDeleteOrReactivateRequestDTO } from '../../../common/dataservice/dto/CriteriaStatusDeleteOrReactivateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CriteriaStatusService {
  angularDataService: AngularDataService;
  dataService: DataService;

    constructor(angularDataService: AngularDataService, dataService: DataService) {
        this.angularDataService = angularDataService;
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'statusCode',
                "caption":   lang.CRITERIA_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'statusCodeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   lang.APPLIES_TO_AM
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToGt',
                "caption":   lang.APPLIES_TO_GT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   lang.APPLIES_TO_IP
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   lang.APPLIES_TO_RI
            },
            {
                "alignment": 'center',
                "dataField": 'amComplete',
                "caption":   lang.IS_AM_OPERATION_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'gtComplete',
                "caption":   lang.IS_GT_OPERATION_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'ipComplete',
                "caption":   lang.IS_IP_OPERATION_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'riComplete',
                "caption":   lang.IS_RI_OPERATION_COMPLETE
            },
            {
                "alignment": 'center',
                "dataField": 'excludeCriteriaReportsAm',
                "caption":   lang.EXCLUDE_CRITERIA_FROM_AM_REPORTS
            },
            {
                "alignment": 'center',
                "dataField": 'excludeCriteriaReportsGt',
                "caption":   lang.EXCLUDE_CRITERIA_FROM_GT_REPORTS
            },
            {
                "alignment": 'center',
                "dataField": 'excludeCriteriaReportsIp',
                "caption":   lang.EXCLUDE_CRITERIA_FROM_IP_REPORTS
            },
            {
                "alignment": 'center',
                "dataField": 'excludeCriteriaReportsRi',
                "caption":   lang.EXCLUDE_CRITERIA_FROM_RI_REPORTS
            },
            {
                "alignment": 'center',
                "dataField": 'suppressCriteriaMeasureIp',
                "caption":   lang.SUPPRESS_IP_CRITERIA_MEASUREMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'suppressCriteriaMeasureRi',
                "caption":   lang.SUPPRESS_RI_CRITERIA_MEASUREMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    deleteOrReactivateCriteriaStatus(params: CriteriaStatusDeleteOrReactivateRequestDTO) {
        return this.angularDataService.deleteOrReactivateCriteriaStatus(params).pipe(
            map(response => response.body)
          );
    }
}

