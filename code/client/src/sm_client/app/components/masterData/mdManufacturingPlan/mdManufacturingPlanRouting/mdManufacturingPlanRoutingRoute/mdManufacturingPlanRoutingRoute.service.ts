'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { RoutingUpdateRequestDTO } from '../../../../../common/dataservice/dto/routingUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanRoutingRouteService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateRouting(params: RoutingUpdateRequestDTO){
        return this.angularDataService.saveUpdateRouting(params).pipe(map(response => response.body));
    }

    reactivateRouting(params: RoutingUpdateRequestDTO){
        return this.angularDataService.reactivateRouting(params).pipe(map(response => response.body));
    }

} 





