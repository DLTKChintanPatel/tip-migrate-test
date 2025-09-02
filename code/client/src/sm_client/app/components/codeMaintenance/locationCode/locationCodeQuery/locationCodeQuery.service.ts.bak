'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class LocationCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listLocationCodes(params: LocationCodeListRequestDTO) {
    return this.angularDataService.listLocationCodes(params).pipe(
      map(response => response.body)
    )
  }

}
