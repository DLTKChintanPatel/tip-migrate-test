// LINT_TAG 14FD16625A212C7E27BB6F738664FED5A93217E15F2C37D7B3343C9E847E9C63
'use strict';
import {Injectable} from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GSkillLevelOverrideListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gSkillLevelOverrideListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class TipSkillLevelOverrideService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getGSkillLevelOverrideList(params: GSkillLevelOverrideListRequestDTO) {
        return this.angularDataService.getGSkillLevelOverrideList(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params : MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
          map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'tipSkillLevelOverrideGrid1',
                "alignment": 'center',
                "dataField": 'whoApproved',
                "dataType": 'string',
                "caption": lang['OVERRIDE_BY']
            },
            {
				"id":	'tipSkillLevelOverrideGrid2',
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType": 'datetime',
                "caption": lang['OVERRIDE_DATE']
            },
            {
				"id":	'tipSkillLevelOverrideGrid3',
                "alignment": 'center',
                "dataField": 'overrideText',
                "dataType": 'string',
                "caption": lang['OVERRIDE_COMMENTS']
            },
        ];
        return columns;
    }

}
