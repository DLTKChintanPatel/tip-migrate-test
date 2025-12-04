'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtToolFamilyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolFamilyRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class AssetFamilyFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateAssetFamily(params: GtToolFamilyRequestDTO) {
        return this.angularDataService.saveOrUpdateAssetFamily(params).pipe(
            map(response => response.body)
        );
    }
}

