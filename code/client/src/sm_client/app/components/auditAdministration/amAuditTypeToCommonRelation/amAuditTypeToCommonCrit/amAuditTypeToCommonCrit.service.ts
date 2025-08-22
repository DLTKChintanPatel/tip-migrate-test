// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AuditTypeCommCritSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditTypeCommCritSaveRequestDTO.model';
import { AuditTypeCommonCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditTypeCommonCritRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class AmAuditTypeToCommonCritService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getAuditTypeToCommonCriteriaList(params: AuditTypeCommonCritRequestDTO) {
        return this.angularDataService.getAuditTypeToCommonCriteriaList(params).pipe(
            map(response => response.body)
        );
    }

    saveAuditTypeToCommonCritData(params: AuditTypeCommCritSaveRequestDTO) {
        return this.angularDataService.saveAuditTypeToCommonCritData(params).pipe(
            map(response => response.body)
        );
    }
    
    getAuditTypeToCommonCritListGridColumns(lang: Map<string, string>) {
        let columns:TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption": lang["COMMON_CRITERIA_CODE"],
                "cellTemplate": "critCodeViewTemplate",
                "editCellTemplate": "critCodeEditTemplate"
            }, 
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption": lang["DESCRIPTION"],
                "allowEditing": false,
            }, 
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption": lang["DISPLAY_ORDER"],
            }, 
            {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption": lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang["BUSINESS_UNIT"],
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang["DATE_REVISED"],
                "allowEditing": false,
                "dataType": 'date',
                "format": 'M/d/yyyy'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang["REVISED_BY"],
                "allowEditing": false,
            }
        ];
        return columns;
    }
}

