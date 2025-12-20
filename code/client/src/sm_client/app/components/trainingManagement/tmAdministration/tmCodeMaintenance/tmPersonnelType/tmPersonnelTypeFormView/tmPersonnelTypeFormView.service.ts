'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PersonnelTypeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelTypeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })

export class TmPersonnelTypeFormViewService {

  angularDataService: AngularDataService;

      constructor(angularDataService: AngularDataService) {
          this.angularDataService = angularDataService;
      }

      saveUpdateTmPersonnelType(params: PersonnelTypeUpdateRequestDTO) {
        return this.angularDataService.updateSavePersonnelType(params).pipe(
            map(response => response.body)
        )
    } 
}
