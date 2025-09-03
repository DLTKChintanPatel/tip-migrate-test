'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DefectCodeFindFormRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectCodeFindFormRequestDTO.model';

@Injectable({
  providedIn: 'root'
})
export class DefectCodeQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getDefectCodesList(params: DefectCodeFindFormRequestDTO) {
      return this.angularDataService.getDefectCodesList(params).pipe(
        map(response => response.body)
      );
    }
}