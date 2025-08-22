// LINT_TAG 2A138B6B68EAE3FB1702182A9FFD4E03363D7BCED7653DAAAAF002EA63F967F5
'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {AcExportClassificationRequestDTO} from "src/sm_client/app/common/dataservice/dto/acExportClassificationRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ExportClassificationFindFormService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getExportClassificationForCodeMaintenance(params: AcExportClassificationRequestDTO) {
        return this.angularDataService.getExportClassificationForCodeMaintenance(params).pipe(
            map(response => response.body));
    }
}
