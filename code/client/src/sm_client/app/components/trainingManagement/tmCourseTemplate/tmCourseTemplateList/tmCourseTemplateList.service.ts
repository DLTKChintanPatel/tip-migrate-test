import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class TmCourseTemplateListSerivce {
    constructor(private angularDataService: AngularDataService){
    }

    queryTmCourseTemplate(params: QueryRequestDTO) {
        return this.angularDataService.queryTmCourseTemplate(params).pipe(
          map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: Array<TipGridColumn> = [{
                alignment: 'center',
                dataField: 'courseId',
                caption: lang["COURSE_ID"]
            },
            {
				"id":	'tmCourseTemplateListGrid1',
                alignment: 'center',
                dataField: 'courseDesc',
                caption: lang["DESCRIPTION"]
            },
            {
				"id":	'tmCourseTemplateListGrid2',
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang["SKILL_LEVEL"]
            },
            {
				"id":	'tmCourseTemplateListGrid3',
                alignment: 'center',
                dataField: 'courseDuration',
                caption: lang["COURSE_DURATION"]
            },
            {
				"id":	'tmCourseTemplateListGrid4',
                alignment: 'center',
                dataField: 'courseDurationType',
                caption: lang["DURATION_TYPE"]
            },
            {
				"id":	'tmCourseTemplateListGrid5',
                alignment: 'center',
                dataField: 'trainingMethod',
                caption: lang["TRAINING_METHOD"]
            },
            {
				"id":	'tmCourseTemplateListGrid6',
                alignment: 'center',
                dataField: 'roomSetup',
                caption: lang["ROOM_SETUP"]
            },
            {
				"id":	'tmCourseTemplateListGrid7',
                alignment: 'center',
                dataField: 'trainingLocation',
                caption: lang["TRAINING_LOCATION"]
            },
            {
				"id":	'tmCourseTemplateListGrid8',
                alignment: 'center',
                dataField: 'instructorId',
                caption: lang["INSTRUCTOR_ID"]
            },
            {
				"id":	'tmCourseTemplateListGrid9',
                alignment: 'center',
                dataField: 'startTime',
                caption: lang["START_TIME"]
            },
            {
				"id":	'tmCourseTemplateListGrid10',
                alignment: 'center',
                dataField: 'endTime',
                caption: lang["END_TIME"]
            },
            {
				"id":	'tmCourseTemplateListGrid11',
                alignment: 'center',
                dataField: 'minAttendees',
                caption: lang["MIN_ATTENDEES"]
            },
            {
				"id":	'tmCourseTemplateListGrid12',
                alignment: 'center',
                dataField: 'maxAttendees',
                caption: lang["MAX_ATTENDEES"]
            },
            {
				"id":	'tmCourseTemplateListGrid13',
                alignment: 'center',
                dataField: 'courseBudget',
                caption: lang["COURSE_BUDGET"]
            },
            {
				"id":	'tmCourseTemplateListGrid14',
                alignment: 'center',
                dataField: 'budgetApproved',
                caption: lang["BUDGET_APPROVED"]
            },
            {
				"id":	'tmCourseTemplateListGrid15',
                alignment: 'center',
                dataField: 'actualCost',
                caption: lang["ACTUAL_COST"]
            },
            {
				"id":	'tmCourseTemplateListGrid16',
                alignment: 'center',
                dataField: 'surveyReq',
                caption: lang["SURVEY"]
            },
            {
				"id":	'tmCourseTemplateListGrid17',
                alignment: 'center',
                dataField: 'followupSurveyReq',
                caption: lang["FOLLOW_UP_SURVEY_REQ"]
            },
            {
				"id":	'tmCourseTemplateListGrid18',
                alignment: 'center',
                dataField: 'surveyFreq',
                caption: lang["FOLLOWUP_FREQUENCY"]
            },
            {
				"id":	'tmCourseTemplateListGrid19',
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang["MODIFIED_BY"]
            },
            {
				"id":	'tmCourseTemplateListGrid20',
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang["DATE_MODIFIED,"],
                dataType: 'date',
                format: 'MM/dd/yyyy'
            },
            {
				"id":	'tmCourseTemplateListGrid21',
                alignment: 'center',
                dataField: 'testingReq',
                caption: lang["TESTING_REQUIRED"]
            },
            {
				"id":	'tmCourseTemplateListGrid22',
                alignment: 'center',
                dataField: 'certificateReq',
                caption: lang["CERTIFICATE_REQUIRED"]
            },
            {
				"id":	'tmCourseTemplateListGrid23',
                alignment: 'center',
                dataField: 'gradeReq',
                caption: lang["GRADE_REQUIRED"]
            },
            {
				"id":	'tmCourseTemplateListGrid24',
                alignment: 'center',
                dataField: 'gradeParams',
                caption: lang["GRADE_PARAMETERS"]
            },
            {
				"id":	'tmCourseTemplateListGrid25',
                alignment: 'center',
                dataField: 'refresherCourseOnly',
                caption: lang["REFRESHER_COURSE_ONLY"]
            }
        ];
        return columns;
    }
}