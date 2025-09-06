'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ProcessCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processCodeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ProcessCodeFormViewService {
    angularDataService: AngularDataService;
    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateProcessCode(params: ProcessCodeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateProcessCode(params).pipe(
            map(response => response.body)
        );
    }
}
