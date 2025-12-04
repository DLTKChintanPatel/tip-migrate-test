'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { PartGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class PartGroupQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listPartGroups( params: PartGroupListRequestDTO ) {
    return this.angularDataService.listPartGroups(params).pipe(
        map(response => response.body)
    );
  }

}
