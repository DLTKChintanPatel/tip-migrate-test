'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GtListEscalationRequestDTO } from '../../../../common/dataservice/dto/gtListEscalationRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class GtEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getGtEscalationResultList( params: GtListEscalationRequestDTO ) {
    return this.angularDataService.getGtEscalationResultList(params)
      .pipe(map(response => response.body));
  }
}
