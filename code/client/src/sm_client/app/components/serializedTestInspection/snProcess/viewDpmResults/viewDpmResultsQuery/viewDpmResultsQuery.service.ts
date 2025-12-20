'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ViewDPMResultsQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/viewDPMResultsQueryRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ViewDpmResultsQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getViewDpmResultsQueryResult(params: ViewDPMResultsQueryRequestDTO) {
    return  this.angularDataService.getViewDpmResultsQueryResult(params).pipe(
        map(response => response.body)
    )
  }
}
