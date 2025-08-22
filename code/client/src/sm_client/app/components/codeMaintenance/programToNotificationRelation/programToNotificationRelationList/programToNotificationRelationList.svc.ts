// LINT_TAG C66DACFACE1901536434644396F9042EC29F44FE79BB8F49FE619122385DC8D8
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class ProgramToNotificationRelationListService {
    constructor(private angularDataService: AngularDataService) { }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang['PROGRAM_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'useProgramMrbAppr',
                "caption":   lang['USE_PROGRAM_TO_NCR_RELATION_FOR_APPROVING_THIS_PROGRAM'],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}