// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { Common5WhyPopupResponseDTO } from '../../common/dataservice/dto/common5WhyPopupResponseDTO.model';
import { Get5WhyPopupRequestDTO } from '../../common/dataservice/dto/get5WhyPopupRequestDTO.model';



@Injectable({
  providedIn: 'root',
})
export class Popup5WhyService {
    getpopup5WhyData(params: Get5WhyPopupRequestDTO) {
        throw new Error('Method not implemented.');
    }
    constructor(private angularDataService: AngularDataService) {}

    get5WhyPopupData(params: Get5WhyPopupRequestDTO) {
        return this.angularDataService.get5WhyPopupDataforAudit(params).pipe(
            map(response => response.body));
    }

    save5WhyPopupData(params: Common5WhyPopupResponseDTO) {
        return this.angularDataService.save5WhyPopupData(params).pipe(
            map(response => response.body));
    }
    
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

