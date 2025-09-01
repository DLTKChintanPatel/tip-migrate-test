'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { TmEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmEscalationRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class TmEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getTmEscalationList(params: TmEscalationRequestDTO) {
    return this.angularDataService.getTmEscalationList(params).pipe(
      map(response => response.body)
    );
}

}
