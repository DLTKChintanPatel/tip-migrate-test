'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { ActionCodeListRequestDTO } from '../../../../common/dataservice/dto/actionCodeListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ActionQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listActionCodes(params: ActionCodeListRequestDTO) {
    return this.angularDataService.listActionCodes(params).pipe(
      map(response => response.body)
    );
  }
}
