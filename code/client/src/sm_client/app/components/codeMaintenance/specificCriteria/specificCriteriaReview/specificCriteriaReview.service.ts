'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { IpCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaReqToolListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { SaveIpCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveIpCriteriaRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SpecificCriteriaReviewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getMemoText(params : MemoRequestDTO) {
        return this.angularDataService.getMemoText(params);
            .pipe(map(response => response.body));
    }

    getIpCriteriaReqToolList(params: IpCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getIpCriteriaReqToolList(params);
        .pipe(map(response => response.body));
    }

    saveIpCriteriaRecord(params: SaveIpCriteriaRequestDTO) {
        return this.angularDataService.saveIpCriteriaRecord(params);
        .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'specificCriteriaReviewGrid1',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['SPECIFIC_CRITERIA_CODE']
            },
            {
				"id":	'specificCriteriaReviewGrid2',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'specificCriteriaReviewGrid3',
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'specificCriteriaReviewGrid4',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'specificCriteriaReviewGrid5',
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang['PASS_OR_FAIL_REQUIRED']
            },
            {
				"id":	'specificCriteriaReviewGrid6',
                "alignment": 'center',
                "dataField": 'minScore',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'specificCriteriaReviewGrid7',
                "alignment": 'center',
                "dataField": 'maxScore',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'specificCriteriaReviewGrid8',
                "alignment": 'center',
                "dataField": 'weight',
                "caption":   lang['WEIGHT']
            },
            {
				"id":	'specificCriteriaReviewGrid9',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['REVISION']
            },
            {
				"id":	'specificCriteriaReviewGrid10',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
				"id":	'specificCriteriaReviewGrid11',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'specificCriteriaReviewGrid12',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}

