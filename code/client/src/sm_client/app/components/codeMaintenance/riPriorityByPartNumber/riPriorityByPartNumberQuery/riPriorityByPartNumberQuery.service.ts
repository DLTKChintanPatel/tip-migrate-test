'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiPriorityListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class RiPriorityByPartNumberQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getRiPriorityList(params: RiPriorityListRequestDTO) {
    return this.angularDataService.getRiPriorityList(params).pipe(
      map(response => response.body)
    );
}

}
