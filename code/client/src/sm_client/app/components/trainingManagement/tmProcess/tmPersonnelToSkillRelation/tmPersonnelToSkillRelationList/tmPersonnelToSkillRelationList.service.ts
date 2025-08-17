'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { TipGridColumn } from '../../../../tipBasicComponents/grid/grid.types';
import { QueryRequestDTO } from '../../../../../common/dataservice/dto/queryRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class TmPersonnelToSkillRelationListService {
    constructor (private angularDataService: AngularDataService) {}

    queryPersonnelToSkillRel(params: QueryRequestDTO) {  
        return this.angularDataService.queryPersonnelToSkillRel(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [{
            alignment: 'center',
            dataField: 'loginId',
            dataType:  'string',
            caption:   lang['LOGIN_ID']
        },
        {
            alignment: 'center',
            dataField: 'personnelId',
            dataType:  'string',
            caption:   lang['PERSONNEL_ID']
        },
        {
            alignment: 'center',
            dataField: 'firstname',
            dataType:  'string',
            caption:   lang['FIRST_NAME'],
        },
        {
            alignment: 'center',
            dataField: 'lastname',
            dataType:  'string',
            caption:   lang['LAST_NAME']
        },
        {
            alignment: 'center',
            dataField: 'deptNum',
            dataType:  'string',
            caption:   lang['DEPARTMENT_NUMBER']
        },
        {
            alignment: 'center',
            dataField: 'inspStampId',
            dataType:  'string',
            caption:   lang['INSPECTION_STAMP']
        },
        {
            alignment: 'center',
            dataField: 'supervisor',
            dataType:  'string',
            caption:   lang['SUPERVISOR']
        },
        {
            alignment: 'center',
            dataField: 'businessUnit',
            dataType:  'string',
            caption:   lang['BUSINESS_UNIT']
        },
        {
            alignment: 'center',
            dataField: 'rStatus',
            dataType:  'string',
            caption:   lang['ACTIVE']
        }
        ];
        return columns;
    }
}