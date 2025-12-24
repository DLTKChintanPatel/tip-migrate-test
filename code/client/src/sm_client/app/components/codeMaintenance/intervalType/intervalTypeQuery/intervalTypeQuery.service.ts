'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtIntervalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtIntervalRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class IntervalTypeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listIntervalType(params: GtIntervalRequestDTO) {
    return this.angularDataService.listIntervalType(params).pipe(
      map(response => response.body)
    );
  }

}
