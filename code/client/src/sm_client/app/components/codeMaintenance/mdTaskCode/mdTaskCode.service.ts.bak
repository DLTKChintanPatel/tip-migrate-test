'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SaveOrUpdateDmTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateDmTaskCodeReqeustDTO.model';

@Injectable({
  providedIn: 'root',
})

export class MdTaskCodeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateSaveMdTaskCode(params: SaveOrUpdateDmTaskCodeRequestDTO) {
    return this.angularDataService.updateMDTaskCode(params).pipe(
      map(response => response.body)
    )
  }

}
