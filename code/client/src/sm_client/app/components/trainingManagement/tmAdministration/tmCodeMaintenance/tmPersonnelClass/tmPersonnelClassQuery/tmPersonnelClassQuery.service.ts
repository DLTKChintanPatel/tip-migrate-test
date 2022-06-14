// LINT_TAG 321E87AB3D1D59CB3330C44B454356F06F4FC270038B531F6ED24E07179AA552
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PersonnelClassListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelClassListRequestDTO.model';


@Injectable({
    providedIn: 'root',
  })
  

export class TmPersonnelClassQueryService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
  

    getTmPersonnelClassList(params: PersonnelClassListRequestDTO) {
        return this.angularDataService.getTmPersonnelClassList(params).pipe(
            map(response => response.body)
          );
    }

}




