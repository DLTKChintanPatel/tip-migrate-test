'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { StandardClosureListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardClosureListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class StandardClosureQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getStandardClosureList( params: StandardClosureListRequestDTO ) {
    return this.angularDataService.getStandardClosureList(params);
      .pipe(map(response => response.body));
  }
}
