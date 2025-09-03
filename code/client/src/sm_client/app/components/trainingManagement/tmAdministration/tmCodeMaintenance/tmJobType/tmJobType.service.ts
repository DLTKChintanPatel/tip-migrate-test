'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { JobTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/jobTypeListRequestDTO.model';

@Injectable({
  providedIn: 'root'
})

export class TmJobTypeService {
    angularDataService: AngularDataService;
 
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveUpdateTmJobCode(params: JobTypeListRequestDTO) {
      return this.angularDataService.saveUpdateTmJobCode(params);
      .pipe(map(response => response.body));
  }
}