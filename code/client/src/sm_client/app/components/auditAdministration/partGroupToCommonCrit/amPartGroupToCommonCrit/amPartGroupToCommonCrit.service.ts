// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AmPartGroupToCritSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amPartGroupToCritSaveOrUpdateRequestDTO.model';
import { GetAmPartGroupToCommonCritListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAmPartGroupToCommonCritListRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class PartGroupToCommonCritFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getAMPartGroupToCommonCriteriaList(params: GetAmPartGroupToCommonCritListRequestDTO) {
        return this.angularDataService.getAMPartGroupToCommonCriteriaList(params).pipe(
          map(response => response.body)
        );
    }

    saveAMPartGroupToCommonCritData(params: AmPartGroupToCritSaveOrUpdateRequestDTO) {
        return this.angularDataService.saveAMPartGroupToCommonCritData(params).pipe(
          map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'critCode',
                caption: lang["COMMON_CRITERIA_CODE"],
                "cellTemplate": "commCritViewTemplate",
                "editCellTemplate": "commCritEditTemplate",
            }, 
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang["DESCRIPTION"],
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: lang["DISPLAY_ORDER"],
                // sortOrder: 'asc',
                // visible: false,
                // allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang["ORIGINATING_BUSINESS_UNIT"],
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"],
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang["DATE_REVISED"],
                dataType: 'date',
                format: 'M/d/yyyy',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang["REVISED_BY"],
                allowEditing: false
            }
        ]
        return columns;
    }
}

