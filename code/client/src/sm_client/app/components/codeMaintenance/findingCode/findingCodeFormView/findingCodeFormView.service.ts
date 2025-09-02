import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FindingCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeUpdateRequestDTO.model';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
  })
  export class FindingCodeFormViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveOrUpdateFindingCode(params: FindingCodeUpdateRequestDTO) {
      return this.angularDataService.saveOrUpdateFindingCode(params);
      .pipe(map(response => response.body));
    }
}