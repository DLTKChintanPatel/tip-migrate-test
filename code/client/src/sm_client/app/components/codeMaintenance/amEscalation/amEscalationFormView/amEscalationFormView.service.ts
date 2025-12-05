'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AmEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amEscalationRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class AmEscalationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateEscalation(params: AmEscalationRequestDTO) {
        return this.angularDataService.updateAmEscalation(params).pipe(
            map(response => response.body)
        );
    }
}

