'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { DMCategoryRequestDTO } from '../../../../common/dataservice/dto/dmCategoryRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class DmCategoryQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getDmCategoryList(params: DMCategoryRequestDTO) {
    return this.angularDataService.getDmCategoryList(params);
  }
}
