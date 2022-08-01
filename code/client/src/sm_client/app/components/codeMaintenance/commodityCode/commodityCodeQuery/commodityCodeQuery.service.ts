// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { ListCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/listCommCodeRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class CommodityCodeQueryService {
  angularDataService: AngularDataService;
  dataService: DataService;

  constructor(dataService: DataService, angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
    this.dataService = dataService;
  }

  listCommodityCodes( params: ListCommCodeRequestDTO ) {
    return this.angularDataService.listCommodityCodes(params).pipe(
      map(repsonse => repsonse.body)
    )
  }

  getMRUList(params: string) {
    return this.dataService.getMRUList(params);
  }

  addMRUEntry(params: string, commRefNum: string) {
    return this.dataService.addMRUEntry(params,commRefNum)
  }

}
