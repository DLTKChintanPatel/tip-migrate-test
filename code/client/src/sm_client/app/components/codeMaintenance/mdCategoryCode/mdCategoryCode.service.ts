// LINT_TAG 321E87AB3D1D59CB3330C44B454356F06F4FC270038B531F6ED24E07179AA552
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GCategorySaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gCategorySaveUpdateRequestDTO.model';

@Injectable({
  providedIn: 'root'
})

export class MDCategoryCodeService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
  
    saveUpdateGCategory(params: GCategorySaveUpdateRequestDTO) {
        return this.angularDataService.saveUpdateGCategory(params)
        .pipe(map(response => response.body));
    }
}