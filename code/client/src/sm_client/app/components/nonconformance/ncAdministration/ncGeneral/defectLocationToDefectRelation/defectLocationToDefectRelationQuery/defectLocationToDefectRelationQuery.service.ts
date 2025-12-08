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
