// LINT_TAG F4F8A59E2F8DB7333A93E0B3C6EDD56B5574F60AA4B79CC2E08D65610B40095F
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmPersonnelMasterSaveUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelMasterSaveUpdateDTO.model';
import { TmPersonnelMasterAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelMasterAuditRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { CodeMaintenanceDepartmentListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeMaintenanceDepartmentListRequestDTO.model';
import { TmParametersRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmParametersRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class TmPersonnelMasterService {
    angularDataService: AngularDataService;

    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getTmPmRecHistoryListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "caption":   lang['PERSONNEL_ID'],

            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   lang['FIRST_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'firstInitial',
                "caption":   lang['FIRST_INITIAL']
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang['LAST_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   lang['PHONE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   lang['PHONE_EXTENSION']
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   lang['EMAIL']
            },
            {
                "alignment": 'center',
                "dataField": 'inspStampId',
                "caption":   lang['INSPECTION_STAMP']
            },
            {
                "alignment": 'center',
                "dataField": 'dateHired',
                "caption":   lang['DATE_HIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'dateAssigned',
                "caption":   lang['DATE_ASSIGNED']
            },
            {
                "alignment": 'center',
                "dataField": 'assessedBy',
                "caption":   lang['ASSESSED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateAssessed',
                "caption":   lang['DATE_ASSESSED']
            },
            {
                "alignment": 'center',
                "dataField": 'nextAssessmentDate',
                "caption":   lang['DATE_NEXT_ASSESSMENT']
            },
            {
                "alignment": 'center',
                "dataField": 'personnelClass',
                "caption":   lang['PERSONNEL_CLASS']
            },
            {
                "alignment": 'center',
                "dataField": 'personnelType',
                "caption":   lang['PERSONNEL_TYPE']
            },
            {
                "alignment":          'center',
                "dataField":          'devPlanCreated',
                "caption":            lang['DE_PLAN_CREATED'],
                "dataType":           "boolean",
                "calculateCellValue": (data) => {
                    let cellvalue = ( data.devPlanCreated == 'T' || data.devPlanCreated == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'validDl',
                "caption":            lang['VALID_DRIVERS_LICENSE'],
                "dataType":           "boolean",
                "calculateCellValue": (data) => {
                    let cellvalue = ( data.validDl == 'T' || data.validDl == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'pisn',
                "caption":   lang['PERSONNEL_NUMBER']
            },
        ];
        return columns;
    }

    getTmPmBumHistoryListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   lang['DEPARTMENT_NUMBER'],
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "caption":   lang['SUPERVISOR']
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang['LOCATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "caption":   lang['WORK_SHIFT']
            },
            {
                "alignment":          'center',
                "dataField":          'allowBuAccess',
                "caption":            lang['ALLOW_BUSINESS_UNIT_ACCESS'],
                "dataType":           "boolean",
                "calculateCellValue": (data) => {
                    let cellvalue = ( data.allowBuAccess == 'T' || data.allowBuAccess == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'pisn',
                "caption":   lang['PERSONNEL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'instructor',
                "caption":   lang['INSTRUCTOR']
            },
            {
                "alignment": 'center',
                "dataField": 'instructorType',
                "caption":   lang['INSTRUCTOR_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
        ];
        return columns;
    }

    saveOrUpdatePersonnelMaster(request: TmPersonnelMasterSaveUpdateDTO) {
        return this.angularDataService.saveOrUpdatePersonnelMaster(request).pipe(map(response => response.body));
    }

    getTmPmHistoryList(request: TmPersonnelMasterAuditRequestDTO) {
        return this.angularDataService.getTmPmHistoryList(request).pipe(map(response => response.body));
    }

    getTmPwadmin(request: BaseRequestDTO) {
        return this.angularDataService.getTmPwadmin(request).pipe(map(response => response.body));
    }

    getDepartmentListForCodeMaintenance(request: CodeMaintenanceDepartmentListRequestDTO) {
        return this.angularDataService.getDepartmentListForCodeMaintenance(request).pipe(map(response => response.body));
    }

    getTmParameters(request: TmParametersRequestDTO) {
        return this.angularDataService.getTmParameters(request).pipe(map(response => response.body));
    }
}
