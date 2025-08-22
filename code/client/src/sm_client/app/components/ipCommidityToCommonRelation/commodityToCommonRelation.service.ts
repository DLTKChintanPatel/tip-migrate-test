// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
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
