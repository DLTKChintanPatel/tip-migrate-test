'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { FmeProcessReportTypeRelListRequestDTO } from './../../../../../../../common/dataservice/dto/fmeProcessReportTypeRelListRequestDTO.model';
import { FmeProcessReportTypeRelSaveUpdateRequestDTO } from './../../../../../../../common/dataservice/dto/fmeProcessReportTypeRelSaveUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class FmeTypeRelProcessReportService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getFmeProcessReportList(params: BaseRequestDTO) {
        return this.angularDataService.getFmeProcessReportList(params)
            .pipe(map(response => response.body));
    }

    getRelationRecordList(params: FmeProcessReportTypeRelListRequestDTO) {
        return this.angularDataService.getFmeTypeReportTypeRelList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: FmeProcessReportTypeRelSaveUpdateRequestDTO) {
        return this.angularDataService.updateSaveFmeReportTypeRelRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: FmeProcessReportTypeRelSaveUpdateRequestDTO) {
        return this.angularDataService.deleteFmeTypeReportTypeRelRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(self) {
        let lang: Map<string, string> = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
				"id":	'fmeTypeRelProcessReportGrid1',
                alignment: 'center',
                dataField: 'fmeRptType',
                caption:   lang['REPORT_SETUP_TYPE'],
                lookup:    {
                    dataSource: (options) => {
                        let dataSourceConfiguration = {
                            store: self.processReportList
                        };
                        return dataSourceConfiguration;
                    },
                    valueExpr:   'fmeRptType',
                    displayExpr: 'fmeRptType'
                }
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
