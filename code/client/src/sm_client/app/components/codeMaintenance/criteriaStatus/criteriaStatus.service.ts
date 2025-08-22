// LINT_TAG 8545C7AB4B6AA49CCA44920A22317DB3599CB766F46B54133EF758D99806470F
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CriteriaStatusDeleteOrReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/CriteriaStatusDeleteOrReactivateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class CriteriaStatusService {
  angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'criteriaStatusGrid1',
                "alignment": 'center',
                "dataField": 'statusCode',
                "caption":   lang.CRITERIA_STATUS
            },
            {
				"id":	'criteriaStatusGrid2',
                "alignment": 'center',
                "dataField": 'statusCodeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
				"id":	'criteriaStatusGrid3',
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   lang.APPLIES_TO_AM
            },
            {
				"id":	'criteriaStatusGrid4',
                "alignment": 'center',
                "dataField": 'appliesToGt',
                "caption":   lang.APPLIES_TO_GT
            },
            {
				"id":	'criteriaStatusGrid5',
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   lang.APPLIES_TO_IP
            },
            {
				"id":	'criteriaStatusGrid6',
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   lang.APPLIES_TO_RI
            },
            {
				"id":	'criteriaStatusGrid7',
                "alignment": 'center',
                "dataField": 'amComplete',
                "caption":   lang.IS_AM_OPERATION_COMPLETE
            },
            {
				"id":	'criteriaStatusGrid8',
                "alignment": 'center',
                "dataField": 'gtComplete',
                "caption":   lang.IS_GT_OPERATION_COMPLETE
            },
            {
				"id":	'criteriaStatusGrid9',
                "alignment": 'center',
                "dataField": 'ipComplete',
                "caption":   lang.IS_IP_OPERATION_COMPLETE
            },
            {
				"id":	'criteriaStatusGrid10',
                "alignment": 'center',
                "dataField": 'riComplete',
                "caption":   lang.IS_RI_OPERATION_COMPLETE
            },
            {
				"id":	'criteriaStatusGrid11',
                "alignment": 'center',
                "dataField": 'excludeCriteriaReportsAm',
                "caption":   lang.EXCLUDE_CRITERIA_FROM_AM_REPORTS
            },
            {
				"id":	'criteriaStatusGrid12',
                "alignment": 'center',
                "dataField": 'excludeCriteriaReportsGt',
                "caption":   lang.EXCLUDE_CRITERIA_FROM_GT_REPORTS
            },
            {
				"id":	'criteriaStatusGrid13',
                "alignment": 'center',
                "dataField": 'excludeCriteriaReportsIp',
                "caption":   lang.EXCLUDE_CRITERIA_FROM_IP_REPORTS
            },
            {
				"id":	'criteriaStatusGrid14',
                "alignment": 'center',
                "dataField": 'excludeCriteriaReportsRi',
                "caption":   lang.EXCLUDE_CRITERIA_FROM_RI_REPORTS
            },
            {
				"id":	'criteriaStatusGrid15',
                "alignment": 'center',
                "dataField": 'suppressCriteriaMeasureIp',
                "caption":   lang.SUPPRESS_IP_CRITERIA_MEASUREMENTS
            },
            {
				"id":	'criteriaStatusGrid16',
                "alignment": 'center',
                "dataField": 'suppressCriteriaMeasureRi',
                "caption":   lang.SUPPRESS_RI_CRITERIA_MEASUREMENTS
            },
            {
				"id":	'criteriaStatusGrid17',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
				"id":	'criteriaStatusGrid18',
                "alignment": 'center',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
				"id":	'criteriaStatusGrid19',
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
				"id":	'criteriaStatusGrid20',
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

