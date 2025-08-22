// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class IpMasterRelationListService {
  angularDataService: AngularDataService;
  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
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

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'ipMasterRelationListGrid1',
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang["PART_NUMBER"]
        },
        {
				"id":	'ipMasterRelationListGrid2',
            "alignment": 'center',
            "dataField": 'operationCode',
            "caption":   lang["OPERATION_CODE"]
        }
        ]
        return columns;
    }
}

