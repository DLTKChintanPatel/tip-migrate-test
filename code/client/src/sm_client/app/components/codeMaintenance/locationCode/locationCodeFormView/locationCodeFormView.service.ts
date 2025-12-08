'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { SaveLocationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLocationCodeRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class LocationCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateLocationCode(params: SaveLocationCodeRequestDTO) {
        return this.angularDataService.saveUpdateLocationCode(params).pipe(
          map(response => response.body)
        );
      }
}

