'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpFaiReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipFaiReportRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class IpFaiService {
  constructor(private angularDataService: AngularDataService) {}
  
  getMRUList(fieldName: string) {
    return this.angularDataService.getMRUList(fieldName);
  }

  addMRUEntry(fieldName: string, fieldValue: string) {
    return this.angularDataService.addMRUEntry(fieldName, fieldValue);
  }

  evaluateFAIRecords(params: IpFaiReportRequestDTO) {
    return this.angularDataService.evaluateFAIRecords(params);
  }
}
