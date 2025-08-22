// LINT_TAG 92C3B22A21CA6CD395D76EE205E2AEC705A0906231C162DAEE456B00FEF5AE1E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { DefectLocationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationUpdateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DefectLocationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveUpdateDefectLocation(params: DefectLocationUpdateRequestDTO) {
    return this.angularDataService.saveUpdateDefectLocation(params).pipe(
      map(response => response.body)
    );
  }
}
