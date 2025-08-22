// LINT_TAG 4ACA7DD2A2AC6B38FD4C1A523B6F20873CD05C80F9D3EA9758A78E38A968F103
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
