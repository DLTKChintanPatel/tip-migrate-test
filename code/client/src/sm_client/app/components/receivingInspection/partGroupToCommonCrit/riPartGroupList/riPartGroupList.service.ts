'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class RiPartGroupListService
{
    constructor () {
    }

    getPartGroupListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn>  = [
            {
				"id":	'riPartGroupListGrid1',
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang["PART_GROUP"]
            },
            {
				"id":	'riPartGroupListGrid2',
                alignment: 'center',
                dataField: 'partGroupDesc',
                caption: lang["DESCRIPTION"]
            },
            {
				"id":	'riPartGroupListGrid3',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"]
            }
        ]
        return columns;
    }
}

