'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmCategoryDeleteOrReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCategoryDeleteOrReactivateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class DmCategoryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteOrReactivateDmCategory(params: DmCategoryDeleteOrReactivateRequestDTO) {
    return this.angularDataService.deleteOrReactivateDmCategory(params).pipe(
      map(response => response.body)
    );
  }
}
