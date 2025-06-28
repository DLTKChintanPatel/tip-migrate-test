'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmTaskPlanTemplateDomain } from '../dmTaskPlanTemplate.domain';
import { GTaskPlanTemplateLowerListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateLowerListResponseDTO.model';
import { GTaskPlanTemplateUpperRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GTaskPlanTemplateUpperResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperResponseDTO.model';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class DmTaskPlanTemplateFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService, private domain: DmTaskPlanTemplateDomain) {
        this.angularDataService = angularDataService;
    }

    getGTaskPlanTemplateLowerList(params: GTaskPlanTemplateUpperRequestDTO) {
        return this.angularDataService.getGTaskPlanTemplateLowerList(params).pipe(
            map(response => response.body)
        );
    }

    saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(params: GTaskPlanTemplateLowerListResponseDTO): Observable<GTaskPlanTemplateLowerListResponseDTO> {
        return this.angularDataService.saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(params).pipe(
            map(response => response.body)
        );
    }

    saveOrUpdateGTaskPlanTemplateUpper(params: GTaskPlanTemplateUpperResponseDTO) {
        return this.angularDataService.saveOrUpdateGTaskPlanTemplateUpper(params).pipe(
          map(response => response.body)
        );
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>, readOnly: boolean) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'dmTaskPlanTemplateFormViewGrid1',
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   this.domain.fromModule == 'CM' ? lang['CM_TASK_CODE'] : lang['TASK_CODE'],
                "cssClass":  'uppercase',
                "cellTemplate": "taskCodeViewTemplate",
                "editCellTemplate": "taskCodeEditTemplate",
            },
            {
				"id":	'dmTaskPlanTemplateFormViewGrid2',
                "alignment":    'center',
                "dataField":    'taskDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmTaskPlanTemplateFormViewGrid3',
                "alignment":          'center',
                "dataField":          'header',
                "caption":            lang['HEADER'],
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.header == 'T' || data.header == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "dataType":  'number',
                "caption":   lang['TASK_SEQUENCE'],
            },
            {
                "alignment":    'center',
                "dataField":    'taskCompletion',
                "caption":      lang['TASK_COMPLETION'],
                "cellTemplate": 'taskCompletionTemplate',
                "editCellTemplate": "taskCompletionTemplate",
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment": 'center',
                "dataField": 'assignTo',
                "caption":   lang['ASSIGNED_TO'],
                "cellTemplate": "assignToViewTemplate",
                "editCellTemplate": "assignToEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}

