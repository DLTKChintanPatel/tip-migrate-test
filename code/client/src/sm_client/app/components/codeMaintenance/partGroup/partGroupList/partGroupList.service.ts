// LINT_TAG F8F2DBED00F9DDB31BF4BC9E7BEA252B5BDD8D6FA4003DD7C6A1FDAF2FAFE801
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class PartGroupListService {
    constructor () { }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption:   lang['PART_GROUP']
            },
            {
                alignment: 'center',
                dataField: 'partGroupDesc',
                caption:   lang['DESCRIPTION']
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang['REVISED_BY']
            },
            {
                alignment: 'center',
                dataType:  'date',
                dataField: 'dateRevised',
                format:    'MM/dd/yyyy HH:mm:ss',
                caption:   lang['DATE_REVISED']
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   lang['BUSINESS_UNIT']
            },
        ];
        return columns;
    }
}
