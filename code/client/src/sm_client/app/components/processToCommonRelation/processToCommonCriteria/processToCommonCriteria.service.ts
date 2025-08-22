// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpProcessToCommonCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipProcessToCommonCriteriaListRequestDTO.model';
import { IpProcessToCommonCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipProcessToCommonCriteriaRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class ProcessToCommonCriteriaService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIpProcessToCommonCriteriaList(params: IpProcessToCommonCriteriaRequestDTO) {
        return this.angularDataService.getIpProcessToCommonCriteriaList(params).pipe(map(response => response.body));
    }

    getIpProcessToCommonCriteria(params: IpProcessToCommonCriteriaRequestDTO) {
        return this.angularDataService.getIpProcessToCommonCriteria(params).pipe(map(response => response.body));
    }

    saveOrUpdateIpProcessToCommonCriteria(params: IpProcessToCommonCriteriaRequestDTO) {
        return this.angularDataService.saveOrUpdateIpProcessToCommonCriteria(params).pipe(map(response => response.body));
    }

    saveMultipleIpProcessToCommonCriteria(params: IpProcessToCommonCriteriaListRequestDTO) {
        return this.angularDataService.saveMultipleIpProcessToCommonCriteria(params).pipe(map(response => response.body));
    }

    deleteIpProcessToCommonCriteria(params: IpProcessToCommonCriteriaRequestDTO) {
        return this.angularDataService.deleteIpProcessToCommonCriteria(params).pipe(map(response => response.body));
    }

    getCriteriaGridColumns(lang: Map<string, string>, isReadOnly: boolean): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'criteriaCode',
                "caption":   lang["COMMON_CRITERIA_CODE"],
                "cellTemplate": "critCodeViewTemplate",
                "editCellTemplate": "critCodeEditTemplate",
                "validationRules":  [
                    {
                        "type":    "required",
                        "message": lang["PLEASE_ENTER_VALID_CRITERIA"]
                    },
                ]
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang["DESCRIPTION"],
                "cssClass":  'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang["DISPLAY_ORDER"],
                "allowEditing": isReadOnly ? false : true
            },
            {
                "alignment":    'center',
                "dataField":    'warehouse',
                "caption":      lang["WAREHOUSE"],
                "allowEditing": isReadOnly ? false : true,
                "cellTemplate": "wareHouseViewTemplate",
                "editCellTemplate": "wareHouseEditTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "dataType":  'date',
                "caption":   lang["DATE_REVISED"],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'originatingBusinessUnit',
                "caption":   lang["ORIGINATING_BUSINESS_UNIT"],
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
                "cssClass":  'readonly'
            }
        ]
        return columns;
    }
}

