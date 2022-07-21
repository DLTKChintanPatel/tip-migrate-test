// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ContractProgramRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractProgramRelDeleteRequestDTO.model';
import { ContractProgramRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/contractProgramRelSaveRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {AngularDataService} from "../../../../../../common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class ContractToProgramRelationProgramCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    deleteContractToProgramCode(params: ContractProgramRelDeleteRequestDTO) {
        return this.angularDataService.deleteContractToProgramCode(params).pipe(
          map(response => response.body)
        );
    }

    saveContractToProgramCode(params: ContractProgramRelSaveRequestDTO) {
        return this.angularDataService.saveContractToProgramCode(params).pipe(
          map(response => response.body)
        );
    }

    getListGridColumns(lang) {
        let columns:TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'programCode',
                "caption":      lang.PROGRAM_CODE,
                "allowEditing": true,
                "cellTemplate": "programCodeViewTemplate",
                "editCellTemplate": "programCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'programDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}

