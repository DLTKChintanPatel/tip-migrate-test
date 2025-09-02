'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProcessListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ProcessToDefectRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getProcessDefectData(params: ProcessListRequestDTO) {
    return this.angularDataService.getProcessDefectData(params).pipe(
      map(response => response.body)
    );
  }

}
