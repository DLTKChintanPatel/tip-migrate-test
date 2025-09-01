'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CAHumanFactoryCategorySaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caHumanFactoryCategorySaveUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class CaHumanFactoryCategoryFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveCaHumanFactoryCategoryData(params : CAHumanFactoryCategorySaveUpdateRequestDTO) {
        return this.angularDataService.saveCaHumanFactoryCategoryData(params).pipe(
          map(response => response.body)
        );
    }
}

