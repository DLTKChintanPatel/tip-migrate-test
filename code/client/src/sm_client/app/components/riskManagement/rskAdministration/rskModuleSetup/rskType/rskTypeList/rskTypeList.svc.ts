'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { RskTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeRequestDTO.model';
import { RskTypeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class RskTypeListService {
    constructor(public angularDataService: AngularDataService) {}

    getRskTypeCurrentList(params: RskTypeRequestDTO): Observable<RskTypeResponseDTO> {
        return this.angularDataService.getRskTypeCurrentList(params).pipe(map(response => response.body));
    }

    getRskTypeListCurrentGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [ 
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang['RSK_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang['REVISION'],
                "cellTemplate": 'downloadModuleTypeSettingsTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'wcaAssignmnt',
                "caption":   lang['WCA_ASSIGNMENT']
            },
            {
                "alignment": 'center',
                "dataField": 'flwAssignmnt',
                "caption":   lang['FOLLOW_UP_ASSIGNMENT']
            },
            {
                "alignment": 'center',
                "dataField": 'waitClsAssignmnt',
                "caption":   lang['WAITING_CLOSURE_ASSIGNMENT']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'requireCommentOnDateExtended',
                "caption":   lang["REQUIRE_COMMENT_ON_DATE_EXTENDED"]
            },
        ];
        return columns;
    }

    getAdditionalGridColumnsForHistory(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'rskTypeExt.discrepancyDesc',
                "caption":   lang['DISCREPANCY_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'rskTypeExt.followUpDesc',
                "caption":   lang['FOLLOW_UP_COMMENTS_HYPHENATED']
            }
        ];
        return columns;
    }
}