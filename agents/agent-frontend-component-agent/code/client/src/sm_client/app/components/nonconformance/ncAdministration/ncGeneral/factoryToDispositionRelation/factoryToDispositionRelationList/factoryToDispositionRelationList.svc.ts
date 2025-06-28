// LINT_TAG A50BB7F2777EE5C05560BFE6E2E9C1668D16E4216CAE7F640810112F2411B11
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})

export class FactoryToDispositionRelationListService {
    angularDataService: AngularDataService;

    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang['FACTORY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'factoryDesc',
                "caption":   lang['DESCRIPTION']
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