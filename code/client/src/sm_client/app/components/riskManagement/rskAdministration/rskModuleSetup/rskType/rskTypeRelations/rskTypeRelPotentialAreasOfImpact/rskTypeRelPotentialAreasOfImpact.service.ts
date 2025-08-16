'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';
import { PotentialAreasOfImpactRequestDTO } from '../../../../../../../common/dataservice/dto/potentialAreasOfImpactRequestDTO.model';
import { PotentialAreasOfImpactResponseDTO } from '../../../../../../../common/dataservice/dto/potentialAreasOfImpactResponseDTO.model';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { RskTypePotAreaOfImpactResponseDTO } from '../../../../../../../common/dataservice/dto/rskTypePotAreaOfImpactResponseDTO.model';
import { RskTypePotAreaOfImpactUpdateSaveRequestDTO } from '../../../../../../../common/dataservice/dto/rskTypePotAreaOfImpactUpdateSaveRequestDTO.model';
import { RskTypePotAreaOfImpactUpdateSaveResponseDTO } from '../../../../../../../common/dataservice/dto/rskTypePotAreaOfImpactUpdateSaveResponseDTO.model';
import { RskTypeRequestDTO } from '../../../../../../../common/dataservice/dto/rskTypeRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class RskTypeRelPotentialAreasOfImpactService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getPotentialAreasOfImpactList(params: PotentialAreasOfImpactRequestDTO): Observable<PotentialAreasOfImpactResponseDTO> {
        return this.angularDataService.getPotentialAreasOfImpactList(params);
    }

    getRelationRecordList(params: RskTypeRequestDTO): Observable<RskTypePotAreaOfImpactResponseDTO> {
        return this.angularDataService.getRskTypePotentialAreasOfImpactList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: RskTypePotAreaOfImpactUpdateSaveRequestDTO): Observable<RskTypePotAreaOfImpactUpdateSaveResponseDTO> {
        return this.angularDataService.updateSaveRskTypePotAreaOfImpactRecord(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: RskTypePotAreaOfImpactUpdateSaveRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteRskTypePotAreaOfImpactRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>, rskTypeAreaOfImpactData: string[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'potentialAreasOfImpactName',
                "caption":   lang["POTENTIAL_AREAS_OF_IMPACT_NAME"],
                "lookup":    {
                    "dataSource": rskTypeAreaOfImpactData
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
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
