'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { StandardClosureUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardClosureUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class StandardClosureService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveUpdateStandardClosure(params: StandardClosureUpdateRequestDTO) {
    return this.angularDataService.saveUpdateStandardClosure(params);
      .pipe(map(response => response.body));
  }
}