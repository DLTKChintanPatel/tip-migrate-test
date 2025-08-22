// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ChApprovalGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chApprovalGroupListRequestDTO.model';
import { ChPersonListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chPersonListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class ChPersonOrApprovalGroupQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getChPersonList(params: ChPersonListRequestDTO) {
    return this.angularDataService.getChPersonList(params).pipe(
      map(response => response.body)
    )
  }

 getChApprovalGroupList(params: ChApprovalGroupListRequestDTO) {
    return this.angularDataService.getChApprovalGroupList(params).pipe(
      map(response => response.body)
    )
 }

}
