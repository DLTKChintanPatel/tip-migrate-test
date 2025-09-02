'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ListCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/listCommCodeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CommodityCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listCommodityCodes( params: ListCommCodeRequestDTO ) {
    return this.angularDataService.listCommodityCodes(params).pipe(
      map(repsonse => repsonse.body)
    )
  }

  getMRUList(params: string) {
    return this.angularDataService.getMRUList(params);
  }

  addMRUEntry(params: string, commRefNum: string) {
    return this.angularDataService.addMRUEntry(params,commRefNum);
  }

}
