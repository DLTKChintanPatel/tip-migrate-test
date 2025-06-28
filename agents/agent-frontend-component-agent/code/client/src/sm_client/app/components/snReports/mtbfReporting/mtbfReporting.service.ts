// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EventListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';


@Injectable({
    providedIn: 'root',
})
  
export class MtbfReportingService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

      getEventList(params: EventListRequestDTO) {
        return this.angularDataService.getEventList(params).pipe(
          map(response => response.body)
        );
      }

      getPartNumberList(params: FindPartNumberRequestDTO) {
        return this.angularDataService.getPartNumberList(params);
      }
}

