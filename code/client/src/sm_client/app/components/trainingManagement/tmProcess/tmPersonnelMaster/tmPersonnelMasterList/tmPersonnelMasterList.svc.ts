// LINT_TAG ACFEBCBE121D761866EBB4B2D92A37D645B231172FCC723FA60E4080B3600570
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
@Injectable({
    providedIn: 'root',
})
export class TmPersonnelMasterListService {
    angularDataService: AngularDataService;

    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'pisn',
                "dataType":  'number',
                "caption":   lang['PERSONNEL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "dataType":  'string',
                "caption":   lang['PERSONNEL_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "dataType":  'string',
                "caption":   lang['FIRST_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'firstInitial',
                "dataType":  'string',
                "caption":   lang['MIDDLE_INITIAL']
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "dataType":  'string',
                "caption":   lang['LAST_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang['LOGIN_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "dataType":  'string',
                "caption":   lang['PHONE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "dataType":  'string',
                "caption":   lang['PHONE_EXTENSION']
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "dataType":  'string',
                "caption":   lang['EMAIL']
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "dataType":  'string',
                "caption":   lang['DEPARTMENT_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'inspStampId',
                "dataType":  'string',
                "caption":   lang['INSPECTION_STAMP']
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "dataType":  'string',
                "caption":   lang['SUPERVISOR']
            },
            {
                "alignment": 'center',
                "dataField": 'supervisorName',
                "dataType":  'string',
                "caption":   lang['SUPERVISOR_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'dateHired',
                "dataType":  'date',
                "caption":   lang['DATE_HIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'dateAssigned',
                "dataType":  'date',
                "caption":   lang['DATE_ASSIGNED']
            },
            {
                "alignment": 'center',
                "dataField": 'nextAssessmentDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_ASSESSMENT']
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "dataType":  'string',
                "caption":   lang['LOCATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'personnelClass',
                "dataType":  'string',
                "caption":   lang['PERSONNEL_CLASS']
            },
            {
                "alignment": 'center',
                "dataField": 'personnelType',
                "dataType":  'string',
                "caption":   lang['PERSONNEL_TYPE']
            },
            {
                "alignment":          'center',
                "dataField":          'devPlanCreated',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.devPlanCreated == 'T' || data.devPlanCreated == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang['DEVELOPMENT_PLAN_CREATED']
            },
            {
                "alignment":          'center',
                "dataField":          'validDl',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.validDl == 'T' || data.validDl == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang['VALID_DRIVER_LICENSE']
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang['WORK_CENTER']
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "dataType":  'string',
                "caption":   lang['WORK_SHIFT']
            },
            {
                "alignment":          'center',
                "dataField":          'instructor',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.instructor == 'T' || data.instructor == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang['INSTRUCTOR']
            },
            {
                "alignment": 'center',
                "dataField": 'instructorType',
                "dataType":  'string',
                "caption":   lang['INSTRUCTOR_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang['Supplier']
            },
        ];
        return columns;
    }

    getMemoText (request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(response => response.body));
    }

    listPersonnelMaster(params: QueryRequestDTO) {
        return this.angularDataService.queryPersonnelMaster(params).pipe(map(response => response.body));
    }
}
