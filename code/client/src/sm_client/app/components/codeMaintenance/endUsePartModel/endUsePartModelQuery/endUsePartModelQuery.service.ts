'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { EndUsePartModelListRequestDTO } from '../../../../common/dataservice/dto/endUsePartModelListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class endUsePartModelQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  
  getEndUsePartModelList(params: EndUsePartModelListRequestDTO) {
    return this.angularDataService.getEndUsePartModelList(params).pipe(
      map(response => response.body)
    );
  }
}
