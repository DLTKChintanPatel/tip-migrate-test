// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';
import { ContractLocationRelSaveRequestDTO } from '../../../../../../common/dataservice/dto/contractLocationRelSaveRequestDTO.model';
import { ContractListRequestDTO } from '../../../../../../common/dataservice/dto/contractListRequestDTO.model';
import { ContractLocationRelDeleteRequestDTO } from '../../../../../../common/dataservice/dto/contractLocationRelDeleteRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class ContractToLocationRelationLocationCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getContractLocationData(params: ContractListRequestDTO) {
        return this.angularDataService.getContractLocationData(params).pipe(
          map(response => response.body)
        );
    }

    saveContractToLocationCode(params: ContractLocationRelSaveRequestDTO) {
        return this.angularDataService.saveContractToLocationCode(params).pipe(
          map(response => response.body)
        );
    }

    deleteContractToLocationCode(params: ContractLocationRelDeleteRequestDTO) {
        return this.angularDataService.deleteContractToLocationCode(params).pipe(
            map(response => response.body)
          );
    }

    getListGridColumns(lang) {
        let columns:TipGridColumn[] = [

            {
                "alignment":    'center',
                "dataField":    'locateCode',
                "caption":      lang.LOCATION_CODE,
                "allowEditing":       true,
                "cellTemplate": "locationCodeViewTemplate",
                "editCellTemplate": "locationCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'locateCodeDesc',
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

