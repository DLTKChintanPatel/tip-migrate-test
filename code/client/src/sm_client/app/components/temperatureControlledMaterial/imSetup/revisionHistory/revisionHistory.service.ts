// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import {Injectable} from '@angular/core';
import {TipGridColumn} from '../../../tipBasicComponents/grid/grid.types';
import {map} from "rxjs/operators";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {SupplierCommunicationDetailRequestDTO} from "../../../../common/dataservice/dto/supplierCommunicationDetailRequestDTO.model";
import {BaseRequestDTO} from "../../../../common/dataservice/dto/baseRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class RevisionHistoryService {
    constructor(private angularDataService: AngularDataService) {
    }

    getImSetupRevisionList(params: BaseRequestDTO) {
        return this.angularDataService.getImSetupRevisionList(params).pipe(
            map(response => response.body)
        );
    }

    getRevisionHistoryGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "caption":   lang['DATE_REVISED'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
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

