'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import lodash from 'lodash';
import { FindFormTaskCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormTaskCodeListRequestDTO.model';
import { NcTaskPlanTaskCodeTemplatelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTaskCodeTemplatelDeleteRequestDTO.model';
import { NcTaskPlanTaskCodeTemplateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTaskCodeTemplateSaveRequestDTO.model';
import { NcTaskPlanTemplateNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateNameRequestDTO.model';
import { SaveNcTaskPlanTemplateUpperDTO } from 'src/sm_client/app/common/dataservice/dto/saveNcTaskPlanTemplateUpperDTO.model';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { Observable } from 'rxjs';
import { NcTaskPlanTemplateNameResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateNameResponseDTO.model';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';

@Injectable({
    providedIn: 'root',
})
export class NcTaskPlanTemplateFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getNcTaskPlanTemplateNameData(params: NcTaskPlanTemplateNameRequestDTO) {
        return this.angularDataService.getNcTaskPlanTemplateNameData(params).pipe(
            map(response => response.body)
        );
    }

    deleteTaskCodeTemplateData(params: NcTaskPlanTaskCodeTemplatelDeleteRequestDTO) {
        return this.angularDataService.deleteTaskCodeTemplateData(params).pipe(
            map(response => response.body)
        );
    }

    saveNcTaskPlanTaskCodeTemplate(params: NcTaskPlanTaskCodeTemplateSaveRequestDTO): Observable<NcTaskPlanTemplateNameResponseDTO> {
        return this.angularDataService.saveNcTaskPlanTaskCodeTemplate(params).pipe(
            map(response => response.body)
        );
    }

    saveTaskPlanUpperData(params: SaveNcTaskPlanTemplateUpperDTO) {
        return this.angularDataService.saveTaskPlanUpperData(params).pipe(
          map(response => response.body)
        );
    }

    findTaskCodeList(params: FindFormTaskCodeListRequestDTO) {
        return this.angularDataService.findTaskCodeList(params);
    }

    copyAttachments(params: AttachmentCopyRequestDTO) {
        return this.angularDataService.copyAttachments(params);
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>, taskPlanTypeList: { id: string; name: any; }[], ncPwAdmin?: NcPwadmin) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'ncTaskPlanTemplateFormViewGrid1',
                "alignment":     'center',
                "dataField":     'taskCode',
                "caption":       lang['TASK_CODE'],
                "customizeText": (e) => e.value ? lodash.upperCase(String(e.value)) : null,
                "cellTemplate": "ncTaskCodeViewTemplate",
                "editCellTemplate": "ncTaskCodeEditTemplate",
            },
            {
				"id":	'ncTaskPlanTemplateFormViewGrid2',
                "alignment":    'center',
                "dataField":    'taskDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": ncPwAdmin?.allowEditDescTaskPlanTemp == 'T',
                "editCellTemplate": ncPwAdmin?.allowEditDescTaskPlanTemp ? "taskDescEditTemplate" : undefined,
                "cssClass": ncPwAdmin?.allowEditDescTaskPlanTemp ? '' : 'readonly'
            },
            {
				"id":	'ncTaskPlanTemplateFormViewGrid3',
                "alignment":    'center',
                "dataField":    'taskSequence',
                "dataType":     'number',
                "caption":      lang['TASK_SEQUENCE'],
                "allowEditing": true
            },
            {
				"id":	'ncTaskPlanTemplateFormViewGrid4',
                "alignment":    'center',
                "dataField":    'skillLevel',
                "caption":      lang['SKILL_LEVEL'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'ncTaskPlanTemplateFormViewGrid5',
                "alignment":    'center',
                "dataField":    'preventPriorTaskEditSeq',
                "caption":      lang['PREVENT_PRIOR_TASK_EDIT_INCOM_AT_NC'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "calculateCellValue": function (data) {
                    let taskType = taskPlanTypeList.find( x => x.id === data.preventPriorTaskEditSeq );
                    return taskType ? taskType.name : data.preventPriorTaskEditSeq;
                },
                "width": 230
            },
            {
                "alignment":    'center',
                "dataField":    'taskPlanType',
                "caption":      lang['TASK_PLAN_TYPE'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "calculateCellValue": function (data) {
                    let taskType = taskPlanTypeList.find( x => x.id === data.taskPlanType );
                    return taskType ? taskType.name : data.taskPlanType;
                },
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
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
                "dataField":    'assignTo',
                "caption":      lang['ASSIGNED_TO'],
                "cellTemplate": "assignToViewTemplate",
                "editCellTemplate": "assignToEditTemplate",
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

    getTaskPlanTypeList(lang: Map<string, string>) {
        let elementTypes = [
            { id: 'B', name: lang['BOTH'] },
            { id: 'D', name: lang['WAITING_DISPO'] },
            { id: 'N', name: lang['NO_RESTRICTION'] },
            { id: 'W', name: lang['WAITING_CLOSURE'] },
            { id: 'I', name: lang['INSPECTION_ONLY'] },
            { id: 'T', name: lang['TASK_ONLY'] },
        ];
        return elementTypes;
    }
}

