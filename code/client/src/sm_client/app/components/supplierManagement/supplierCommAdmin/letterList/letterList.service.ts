// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import {AssetLimitationRequestDTO} from "../../../../common/dataservice/dto/assetLimitationRequestDTO.model";
import {map} from "rxjs/operators";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {SupplierCommunicationDetailRequestDTO} from "../../../../common/dataservice/dto/supplierCommunicationDetailRequestDTO.model";
import {BaseRequestDTO} from "../../../../common/dataservice/dto/baseRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class LetterListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'configName',
                "caption":   lang['LETTER_SETUP_TYPE'],
            },
            {
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang['REPORT_TITLE'],
            },
            {
                "alignment": 'center',
                "dataField": 'attention',
                "caption":   lang['ATTENTION_LINE']
            },
            {
                "alignment": 'center',
                "dataField": 'subjectLine',
                "caption":   lang['SUBJECT_LINE'],
            },
            {
                "alignment": 'center',
                "dataField": 'salutation',
                "caption":   lang['SALUTATION'],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT'],
            }
        ];
        return columns;
    }

    getLetterSetupDetails(params: SupplierCommunicationDetailRequestDTO, hideLoadPanel: any = false) {
        return this.angularDataService.getLetterSetupDetails(params, hideLoadPanel).pipe(
            map(response => response.body)
        );
    }

    getLetterSetupListData(params: BaseRequestDTO) {
        return this.angularDataService.getLetterSetupList(params).pipe(
            map(response => response.body)
        );
    }

}

