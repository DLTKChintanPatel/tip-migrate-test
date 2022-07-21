// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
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
