// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ChTypeToProcessReportTypeDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProcessReportTypeDeleteRequestDTO.model';
import { ChTypeToProcessReportTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProcessReportTypeListRequestDTO.model';
import { ChTypeToProcessReportTypeSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProcessReportTypeSaveUpdateRequestDTO.model';
import { Observable } from 'rxjs';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { ChTypeToProcessReportTypeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProcessReportTypeListResponseDTO.model';
import { ChTypeToProcessReportTypeSaveUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProcessReportTypeSaveUpdateResponseDTO.model';
import { ChProcessReportListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chProcessReportListRequestDTO.model';
import { ChProcessReportListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chProcessReportListResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelProcessReportTypeService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) {

    }
    getChProcessReportList(params: ChProcessReportListRequestDTO): Observable<ChProcessReportListResponseDTO> {
        return this.angularDataService.getChProcessReportList(params)
            .pipe(map(response => response.body));
    }
    getRelationRecordList(params: ChTypeToProcessReportTypeListRequestDTO): Observable<ChTypeToProcessReportTypeListResponseDTO> {
        return this.angularDataService.getChTypeToProcessReportTypeList(params)
            .pipe(map(response => response.body));
    }
    updateSaveRelationRecord(params: ChTypeToProcessReportTypeSaveUpdateRequestDTO): Observable<ChTypeToProcessReportTypeSaveUpdateResponseDTO> {
        return this.angularDataService.saveUpdateChTypeToProcessReportType(params)
            .pipe(map(response => response.body));
    }
    deleteRelationRecord(params: ChTypeToProcessReportTypeDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChTypeToProcessReportType(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>, processReportTypesLookUpData: string[]): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelProcessReportTypeGrid1',
                "alignment": 'center',
                "dataField": 'chRptType',
                "caption":   lang['REPORT_SETUP_TYPE'],
                "lookup":     {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": processReportTypesLookUpData
                        };
                        return dataSourceConfiguration;
                    },
                }
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
