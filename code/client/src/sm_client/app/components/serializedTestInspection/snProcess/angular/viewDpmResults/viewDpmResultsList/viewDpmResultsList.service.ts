// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ViewDpmResultsListService {
    constructor() {
    }

    getListGridColumns(lang) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
            alignment: 'center',
            dataField: 'partNumber',
            caption: lang.PART_NUMBER
        },
        {
            alignment: 'center',
            dataField: 'operationCode',
            caption: lang.OPERATION_CODE
        },
      
        {
            alignment: 'center',
            dataField: 'partGroup',
            caption: lang.PART_GROUP,
        },
        {            
            alignment: 'center',
            dataField: 'calcDate',
            caption: lang.DATE_CALCULATED,
        },
        {            
            alignment: 'center',
            dataField: 'opportunityQty',
            caption: lang.OPPORTUNITY_QUANTITY
        },
        {            
            alignment: 'center',
            dataField: 'defectQty',
            caption: lang.DEFECT_QUANTITY
        },
        {            
            alignment: 'center',
            dataField: 'dpm1',
            caption: lang.ONE_POINT_DPM
        },
        {            
            alignment: 'center',
            dataField: 'dpm3',
            caption: lang.THREE_POINT_DPM
        },
        {            
            alignment: 'center',
            dataField: 'appliesTo',
            caption: lang.APPLIES_TO,
            "calculateCellValue": function ( data ) {
                let cellvalue = ( data.appliesTo == 'B') ? lang.ALL : data.appliesTo == 'I' ? lang.IP_MODULE : lang.SN_MODULE;
                return cellvalue;
            },
        },
        {            
            alignment: 'center',
            dataField: 'businessUnit',
            caption: lang.BUSINESS_UNIT
        },
        // {            
        //     alignment: 'center',
        //     dataField: 'proprietary',
        //     caption: lang.PROPRIETARY
        // },
        // {            
        //     alignment: 'center',
        //     dataField: 'countryCode',
        //     caption: lang.COUNTRY_CODE
        // }
        ]
        return columns;
    }
}

