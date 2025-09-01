'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpFirstPassYieldReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipFirstPassYieldReportRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class FirstPassYieldService {
  constructor(private angularDataService: AngularDataService) {}
  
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
