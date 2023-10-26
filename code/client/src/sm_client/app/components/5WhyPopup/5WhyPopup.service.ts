// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';



@Injectable({
  providedIn: 'root',
})
export class Popup5WhyService {
    constructor(private angularDataService: AngularDataService) {}

    // saveCa6MPopupData(params: Ca6MPopupDataDTO) {
    //     return this.angularDataService.saveCa6MPopupData(params).pipe(
    //         map(response => response.body));
    // }

    // getCa6MPopupData(params: CaClsLetterRequestDTO) {
    //     return this.angularDataService.getCa6MPopupData(params).pipe(
    //         map(response => response.body));
    // }
    
    // getPopup5WhyGridColumns(lang: Map<string, string>): TipTreeListColumn[] {
    //     let columns: TipTreeListColumn[] = [
    //         {
    //             alignment: 'left',
    //             dataField: 'codeId',
    //             caption:   lang['CA_6M_POPUP_CODE']
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'codeDesc',
    //             caption:   lang['DESCRIPTION']
    //         }
    //     ];
    //     return columns;
    // }
}

