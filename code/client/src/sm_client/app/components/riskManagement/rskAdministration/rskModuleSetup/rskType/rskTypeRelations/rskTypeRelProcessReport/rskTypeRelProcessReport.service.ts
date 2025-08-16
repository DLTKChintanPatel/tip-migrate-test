'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { BaseRequestDTO } from '../../../../../../../common/dataservice/dto/baseRequestDTO.model';
import { RskProcessReportListResponseDTO } from '../../../../../../../common/dataservice/dto/rskProcessReportListResponseDTO.model';
import { RskProcessReportTypeRelListRequestDTO } from '../../../../../../../common/dataservice/dto/rskProcessReportTypeRelListRequestDTO.model';
import { RskProcessReportTypeRelListResponseDTO } from '../../../../../../../common/dataservice/dto/rskProcessReportTypeRelListResponseDTO.model';
import { RskTypeRelProcessReportTypeDeleteRequestDTO } from '../../../../../../../common/dataservice/dto/rskTypeRelProcessReportTypeDeleteRequestDTO.model';
import { RskTypeRelProcessReportTypeSaveUpdateRequestDTO } from '../../../../../../../common/dataservice/dto/rskTypeRelProcessReportTypeSaveUpdateRequestDTO.model';
import { RskTypeRelProcessReportTypeSaveUpdateResponseDTO } from '../../../../../../../common/dataservice/dto/rskTypeRelProcessReportTypeSaveUpdateResponseDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class RskTypeRelProcessReportService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRskProcessReportList(params: BaseRequestDTO): Observable<RskProcessReportListResponseDTO> {
        return this.angularDataService.getRskProcessReportList(params).pipe(map(response => response.body));
    }

    getRelationRecordList(params: RskProcessReportTypeRelListRequestDTO): Observable<RskProcessReportTypeRelListResponseDTO> {
        return this.angularDataService.getRskTypeRelProcessReportList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: RskTypeRelProcessReportTypeSaveUpdateRequestDTO): Observable<RskTypeRelProcessReportTypeSaveUpdateResponseDTO> {
        return this.angularDataService.updateSaveRskTypeRelProcessReportRecord(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: RskTypeRelProcessReportTypeDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteRskTypeRelProcessReportType(params).pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>, processReportTypes: string[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'reportSetupType',
                "caption":   lang["REPORT_SETUP_TYPE"],
                "lookup":    {
                    "dataSource": processReportTypes
                }
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "format":       'MM/dd/yyyy HH:mm:ss',
                "caption":      lang["DATE_REVISED"],
                "dataType":     'date',
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
