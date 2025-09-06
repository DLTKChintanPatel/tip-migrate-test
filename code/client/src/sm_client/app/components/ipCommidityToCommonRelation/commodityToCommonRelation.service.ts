'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpCommodityToCommonCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCommodityToCommonCritRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CommodityToCommonRelationService {

  constructor(private angularDataService: AngularDataService) {
  }

  getIpCommodityToCommonCriteriaList(params: IpCommodityToCommonCritRequestDTO) {
    return this.angularDataService.getIpCommodityToCommonCriteriaList(params);
}

}
