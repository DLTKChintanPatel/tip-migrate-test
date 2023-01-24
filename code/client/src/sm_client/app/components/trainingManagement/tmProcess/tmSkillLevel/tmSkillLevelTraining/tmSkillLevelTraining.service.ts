// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FindFormSkillLevelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormSkillLevelRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class TmSkillLevelTrainingService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSkillTrainingGridData(params: FindFormSkillLevelRequestDTO) {
        return this.angularDataService.getSkillTrainingGridData(params).pipe(map(response => response.body));
    }

    getApplicableColumnList(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'appProcedure',
                "dataType":  'string',
                "caption":   lang["APPLICABLE_PROCEDURES"]
            }
        ];
        return columns;
    }

    getPreqSkillGridColumnsList(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[]  = [
            {
                "alignment": 'center',
                "dataField": 'prereqSkill',
                "dataType":  'string',
                "caption":   lang["SKILL_LEVEL"],
                "cellTemplate": 'prereqSkillViewTemplate',
                "editCellTemplate": 'prereqSkillEditTemplate'
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevelDesc',
                "dataType":     'string',
                "caption":      lang["SKILL_LEVEL_DESC"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "dataType":     'string',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false
            },

        ];
        return columns;
    }

    getCourseTempGridColumnsList(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'courseId',
                "dataType":  'string',
                "caption":   lang["COURSE_ID"],
                "cellTemplate": 'courseIdViewTemplate',
                "editCellTemplate": 'courseIdEditTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'courseDesc',
                "dataType":  'string',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false
            },

        ];
        return columns;
    }
}

