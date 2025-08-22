// LINT_TAG EAA5C61D2A8C5505629D2E4D926B91B6B8853D961B8E70711DFBCC48D6401077
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})

export class ManufacturerQueryService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getManufacturerList(params) {
        return this.angularDataService.getManufacturerListForCodeMaintenance(params).pipe(
            map(response => response.body))
    }
}
