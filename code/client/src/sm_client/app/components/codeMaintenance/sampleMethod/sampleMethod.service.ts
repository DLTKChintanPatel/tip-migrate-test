'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { SampleMethodUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class SampleMethodService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  saveOrUpdateSampleMethod(params : SampleMethodUpdateRequestDTO) {
    return this.angularDataService.saveOrUpdateSampleMethod(params).pipe(
      map(response => response.body)
    );
}

}
