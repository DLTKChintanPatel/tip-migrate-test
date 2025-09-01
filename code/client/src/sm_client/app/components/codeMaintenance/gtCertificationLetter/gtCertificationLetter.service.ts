'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GetCalRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCalRecordRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class GtCertificationLetterService {

  constructor(private angularDataService: AngularDataService) {}

  getCalRecord(params: GetCalRecordRequestDTO) {
    return this.angularDataService.getCalRecord(params).pipe(
      map(response => response.body)
    );
  }

}
