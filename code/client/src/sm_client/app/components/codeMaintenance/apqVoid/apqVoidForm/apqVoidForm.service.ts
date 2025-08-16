import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ApqVoidRequestDTO } from '../../../../common/dataservice/dto/apqVoidRequestDTO.model';
import { ApqTypeRequestDTO } from '../../../../common/dataservice/dto/apqTypeRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })
  export class ApqVoidFormService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    voidApq(params: ApqVoidRequestDTO) {
      return this.angularDataService.voidApq(params)
      .pipe(map(response => response.body));
    }

    getApqTypeHist(params: ApqTypeRequestDTO) {
      return this.angularDataService.getApqTypeHist(params).pipe(map(response => response.body));
    }
}