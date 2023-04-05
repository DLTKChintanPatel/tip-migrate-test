// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ChEscalationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chEscalationListRequestDTO.model';
import { ChTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeListRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class ChEscalationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getChTypeList(params: ChTypeListRequestDTO) {
    return this.angularDataService.getChTypes(params).pipe(
      map(response => response.body)
    );
}

getChEscalationList(params: ChEscalationListRequestDTO) {
    return this.angularDataService.getChEscalationList(params).pipe(
      map(response => response.body)
    );
}

getMRUList(name: string, angularDataService: AngularDataService) {
  return angularDataService.getMRUList(name);
}

addMRUEntry(name: string, chNumber: string, angularDataService: AngularDataService) {
  return angularDataService.addMRUEntry(name, chNumber);

}


}
