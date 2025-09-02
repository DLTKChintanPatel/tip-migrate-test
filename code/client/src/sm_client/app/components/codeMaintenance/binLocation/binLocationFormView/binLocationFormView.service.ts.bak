'use strict'
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BinLocationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/binLocationUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })

  export class BinLocationFormViewService {
      angularDataService: AngularDataService;

      constructor(angularDataService: AngularDataService) {
          this.angularDataService = angularDataService;
      }

      saveUpdateBinLocation(params: BinLocationUpdateRequestDTO) {
        return this.angularDataService.saveUpdateBinLocation(params).pipe(
            map(response => response.body)
        )
    } 
  }