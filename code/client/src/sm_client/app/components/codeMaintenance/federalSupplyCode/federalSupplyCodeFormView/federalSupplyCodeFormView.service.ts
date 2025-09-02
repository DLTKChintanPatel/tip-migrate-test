'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtFedSupplyCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class FederalSupplyCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateFederalSupplyCode(params: GtFedSupplyCodeRequestDTO) {
        return this.angularDataService.saveOrUpdateFederalSupplyCode(params);
            .pipe(map(response => response.body));
    }
}

