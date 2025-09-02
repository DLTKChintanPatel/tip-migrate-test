'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ChangeDispositionUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/changeDispositionUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class ChangeDispositionFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateChangeDisposition(params: ChangeDispositionUpdateRequestDTO) {
        return this.angularDataService.saveUpdateChangeDisposition(params);
            .pipe(map(response => response.body));
    }
}

