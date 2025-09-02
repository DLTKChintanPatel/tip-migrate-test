'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { StandardDispositionUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardDispositionUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class StandardDispositionService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveUpdateStandardDisposition(params: StandardDispositionUpdateRequestDTO) {
    return this.angularDataService.saveUpdateStandardDisposition(params);
      .pipe(map(response => response.body));
  }
}