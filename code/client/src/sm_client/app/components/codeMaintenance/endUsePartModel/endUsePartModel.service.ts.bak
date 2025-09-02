'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { EndUsePartModelUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/endUsePartModelUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class EndUsePartModelService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveOrUpdateRecord(params : EndUsePartModelUpdateRequestDTO) {
      return this.angularDataService.updateSaveEndUsePartModel(params).pipe(
        map(response => response.body)
      );
  }
  
}