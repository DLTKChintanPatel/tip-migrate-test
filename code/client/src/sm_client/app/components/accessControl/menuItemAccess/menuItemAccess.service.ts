// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AllowedModulesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/allowedModulesRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MenuItemAccessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/menuItemAccessRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class MenuItemAccessService {
    constructor(private angularDataService: AngularDataService) {
    }

    getAllowedModules(params: AllowedModulesRequestDTO) {
        return this.angularDataService.getAllowedModules(params).pipe(
            map(response => response.body));
    }

    getMenuGtAccessList(params: MenuItemAccessRequestDTO) {
        return this.angularDataService.getMenuGtAccessList(params).pipe(
            map(response => response.body));
    }
}

