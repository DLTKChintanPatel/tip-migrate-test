'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';
import { CaType } from '../../../../../../../common/dataservice/domain/caType.model';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { CaTypeListResponseDTO } from '../../../../../../../common/dataservice/dto/caTypeListResponseDTO.model';
import { CaTypeRequestDTO } from '../../../../../../../common/dataservice/dto/caTypeRequestDTO.model';
import { RskCaTypeRelListRequestDTO } from '../../../../../../../common/dataservice/dto/rskCaTypeRelListRequestDTO.model';
import { RskCaTypeRelListResponseDTO } from '../../../../../../../common/dataservice/dto/rskCaTypeRelListResponseDTO.model';
import { RskCaTypeRelSaveUpdateRequestDTO } from '../../../../../../../common/dataservice/dto/rskCaTypeRelSaveUpdateRequestDTO.model';
import { RskCaTypeRelSaveUpdateResponseDTO } from '../../../../../../../common/dataservice/dto/rskCaTypeRelSaveUpdateResponseDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class RskTypeRelCaTypeService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getCaTypeCurrentList(params: CaTypeRequestDTO): Observable<CaTypeListResponseDTO> {
        return this.angularDataService.getCaTypeCurrentList(params).pipe(map(response => response.body));
    }

    getRelationRecordList(params: RskCaTypeRelListRequestDTO): Observable<RskCaTypeRelListResponseDTO> {
        return this.angularDataService.getRskTypeCaTypeRelList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: RskCaTypeRelSaveUpdateRequestDTO): Observable<RskCaTypeRelSaveUpdateResponseDTO> {
        return this.angularDataService.updateSaveRskTypeRelCaTypeRecord(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: RskCaTypeRelSaveUpdateRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteRskTypeCaTypeRelRecord(params).pipe(map(response => response.body));
    }
    
    getGridColumns(lang: Map<string, string>, caTypeList: CaType[], riskImpactList: string[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang["CA_TYPE"],
                "lookup":    {
                    "dataSource":  caTypeList,
                    "valueExpr":   'type',
                    "displayExpr": 'type',
                },
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'riskImpact',
                "caption":   lang["RISK_IMPACT"],
                "lookup":    {
                    "dataSource": riskImpactList,
                },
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
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang["DATE_REVISED"],
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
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
