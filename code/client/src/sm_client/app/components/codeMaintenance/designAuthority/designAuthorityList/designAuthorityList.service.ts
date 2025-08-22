// LINT_TAG F4590C9961DCC0F4786B6C426DBCDB52167FD6B77002F8CE73D15969836DA66A
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class DesignAuthorityListService {
    angularDataService: AngularDataService;
    
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'designAuthorityListGrid1',
                "alignment": 'center',
                "dataField": 'designAuthority',
                "caption":   lang["DESIGN_AUTHORITY"]
            },
            {
				"id":	'designAuthorityListGrid2',
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'designAuthorityListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
				"id":	'designAuthorityListGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'designAuthorityListGrid5',
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }
}