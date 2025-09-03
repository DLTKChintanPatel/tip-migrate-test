'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TitleOccupationQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/titleOccupationQueryRequestDTO.model';

@Injectable({
  providedIn: 'root'
})
export class TitleOccupationQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getTitleOccupationQueryResult(params: TitleOccupationQueryRequestDTO) {
      return this.angularDataService.getTitleOccupationQueryResult(params).pipe(
        map(response => response.body)
      );
    }
}