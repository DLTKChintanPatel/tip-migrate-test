// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { Ca6MPopupDataDTO } from 'src/sm_client/app/common/dataservice/dto/ca6MPopupDataDTO.model';
import { CaClsLetterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caClsLetterRequestDTO.model';
import { TipTreeListColumn } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';

@Injectable({
  providedIn: 'root',
})
export class Ca6mPopUpService {
    constructor(private angularDataService: AngularDataService) {}

    saveCa6MPopupData(params: Ca6MPopupDataDTO) {
        return this.angularDataService.saveCa6MPopupData(params).pipe(
            map(response => response.body));
    }

    getCa6MPopupData(params: CaClsLetterRequestDTO) {
        return this.angularDataService.getCa6MPopupData(params).pipe(
            map(response => response.body));
    }
    
    getCa6mPopUpGridColumns(lang: Map<string, string>): TipTreeListColumn[] {
        let columns: TipTreeListColumn[] = [
            {
                alignment: 'left',
                dataField: 'codeId',
                caption:   lang['CA_6M_POPUP_CODE']
            },
            {
                alignment: 'center',
                dataField: 'codeDesc',
                caption:   lang['DESCRIPTION']
            }
        ];
        return columns;
    }
}

