'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetDmEscalationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getDmEscalationListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DmEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getDmEscalationList(params: GetDmEscalationListRequestDTO) {
    return this.angularDataService.getDmEscalationList(params).pipe(
      map(response => response.body)
    )
  }

  getMRUList(name: string, angularDataService: AngularDataService) {
    return angularDataService.getMRUList(name);
  }
  
  addMRUEntry(name: string, dmsn: number, angularDataService: AngularDataService) {
    return angularDataService.addMRUEntry(name, dmsn);
  
  }

}
