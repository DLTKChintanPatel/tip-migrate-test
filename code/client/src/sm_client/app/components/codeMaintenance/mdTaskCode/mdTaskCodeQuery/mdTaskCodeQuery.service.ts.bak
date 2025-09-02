'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model';

@Injectable({
  providedIn: 'root',
})

export class MdTaskCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getMDTaskCode(params: GTaskCodeRequestDTO) {
    return this.angularDataService.getMDTaskCodeCM(params).pipe(
      map(response => response.body)
    );
  }
}
