import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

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
                alignment: 'center',
                dataField: 'courseDesc',
                caption: lang["DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang["SKILL_LEVEL"]
            },
            {
                alignment: 'center',
                dataField: 'courseDuration',
                caption: lang["COURSE_DURATION"]
            },
            {
                alignment: 'center',
                dataField: 'courseDurationType',
                caption: lang["DURATION_TYPE"]
            },
            {
                alignment: 'center',
                dataField: 'trainingMethod',
                caption: lang["TRAINING_METHOD"]
            },
            {
                alignment: 'center',
                dataField: 'roomSetup',
                caption: lang["ROOM_SETUP"]
            },
            {
                alignment: 'center',
                dataField: 'trainingLocation',
                caption: lang["TRAINING_LOCATION"]
            },
            {
                alignment: 'center',
                dataField: 'instructorId',
                caption: lang["INSTRUCTOR_ID"]
            },
            {
                alignment: 'center',
                dataField: 'startTime',
                caption: lang["START_TIME"]
            },
            {
                alignment: 'center',
                dataField: 'endTime',
                caption: lang["END_TIME"]
            },
            {
                alignment: 'center',
                dataField: 'minAttendees',
                caption: lang["MIN_ATTENDEES"]
            },
            {
                alignment: 'center',
                dataField: 'maxAttendees',
                caption: lang["MAX_ATTENDEES"]
            },
            {
                alignment: 'center',
                dataField: 'courseBudget',
                caption: lang["COURSE_BUDGET"]
            },
            {
                alignment: 'center',
                dataField: 'budgetApproved',
                caption: lang["BUDGET_APPROVED"]
            },
            {
                alignment: 'center',
                dataField: 'actualCost',
                caption: lang["ACTUAL_COST"]
            },
            {
                alignment: 'center',
                dataField: 'surveyReq',
                caption: lang["SURVEY"]
            },
            {
                alignment: 'center',
                dataField: 'followupSurveyReq',
                caption: lang["FOLLOW_UP_SURVEY_REQ"]
            },
            {
                alignment: 'center',
                dataField: 'surveyFreq',
                caption: lang["FOLLOWUP_FREQUENCY"]
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang["MODIFIED_BY"]
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang["DATE_MODIFIED,"],
                dataType: 'date',
                format: 'MM/dd/yyyy'
            },
            {
                alignment: 'center',
                dataField: 'testingReq',
                caption: lang["TESTING_REQUIRED"]
            },
            {
                alignment: 'center',
                dataField: 'certificateReq',
                caption: lang["CERTIFICATE_REQUIRED"]
            },
            {
                alignment: 'center',
                dataField: 'gradeReq',
                caption: lang["GRADE_REQUIRED"]
            },
            {
                alignment: 'center',
                dataField: 'gradeParams',
                caption: lang["GRADE_PARAMETERS"]
            },
            {
                alignment: 'center',
                dataField: 'refresherCourseOnly',
                caption: lang["REFRESHER_COURSE_ONLY"]
            }
        ];
        return columns;
    }
}