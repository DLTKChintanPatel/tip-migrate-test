// LINT_TAG B8FFB527291AB1290721D5BCB3A434AFDBC16DC391BE2EC23C75C367A375D767
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { BaseRequestDTO } from '../../../../common/dataservice/dto/baseRequestDTO.model';
import { QueryRequestDTO } from '../../../../common/dataservice/dto/queryRequestDTO.model';
import { MfgPlanforDashboardRequestDTO } from 'src/sm_client/app/common/dataservice/dto/MfgPlanforDashboardRequestDTO.model';
@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getManufacturingPlanQueryList(params: QueryRequestDTO) {
        return this.angularDataService.getManufacturingPlanQueryList(params).pipe(map(response => response.body ));
    }

    getManufacturingPlanForDashboard(params: MfgPlanforDashboardRequestDTO) {
        return this.angularDataService.getManufacturingPlanForDashboard(params).pipe(map(response => response.body ));
    }

}

