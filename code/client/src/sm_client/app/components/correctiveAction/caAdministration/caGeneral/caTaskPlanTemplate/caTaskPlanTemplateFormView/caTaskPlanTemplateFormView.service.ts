'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';
import { MemoRequestDTO } from '../../../../../../common/dataservice/dto/memoRequestDTO.model';
import { CaTaskPlanTemplateNameRequestDTO } from '../../../../../../common/dataservice/dto/caTaskPlanTemplateNameRequestDTO.model';
import { CaTaskPlanCaCodeTemplateDeleteRequestDTO } from '../../../../../../common/dataservice/dto/caTaskPlanCaCodeTemplateDeleteRequestDTO.model';
import { CaTaskPlanCaCodeTemplateSaveRequestDTO } from '../../../../../../common/dataservice/dto/caTaskPlanCaCodeTemplateSaveRequestDTO.model';
import { SaveCaTaskPlanTemplateUpperDTO } from '../../../../../../common/dataservice/dto/saveCaTaskPlanTemplateUpperDTO.model';
import { Observable } from 'rxjs';
import { CaTaskPlanTemplateNameResponseDTO } from '../../../../../../common/dataservice/dto/caTaskPlanTemplateNameResponseDTO.model';
import { BaseDTO } from '../../../../../../common/dataservice/dto/baseDTO.model';
import { DmWhereUsedRequestDTO } from '../../../../../../common/dataservice/dto/dmWhereUsedRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CaTaskPlanTemplateFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCaTaskPlanTemplateNameData(params: CaTaskPlanTemplateNameRequestDTO) {
        return this.angularDataService.getCaTaskPlanTemplateNameData(params).pipe(
            map(response => response.body)
        );
    }

    deleteCaCodeTemplateData(params: CaTaskPlanCaCodeTemplateDeleteRequestDTO) {
        return this.angularDataService.deleteCaCodeTemplateData(params).pipe(
            map(response => response.body)
        );
    }

    saveCaTaskPlanCaCodeTemplate(params: CaTaskPlanCaCodeTemplateSaveRequestDTO): Observable<CaTaskPlanTemplateNameResponseDTO> {
        return this.angularDataService.saveCaTaskPlanCaCodeTemplate(params).pipe(
            map(response => response.body)
        );
    }

    saveCaTaskPlanUpperData(params: SaveCaTaskPlanTemplateUpperDTO) {
        return this.angularDataService.saveCaTaskPlanUpperData(params).pipe(
          map(response => response.body)
        );
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }
    
  updateDmWhereUsedList(params: DmWhereUsedRequestDTO): Observable<BaseDTO> {
    return this.angularDataService.updateDmWhereUsedList(params).pipe(map(response => response.body));
   }
    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'caTaskPlanTemplateFormViewGrid1',
                "alignment":     'center',
                "dataField":     'correctCode',
                "caption":       lang['CORRECTIVE_ACTION_CODE'],
                "cellTemplate": "correctiveActionViewTemplate",
                "editCellTemplate": "correctiveActionEditTemplate",
            },
            {
				"id":	'caTaskPlanTemplateFormViewGrid2',
                "alignment":    'center',
                "dataField":    'correctLongDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caTaskPlanTemplateFormViewGrid3',
                "alignment":    'center',
                "dataField":    'taskSequence',
                "dataType":     'number',
                "caption":      lang['TASK_SEQUENCE'],
                "allowEditing": true
            },
            {
				"id":	'caTaskPlanTemplateFormViewGrid4',
                "alignment": 'center',
                "dataField": 'assignTo',
                "caption":   lang['ASSIGNED_TO'],
                "cellTemplate": "assignToViewTemplate",
                "editCellTemplate": "assignToEditTemplate",
            },
            {
				"id":	'caTaskPlanTemplateFormViewGrid5',
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caTaskPlanTemplateFormViewGrid6',
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caTaskPlanTemplateFormViewGrid7',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caTaskPlanTemplateFormViewGrid8',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":       lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}

