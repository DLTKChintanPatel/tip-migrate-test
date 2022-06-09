// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
// import { SaveDefectLocationRequestDTO } from '../../../../common/dataservice/dto/saveDefectLocationRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class DefectLocationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    // saveOrUpdateDefectLocation(params: SaveDefectLocationRequestDTO) {
    //     return this.angularDataService.saveOrUpdateDefectLocation(params).pipe(
    //       map(res => res.body));
    //   }
}

