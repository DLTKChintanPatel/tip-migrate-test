'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { TmEscalationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmEscalationUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class TmEscalationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateTmEscalation(params: TmEscalationUpdateRequestDTO) {
        return this.angularDataService.updateTmEscalation(params).pipe(
            map(response => response.body)
        );
    }
}

