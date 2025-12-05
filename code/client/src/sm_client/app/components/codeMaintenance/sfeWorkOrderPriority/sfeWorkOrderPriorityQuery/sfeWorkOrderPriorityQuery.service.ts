'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { SfeWorkOrderPriorityListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderPriorityListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class SfeWorkOrderPriorityQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getSfeWorkOrderPriorityList(params: SfeWorkOrderPriorityListRequestDTO) {
    return this.angularDataService.getSfeWorkOrderPriorityListResult(params).pipe(
      map(response => response.body)
    );
  }

}
