// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import {Injectable} from '@angular/core';
import {TipGridColumn} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {SupplierCommunicationDetailRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierCommunicationDetailRequestDTO.model";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class LetterListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'letterListGrid1',
                "alignment": 'center',
                "dataField": 'configName',
                "caption": lang['LETTER_SETUP_TYPE'],
            },
            {
				"id":	'letterListGrid2',
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption": lang['REPORT_TITLE'],
            },
            {
				"id":	'letterListGrid3',
                "alignment": 'center',
                "dataField": 'attention',
                "caption": lang['ATTENTION_LINE']
            },
            {
				"id":	'letterListGrid4',
                "alignment": 'center',
                "dataField": 'subjectLine',
                "caption": lang['SUBJECT_LINE'],
            },
            {
				"id":	'letterListGrid5',
                "alignment": 'center',
                "dataField": 'salutation',
                "caption": lang['SALUTATION'],
            },
            {
				"id":	'letterListGrid6',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang['BUSINESS_UNIT'],
            }
        ];
        return columns;
    }

    getLetterSetupDetails(params: SupplierCommunicationDetailRequestDTO, hideLoadPanel: boolean = false) {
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

