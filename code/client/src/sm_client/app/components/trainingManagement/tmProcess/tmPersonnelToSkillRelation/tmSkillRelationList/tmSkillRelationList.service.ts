import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { PersonnelToSkillRelationSaveUpdateDelRequestDTO } from "src/sm_client/app/common/dataservice/dto/personnelToSkillRelationSaveUpdateDelRequestDTO.model";
import { SkillRelationListByPersonnelCommonRequestDTO } from "src/sm_client/app/common/dataservice/dto/skillRelationListByPersonnelCommonRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class TmSkillRelationListService {
    constructor(private angularDataService: AngularDataService) {}

    getSkillLevelListByPersonnel(params: SkillRelationListByPersonnelCommonRequestDTO) {
        return this.angularDataService.getSkillLevelListByPersonnel(params).pipe(
            map(res => res.body)
        );
    }

    saveUpdateDeletePersonnelToSkillRel(params: PersonnelToSkillRelationSaveUpdateDelRequestDTO) {
        return this.angularDataService.saveUpdateDeletePersonnelToSkillRel(params).pipe(
            map(res => res.body)
        );
    }

    getSkillToEmpTestList(params: SkillRelationListByPersonnelCommonRequestDTO) {
        return this.angularDataService.getSkillToEmpTestList(params).pipe(
            map(res => res.body)
        );
    }

    getTmEmptToSkillHistoryList(params: SkillRelationListByPersonnelCommonRequestDTO) {
        return this.angularDataService.getTmEmptToSkillHistoryList(params).pipe(
            map(res => res.body)
        );
    }
    
    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(res => res.body)
        );
    }

    getListGridColumns(lang, viewOnly: boolean): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":          'center',
                "dataField":          'skillReq',
                "caption":            lang.SKILL_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.skillReq == "T" || data.skillReq == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : "F") ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel',
                "dataType":     'string',
                "caption":      lang.SKILL_LEVEL,
                "allowEditing": !viewOnly,
                "cellTemplate": 'skillLevelViewTemplate',
                "editCellTemplate": 'skillLevelEditTemplate'
            },
            {
                "alignment":    'center',
                "dataField":    'skillDesc',
                "dataType":     'string',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateSkillObtained',
                "caption":      lang.DATE_SKILL_OBTAINED,
                "dataType":     'date',
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'dateSkillExpires',
                "caption":      lang.DATE_SKILL_EXPIRES,
                "dataType":     'date',
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'dateExtended',
                "caption":      lang.DATE_EXTENDED,
                "dataType":     'date',
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'reasonModified',
                "dataType":     'string',
                "caption":      lang.REASON_FOR_REVISION,
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'testScore',
                "dataType":     'string',
                "caption":      lang.TEST_SCORE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateTested',
                "dataType":     'date',
                "caption":      lang.DATE_TESTED,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'testResult',
                "dataType":     'string',
                "caption":      lang.TEST_RESULT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'courseOfStudy',
                "dataType":     'string',
                "caption":      lang.COURSE_OF_STUDY,
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'schoolName',
                "dataType":     'string',
                "caption":      lang.INSTITUTION_NAME,
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'dateAttended',
                "dataType":     'date',
                "caption":      lang.DATE_ATTENDED,
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'documentAchieved',
                "dataType":     'string',
                "caption":      lang.DOCUMENT_ACHIEVED,
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'designationAchieved',
                "dataType":     'string',
                "caption":      lang.DESIGNATION_ACHIEVED,
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang.DATE_MODIFIED,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang.WHO_MODIFIED,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "dataType":     'number',
                "caption":      lang.REVISION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "dataType":     'string',
                "caption":      lang.ORIGNIAL_BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "dataType":     'string',
                "caption":      lang.DATE_NEXT_ESCALATION_DUE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "dataType":     'string',
                "caption":      lang.LAST_ESCALATION_ID,
                "allowEditing": false,
            }
        ];
        return columns;
    }

    getTestResultListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'classId',
                "dataType":  'string',
                "caption":   lang.CLASS_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'courseId',
                "dataType":  'string',
                "caption":   lang.COURSE_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'courseDesc',
                "dataType":  'string',
                "caption":   lang.COURSE_DESCRIPTION,

            },
            {
                "alignment": 'center',
                "dataField": 'instructorId',
                "caption":   lang.INSTRUCTOR_ID,

            },
            {
                "alignment": 'center',
                "dataField": 'testConsumed',
                "caption":   lang.TEST_CONSUMED,

            },
            {
                "alignment": 'center',
                "dataField": 'dateClassTaken',
                "dataType":  'date',
                "caption":   lang.DATE_CLASS_TAKEN,

            },
            {
                "alignment": 'center',
                "dataField": 'refresherCourseOnly',
                "caption":   lang.REFRESHER_COURSE_ONLY,
            },
            {
                "alignment": 'center',
                "dataField": 'testScore',
                "caption":   lang.TEST_COURSE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateTested',
                "dataType":  'date',
                "caption":   lang.DATE_TESTED,
            },
            {
                "alignment": 'center',
                "dataField": 'testResults',
                "caption":   lang.TEST_RESULTS,

            },
            {
                "alignment": 'center',
                "dataField": 'dateTestResultEntered',
                "dataType":  'date',
                "caption":   lang.DATE_TEST_RESULT_ENTERED,

            },
            {
                "alignment": 'center',
                "dataField": 'whoEnteredTestResult',
                "caption":   lang.ENTERED_BY,

            },

        ];
        return columns;
    }
}