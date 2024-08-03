'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { CommonTipPopupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/commonTipPopupResponseDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Get5WhyPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/get5WhyPopupRequestDTO.model';



@Injectable({
  providedIn: 'root',
})
export class TipPopupService {

    constructor(private angularDataService: AngularDataService) {}

    getTipPopupData(params: Get5WhyPopupRequestDTO) {
        return this.angularDataService.get5WhyPopupData(params).pipe(
            map(response => response.body));
    }

    saveTipPopupData(params: CommonTipPopupResponseDTO) {
        return this.angularDataService.save5WhyPopupData(params).pipe(
            map(response => response.body));
    }
}

