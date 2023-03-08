'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { PersonnelIdFindFormRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelIdFindFormRequestDTO.model';
import { PersonnelIdFindFormResponseListDTO } from 'src/sm_client/app/common/dataservice/dto/personnelIdFindFormResponseListDTO.model';

@Injectable({
    providedIn: 'root',
})
export class TmSchedulingService {

    constructor (public angularDataService: AngularDataService) {}

    findPersonnelIdList(params: PersonnelIdFindFormRequestDTO): Observable<PersonnelIdFindFormResponseListDTO> {
        return this.angularDataService.findPersonnelIdList(params);
    }

    getLocationCodeBinLocationGridColumns(lang: Map<string, string>, readOnlyScaFields: boolean, self: any): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'personnelId',
                "dataType":     'string',
                "caption":      lang['PERSONNEL_ID'],
                "allowEditing": self.domain.tmPwadmin.personnelAccess != 1,
                "cellTemplate":     "personnelIdViewTemplate",
                "editCellTemplate": "personnelIdEditTemplate"
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'lastname',
                "dataType":     'string',
                "caption":      lang['LAST_NAME']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'firstname',
                "dataType":     'string',
                "caption":      lang['FIRST_NAME']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateAdded',
                "dataType":     'date',
                "caption":      lang['DATE_ADDED']
            },
            {
                "allowEditing": !readOnlyScaFields,
                "alignment":    'center',
                "dataField":    'scheduled',
                "dataType":     'string',
                "caption":      lang['SCHEDULED'],
                "lookup":       {
                    "dataSource": [
                        { "key": 'T', "value": 'T' },
                        { "key": 'F', "value": 'F' },
                        { "key": '', "value": '' } ],
                    "valueExpr":   'key',
                    "displayExpr": 'value'
                }
            },
            {
                "allowEditing": !readOnlyScaFields,
                "alignment":    'center',
                "dataField":    'confirmed',
                "dataType":     'string',
                "caption":      lang['CONFIRM'],
                "lookup":       {
                    "dataSource": [
                        { "key": 'T', "value": 'T' },
                        { "key": 'F', "value": 'F' },
                        { "key": '', "value": '' } ],
                    "valueExpr":   'key',
                    "displayExpr": 'value'
                }
            },
            {
                "allowEditing": !readOnlyScaFields,
                "alignment":    'center',
                "dataField":    'attendance',
                "dataType":     'string',
                "caption":      lang['ATTENDANCE'],
                "lookup":       {
                    "dataSource": [
                        { "key": 'A', "value": 'A' },
                        { "key": 'P', "value": 'P' },
                        { "key": '', "value": '' } ],
                    "valueExpr":   'key',
                    "displayExpr": 'value'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'reasonForAbsence',
                "dataType":     'string',
                "caption":      lang['REASON_FOR_ABSENCE'],
                "allowEditing": self.domain.tmPwadmin && self.domain.tmPwadmin.editReasonForAbsence == 'T' && self.userData.menuAccessMap.TMtsScheduling671 && self.userData.menuAccessMap.TMtsScheduling671.accessType === 'E'
            },
            {
                "alignment": 'center',
                "dataField": 'dateClassTaken',
                "dataType":  'date',
                "caption":   lang['DATE_CLASS_TAKEN']
            },
            {
                "alignment": 'center',
                "dataField": 'testScore',
                "dataType":  'string',
                "caption":   lang['TEST_SCORE']
            },
            {
                "alignment": 'center',
                "dataField": 'dateTested',
                "dataType":  'date',
                "caption":   lang['DATE_TESTED']
            },
            {
                "alignment": 'center',
                "dataField": 'testResults',
                "dataType":  'string',
                "caption":   lang['TEST_RESULTS'],
                "lookup":       {
                    "dataSource": [
                        { "key": 'P', "value": 'P' },
                        { "key": 'F', "value": 'F' },
                        { "key": 'N', "value": 'N' },
                        { "key": '', "value": '' } ],
                    "valueExpr":   'key',
                    "displayExpr": 'value'
                }
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'supervisor',
                "dataType":     'string',
                "caption":      lang['SUPERVISOR']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateSkillObtained',
                "dataType":     'date',
                "caption":      lang['DATE_SKILL_OBTAINED']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateSkillExpires',
                "dataType":     'date',
                "caption":      lang['DATE_SKILL_EXPIRES']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateExtended',
                "dataType":     'date',
                "caption":      lang['DATE_EXTENDED']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang['BUSINESS_UNIT'],
            }
        ];
        return columns;
    }
}