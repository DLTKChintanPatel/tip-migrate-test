'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class PartGroupListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
      let columns : Array<TipGridColumn> = [
        {
				"id":	'partGroupListGrid1',
            alignment: 'center',
            dataField: 'partGroup',
            caption:   lang['PART_GROUP']
        },
        {
				"id":	'partGroupListGrid2',
            alignment: 'center',
            dataField: 'partGroupDesc',
            caption:   lang['DESCRIPTION']
        },
        {
				"id":	'partGroupListGrid3',
            alignment: 'center',
            dataField: 'revisedBy',
            caption:   lang['REVISED_BY']
        },
        {
				"id":	'partGroupListGrid4',
            alignment: 'center',
            dataType:  'date',
            dataField: 'dateRevised',
            format:    'MM/dd/yyyy HH:mm:ss',
            caption:   lang['DATE_REVISED']
        },
        {
				"id":	'partGroupListGrid5',
            alignment: 'center',
            dataField: 'businessUnit',
            caption:   lang['BUSINESS_UNIT']
        }];
      return columns;
    }
}

