'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ActionCodeDeleteOrReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/actionCodeDeleteOrReactivateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ActionService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteOrReactivateActionCode(params: ActionCodeDeleteOrReactivateRequestDTO) {
    return this.angularDataService.deleteOrReactivateActionCode(params);
      .pipe(map(response => response.body));
  }
}
