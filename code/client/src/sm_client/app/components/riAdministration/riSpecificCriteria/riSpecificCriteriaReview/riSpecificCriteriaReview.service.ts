'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { SaveDeleteRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiSpecCritRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RiSpecificCriteriaReviewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getMemoText(params : MemoRequestDTO) {
        return this.angularDataService.getMemoText(params);
            .pipe(map(response => response.body));
    }

    getRiCriteriaReqToolList(params: RiCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getRiCriteriaReqToolList(params);
        .pipe(map(response => response.body));
    }

    saveRiCriteriaRecord(params: SaveDeleteRiSpecCritRequestDTO) {
        return this.angularDataService.saveRiCriteriaRecord(params);
        .pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params);
        .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'riSpecificCriteriaReviewGrid1',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['SPECIFIC_CRITERIA_CODE']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid2',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid3',
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid4',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid5',
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang['PASS_OR_FAIL_REQUIRED']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid6',
                "alignment": 'center',
                "dataField": 'minScore',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid7',
                "alignment": 'center',
                "dataField": 'maxScore',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid8',
                "alignment": 'center',
                "dataField": 'weight',
                "caption":   lang['WEIGHT']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid9',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['REVISION']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid10',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid11',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'riSpecificCriteriaReviewGrid12',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}

