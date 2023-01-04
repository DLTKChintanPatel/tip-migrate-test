// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MdDefectLocationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mdDefectLocationListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DefectLocationToDefectRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  
  getDefectLocationList(params: MdDefectLocationListRequestDTO) {
    return this.angularDataService.getNcDefectLocationList(params).pipe(
      map(response => response.body)
    );
  }

}
