'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class SpecificCriteriaQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getSpecificCriteriaList(params: IpSpecificCriteriaRequestDTO) {
    return this.angularDataService.getSpecificCriteriaList(params)
      .pipe(map(response => response.body));
  }
}
