'use strict';

import {Injectable} from "@angular/core";
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {AcExportClassificationSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/acExportClassificationSaveRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ExportClassificationService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateDeleteOrReactivateExportClassificationRecord(params: AcExportClassificationSaveRequestDTO) {
        return this.angularDataService.saveOrUpdateExportClassificationForCodeMaintenance(params).pipe(
            map(response => response.body));
    }
}
