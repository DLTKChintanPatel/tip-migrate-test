'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmObjectiveCommentSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amObjectiveCommentSaveRequestDTO.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})

export class AuditObjectiveCommentsService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

    saveObjComment(params : AmObjectiveCommentSaveRequestDTO) {
        return this.angularDataService.saveAmObjectiveComment(params).pipe(
          map(response => response.body)
        );
    }
}
