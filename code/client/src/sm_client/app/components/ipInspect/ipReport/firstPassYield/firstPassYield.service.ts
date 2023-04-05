// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpFirstPassYieldReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipFirstPassYieldReportRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class FirstPassYieldService {
  constructor(private angularDataService: AngularDataService, private angularDataService: AngularDataService) {}
  
  getMRUList(fieldName: string) {
    return this.angularDataService.getMRUList(fieldName);
  }

  addMRUEntry(fieldName: string, fieldValue: string) {
    return this.angularDataService.addMRUEntry(fieldName, fieldValue);
  }

  getFirstPassYieldReport(params: IpFirstPassYieldReportRequestDTO) {
    return this.angularDataService.getFirstPassYieldReport(params);
  }
}
