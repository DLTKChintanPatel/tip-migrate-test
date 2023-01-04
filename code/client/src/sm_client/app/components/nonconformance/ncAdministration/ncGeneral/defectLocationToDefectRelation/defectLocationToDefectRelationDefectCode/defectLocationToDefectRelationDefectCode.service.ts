// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DefectLocationDefectRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationDefectRelDeleteRequestDTO.model';
import { DefectLocationDefectRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationDefectRelSaveRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class DefectLocationToDefectRelationDefectCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveDefectLocationToDefectCode(params: DefectLocationDefectRelSaveRequestDTO) {
        return this.angularDataService.saveDefectLocationToDefectCode(params).pipe(
          map(response => response.body)
        );
    }

    deleteDefectLocationToDefectCode(params: DefectLocationDefectRelDeleteRequestDTO) {
        return this.angularDataService.deleteDefectLocationToDefectCode(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang) {
        let columns:TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'defectCode',
                "caption":      lang.DEFECT_CODE,
                "allowEditing": true,
                "cellTemplate": "defectCodeViewTemplate",
                "editCellTemplate": "defectCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'defLongDesc' ? 'defLongDesc' : null,
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

}

