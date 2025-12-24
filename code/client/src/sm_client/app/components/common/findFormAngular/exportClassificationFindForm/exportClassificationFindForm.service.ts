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
