'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { AmPassFailCodesResponseDTO } from '../../../../../common/dataservice/dto/amPassFailCodesResponseDTO.model';
import { AmTypeToPfCodeRelListRequestDTO } from '../../../../../common/dataservice/dto/amTypeToPfCodeRelListRequestDTO.model';
import { SaveAmTypeToPfCodeRelRequestDTO } from '../../../../../common/dataservice/dto/saveAmTypeToPfCodeRelRequestDTO.model';
import { TipGridColumn } from '../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class PassOrFailCodeRelationService {
    constructor(private angularDataService: AngularDataService) {
    }

    getAmPassFailCodes(params: AmPassFailCodesResponseDTO) {
        return this.angularDataService.getAmPassFailCodes(params).pipe(
            map(response => response.body)
        );
    }

    getAmTypeToPfCodeRelList(params: AmTypeToPfCodeRelListRequestDTO) {
        return this.angularDataService.getAmTypeToPfCodeRelList(params).pipe(
            map(response => response.body)
        );
    }

    saveAmTypeToPfCodeRel(params: SaveAmTypeToPfCodeRelRequestDTO) {
        return this.angularDataService.saveAmTypeToPfCodeRel(params).pipe(
            map(response => response.body)
        );
    }

    getGridColumns(self): TipGridColumn[] { 
        let lang = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
                "id":	'amTypePfCodeId',
                alignment: 'center',
                dataField: 'pfCode',
                caption:   lang["PASS_OR_FAIL_CODE"],
                lookup:    {
                    dataSource: (options) => {
                        let dataSourceConfiguration = {
                            store: self.passOrFailCodeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'pfCode',
                    "displayExpr": 'pfCode'
                }
            },
            {
                alignment:    'center',
                dataField:    'description',
                allowEditing: false,
                caption:      lang["DESCRIPTION"]
            },
            {
                alignment:    'center',
                dataField:    'businessUnit',
                allowEditing: false,
                caption:      lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}
