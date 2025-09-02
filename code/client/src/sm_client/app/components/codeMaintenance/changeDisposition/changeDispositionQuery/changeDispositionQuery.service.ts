'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ChangeDispositionListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/changeDispositionListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class ChangeDispositionQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getChangeDispositionList( params: ChangeDispositionListRequestDTO ) {
    return this.angularDataService.getChangeDispositionList( params );
      .pipe(map(response => response.body));
  }
}
