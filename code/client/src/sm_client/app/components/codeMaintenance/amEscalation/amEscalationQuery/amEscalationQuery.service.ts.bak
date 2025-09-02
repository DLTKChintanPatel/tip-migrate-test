'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AmEscalationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amEscalationListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class AmEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getAmEscalations(params: AmEscalationListRequestDTO) {
    return this.angularDataService.getAmEscalationList(params).pipe(
      map(response => response.body)
    );
}

}
