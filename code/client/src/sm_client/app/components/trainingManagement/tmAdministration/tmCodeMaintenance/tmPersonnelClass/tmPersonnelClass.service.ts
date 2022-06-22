// LINT_TAG 321E87AB3D1D59CB3330C44B454356F06F4FC270038B531F6ED24E07179AA552
'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { PersonnelClassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelClassUpdateRequestDTO.model';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root'
})
  

export class TmPersonnelClassService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveUpdateTmPersonnelClass(params: PersonnelClassUpdateRequestDTO) {
      return this.angularDataService.saveUpdateTmPersonnelClass(params)
      .pipe(map(response => response.body));
  }
}