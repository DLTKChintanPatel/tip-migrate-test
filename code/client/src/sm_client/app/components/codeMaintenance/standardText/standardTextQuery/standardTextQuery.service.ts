'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StandardTextListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class StandardTextQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getStandardTextList(params: StandardTextListRequestDTO) {
    return this.angularDataService.getStandardTextList(params).pipe(
      map(response => response.body)
    );
  }

}
