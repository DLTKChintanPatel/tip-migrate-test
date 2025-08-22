// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpMasterRelationQueryDTO } from 'src/sm_client/app/common/dataservice/dto/ipMasterRelationQueryDTO.model';

@Injectable({
  providedIn: 'root',
})

export class IpMasterRelationQueryService {
  angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    
    getIPMasterRelationQueryResult(params: IpMasterRelationQueryDTO) {
      return this.angularDataService.getIPMasterRelationQueryResult(params).pipe(
        map(res => res.body));
    }

    getIpSetup() {
      return this.angularDataService.getIpSetup().pipe(
        map(response => response.body)
      );
    }

    getIPPwAdmin() {
        return this.angularDataService.getIPPwAdmin().pipe(
          map(response => response.body)
        );
    }
}
