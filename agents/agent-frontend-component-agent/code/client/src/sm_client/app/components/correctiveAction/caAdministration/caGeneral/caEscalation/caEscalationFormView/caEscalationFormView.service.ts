'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaTaskPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { SaveCaEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveCaEscalationDataRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CaEscalationDomain } from '../caEscalation.domain';

@Injectable({
    providedIn: 'root',
})
export class CaEscalationFormViewService {
    angularDataService: AngularDataService;
    domain: CaEscalationDomain;

    constructor(angularDataService: AngularDataService, caEscalationDomain: CaEscalationDomain) {
        this.angularDataService = angularDataService;
        this.domain = caEscalationDomain;
    }

    saveCaEscalationData(params: SaveCaEscalationDataRequestDTO) {
        return this.angularDataService.saveCaEscalationData(params)
            .pipe(map(response => response.body));
    }

    getCaTaskPlans(params: CaTaskPlanRequestDTO) {
        return this.angularDataService.getCaTaskPlans(params)
            .pipe(map(response => response.body));
    }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }

    getListGridColumns (lang: Map<string, string>, readOnly?: boolean) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'caEscalationFormViewGrid1',
                "alignment":    'center',
                "dataField":    'correctCode',
                "caption":      lang['CORRECTIVE_ACTION_CODE'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid2',
                "alignment":    'center',
                "dataField":    'correctLongDesc',
                "caption":      lang['CORRECTIVE_ACTION_CODE_DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid3',
                "alignment":    'center',
                "dataField":    'caLetter',
                "caption":      lang['CA_LETTER'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid4',
                "alignment":    'center',
                "dataField":    'taskSequence',
                "caption":      lang['TASK_SEQUENCE'],
                "sortOrder":    'asc',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid5',
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "caption":      lang['NEXT_ESC_DATE'],
                "allowEditing": !readOnly,
                "dataType":     'date',
            },
            {
				"id":	'caEscalationFormViewGrid6',
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "caption":      lang['LAST_ESC_LOGINID'],
                "allowEditing": !readOnly,
                "cellTemplate": "loginIdViewTemplate",
                "editCellTemplate": "loginIdEditTemplate",
            },
            {
				"id":	'caEscalationFormViewGrid7',
                "alignment":    'center',
                "dataField":    'correctOrPrevent',
                "caption":      lang['CORRECT_OR_PREVENT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid8',
                "alignment":    'center',
                "dataField":    'assignTo',
                "caption":      lang['ASSIGNED_TO'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid9',
                "alignment":    'center',
                "dataField":    'daysRequired',
                "caption":      lang['DAYS_REQUIRED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid10',
                "alignment": 'center',
                "dataField": 'dateActionDue',
                "caption":   lang['DATE_ACTION_DUE'],
                "dataType":  "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid11',
                "alignment": 'center',
                "dataField": 'dateExtended',
                "caption":   lang['DATE_EXTENDED'],
                "dataType":  "date",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid12',
                "alignment":    'center',
                "dataField":    'dateVerified',
                "allowEditing": false,
                "caption":      lang['DATE_COMPLETED'],
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid13',
                "alignment":    'center',
                "dataField":    'verifiedBy',
                "allowEditing": false,
                "caption":      lang['COMPLETED_BY'],
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid14',
                "alignment":    'center',
                "dataField":    'extendedBy',
                "caption":      lang['EXTENDED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid15',
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang['REVISION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid16',
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid17',
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caEscalationFormViewGrid18',
                "alignment":    'center',
                "dataField":    'isTaskPlanTextRevised',
                "caption":      lang['IS_TEXT_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }
}

