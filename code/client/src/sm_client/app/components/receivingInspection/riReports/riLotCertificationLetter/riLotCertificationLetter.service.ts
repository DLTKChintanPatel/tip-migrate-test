'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class RiLotCertificationLetterService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  getRiRecord(params: RiRecordRequestDTO) {
    return this.angularDataService.getRiRecord(params).pipe(
      map(response => response.body)
    );
  }

}
