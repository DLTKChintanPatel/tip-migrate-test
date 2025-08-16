import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { JobTypeListRequestDTO } from '../../../../../../common/dataservice/dto/jobTypeListRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })
  export class TmJobTypeFormViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveUpdateTmJobCode(params: JobTypeListRequestDTO) {
      return this.angularDataService.saveUpdateTmJobCode(params)
      .pipe(map(response => response.body));
  }
}