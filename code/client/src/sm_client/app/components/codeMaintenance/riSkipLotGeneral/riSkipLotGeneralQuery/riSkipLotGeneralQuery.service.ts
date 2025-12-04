'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiSkipLotTmplListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSkipLotTmplListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class RiSkipLotGeneralQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getRiSkipLotTmplList(params: RiSkipLotTmplListRequestDTO) {
    return this.angularDataService.getRiSkipLotTmplList(params).pipe(
      map(response => response.body)
    );
}

}
