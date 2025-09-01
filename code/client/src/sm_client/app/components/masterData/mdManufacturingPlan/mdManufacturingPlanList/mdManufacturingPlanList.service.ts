'use strict';
import { Injectable } from '@angular/core';
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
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

    getManufacturingPlanForDashboard(params: BaseRequestDTO) {
        return this.angularDataService.getManufacturingPlanForDashboard(params).pipe(map(response => response.body ));
    }

}

