// LINT_TAG 3AD2510A6DEE811EA244CB14849DD81556D086BC5402DBCCC6F2ACB985C65071
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ProcessCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processCodeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ProcessCodeService {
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