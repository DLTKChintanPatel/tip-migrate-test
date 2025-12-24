'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetChVoidComplaintRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getChVoidComplaintRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ChVoidComplaintQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  chGetVoidComplaintList(params : GetChVoidComplaintRequestDTO) {
    return this.angularDataService.chGetVoidComplaintList(params).pipe(
      map(response => response.body)
    );
  }

}
