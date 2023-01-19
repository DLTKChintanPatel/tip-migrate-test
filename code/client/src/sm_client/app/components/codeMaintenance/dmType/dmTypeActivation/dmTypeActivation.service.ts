'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmTypePageHeaderRequestDTO } from 'src/sm_client/app/common/dataservice/domain/dmTypePageHeaderRequestDTO.model';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { DmTypeDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeDeleteRequestDTO.model';
import { DmTypeHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeHistoryRequestDTO.model';
import { GetNotificationTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class DmTypeActivationService {

    constructor(private angularDataService: AngularDataService) {
    }

    getDmProcessHeaderList(params: BusinessUnitOnlyRequestDTO) {
        return this.angularDataService.getDmProcessHeaderList(params).pipe(map(result => result.body));
    }
}

