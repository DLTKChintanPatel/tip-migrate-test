import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SrQICRanksAuditRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksAuditRequestDTO.model';
import { SrQICRanksAuditResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksAuditResponseDTO.model';
import { SrQICRanksRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksRequestDTO.model';
import { SrQICRanksResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksResponseDTO.model';
import { SrQICRanksSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksSaveRequestDTO.model';
import { SrQICRanksSaveResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srQICRanksSaveResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SmQualitativeAnalysisService {
    constructor(public angularDataService: AngularDataService) {}

    getQualitativeAnalysisData(params: SrQICRanksRequestDTO): Observable<SrQICRanksResponseDTO> {
        return this.angularDataService.getQualitativeAnalysisData(params).pipe(map(response => response.body));
    }

    saveSmQICRanks(params: SrQICRanksSaveRequestDTO): Observable<SrQICRanksSaveResponseDTO> {
        return this.angularDataService.saveQualitativeAnalysisData(params).pipe(map(response => response.body));
    }

    getSrQicRanksAudit(params: SrQICRanksAuditRequestDTO): Observable<SrQICRanksAuditResponseDTO> {
        return this.angularDataService.getSrQicRanksAudit(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>, viewOnly: boolean): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'qicCode',
                "caption":      lang['QIC_CODE'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qicWeight',
                "caption":      lang['QIC_WEIGHT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'rank',
                "caption":      lang['QIC_RANK'],
                "dataType":     'number',
                "format":       "#,##0.##",
                "allowEditing": !viewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'score',
                "caption":      lang['SCORE'],
                "dataType":     'number',
                "format":       "#,##0.##",
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'datetime',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang['REVISION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }
}