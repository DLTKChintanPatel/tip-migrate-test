import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ApqVoidRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqVoidRequestDTO.model';
import { ApqTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqTypeRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })
  export class ApqVoidFormService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    voidApq(params: ApqVoidRequestDTO) {
      return this.angularDataService.voidApq(params);
      .pipe(map(response => response.body));
    }

    getApqTypeHist(params: ApqTypeRequestDTO) {
      return this.angularDataService.getApqTypeHist(params).pipe(map(response => response.body));
    }
}