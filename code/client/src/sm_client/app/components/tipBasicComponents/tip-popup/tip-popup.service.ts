'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestDTO.model';
import { TipPopupRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestResponseDTO.model';

@Injectable({
  providedIn: 'root',
})
export class TipPopupService {

    constructor(private angularDataService: AngularDataService) {}

    getTipPopupData(params: TipPopupRequestDTO) {
        return this.angularDataService.get5WhyPopupData(params).pipe(
            map(response => response.body));
    }

    saveTipPopupData(params: TipPopupRequestResponseDTO) {
        return this.angularDataService.save5WhyPopupData(params).pipe(
            map(response => response.body));
    }
}

