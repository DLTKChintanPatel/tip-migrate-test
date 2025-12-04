'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { DefectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class DefectToFactoryRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getDefectFactoryData(params: DefectListRequestDTO) {
    return this.angularDataService.getDefectFactoryData(params).pipe(
      map(response => response.body)
    );
}
}
