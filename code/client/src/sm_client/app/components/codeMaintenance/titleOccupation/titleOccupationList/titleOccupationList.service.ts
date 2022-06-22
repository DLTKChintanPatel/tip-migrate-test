// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TitleOccupationListService {
    constructor() {
    }

    getListGridColumns(lang: any) {
      let columns : Array<TipGridColumn> = [
        {
            alignment: 'center',
            dataField: 'personnelTitle',
            caption: lang.TITLE_OCCUPATION
        },
        {
            alignment: 'center',
            dataField: 'personnelTitleDesc',
            caption: lang.DESCRIPTION
        },
        {
            alignment: 'center',
            dataField: 'businessUnit',
            caption: lang.BUSINESS_UNIT
        },
        {
            alignment: 'center',
            dataField: 'revisedBy',
            caption:   lang.REVISED_BY
        },
        {
            alignment: 'center',
            dataType:  'date',
            caption:   lang.DATE_REVISED,
            dataField: 'dateRevised',
            format:    'MM/dd/yyyy HH:mm:ss'
        }
    ];

      return columns;
  }
}