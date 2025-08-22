// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model';
import { GEscalationDocumentQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gEscalationDocumentQueryRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DmVoidDocumentQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getDmTypeList(params: DmTypeListRequestDTO) {
    return this.angularDataService.getDmTypeList(params).pipe(
      map(response => response.body)
    );
  }

  fetchDmVoidDocumentList(params: GEscalationDocumentQueryRequestDTO) {
    return this.angularDataService.fetchDmVoidDocumentList(params).pipe(
      map(response => response.body)
    );
  }

}
