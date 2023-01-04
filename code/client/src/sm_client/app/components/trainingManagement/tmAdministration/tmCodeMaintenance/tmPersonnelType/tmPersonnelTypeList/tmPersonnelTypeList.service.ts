// LINT_TAG B6D076ECCE8E795E705A8EC01ED133EACCDED76588566B9E271C1C4684158CFA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class TmPersonnelTypeListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang) {
        let columns : TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'personnelType',
                "caption":   lang.PERSONNEL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'personnelTypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;
        
       
    }
}

