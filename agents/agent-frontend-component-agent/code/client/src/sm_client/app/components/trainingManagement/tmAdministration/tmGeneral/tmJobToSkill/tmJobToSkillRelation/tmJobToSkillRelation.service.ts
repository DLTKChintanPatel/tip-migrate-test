// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetJobCodeToSkillRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getJobCodeToSkillRelRequestDTO.model';
import { SaveJobCodeToSkillRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveJobCodeToSkillRelRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';


@Injectable({
    providedIn: 'root',
})
  
export class TmJobToSkillRelationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateSaveTmJobCodeToSkillRelation(params: SaveJobCodeToSkillRelRequestDTO) {
            return this.angularDataService.updateSaveTmJobCodeToSkillRelation(params).pipe(
            map(response => response.body)
        );
    }
      getTmJobCodeToSkillRelationList(params: GetJobCodeToSkillRelRequestDTO) {
            return this.angularDataService.getTmJobCodeToSkillRelationList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'tmJobToSkillRelationGrid1',
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang["SKILL_LEVEL"],
                cssClass: 'uppercase',
                "cellTemplate": "skillLevelViewTemplate",
                "editCellTemplate": "skillLevelEditTemplate",
            },
            {
				"id":	'tmJobToSkillRelationGrid2',
                alignment: 'center',
                allowEditing: false,
                dataField: 'skillDesc',
                caption: lang["DESCRIPTION"]
            },
            {
				"id":	'tmJobToSkillRelationGrid3',
                alignment: 'center',
                allowEditing: false,
                dataField: 'origBusinessUnit',
                caption: lang["ORIGINATING_BUSINESS_UNIT"]
            },
            {
				"id":	'tmJobToSkillRelationGrid4',
                alignment: 'center',
                allowEditing: false,
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"]
            },
        ]
        return columns;
    }
}

