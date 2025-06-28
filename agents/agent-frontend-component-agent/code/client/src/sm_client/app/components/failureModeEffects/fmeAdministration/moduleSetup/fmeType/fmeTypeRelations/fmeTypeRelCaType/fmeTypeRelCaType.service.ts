'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { FmeCaTypeRelListRequestDTO } from './../../../../../../../common/dataservice/dto/fmeCaTypeRelListRequestDTO.model';
import { FmeCaTypeRelSaveUpdateRequestDTO } from './../../../../../../../common/dataservice/dto/fmeCaTypeRelSaveUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class FmeTypeRelCaTypeService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getCaTypeCurrentList(params: CaTypeRequestDTO) {
        return this.angularDataService.getCaTypeCurrentList(params)
            .pipe(map(response => response.body));
    }

    getRelationRecordList(params: FmeCaTypeRelListRequestDTO) {
        return this.angularDataService.getFmeTypeCaTypeRelList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: FmeCaTypeRelSaveUpdateRequestDTO) {
        return this.angularDataService.updateSaveFmeCaTypeRelRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: FmeCaTypeRelSaveUpdateRequestDTO) {
        return this.angularDataService.deleteFmeTypeCaTypeRelRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(self) {
        let lang: Map<string, string> = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
				"id":	'fmeTypeRelCaTypeGrid1',
                alignment: 'center',
                dataField: 'caType',
                caption:   lang['CA_TYPE'],
                lookup:    {
                    dataSource: (options) => {
                        let dataSourceConfiguration = {
                            store: self.caTypeList
                        };
                        return dataSourceConfiguration;
                    },
                    valueExpr:   'type',
                    displayExpr: 'type'
                }
            },
            {
                alignment:    'center',
                dataField:    'description',
                caption:      lang['DESCRIPTION'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment:    'center',
                dataField:    'dateModified',
                caption:      lang['DATE_REVISED'],
                dataType:     'date',
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment:    'center',
                dataField:    'whoModified',
                caption:      lang['REVISED_BY'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment:    'center',
                dataField:    'businessUnit',
                caption:      lang['BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment:    'center',
                dataField:    'origBusinessUnit',
                caption:      lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            }
        ];
        return columns;
    }
}
