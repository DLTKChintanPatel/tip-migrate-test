// LINT_TAG 6F5D4F4AD5DBA2576BD5CDAC399ACDDFF602E10AAECC6651DA8452548C9DC3B2
'use strict';

import { Injectable } from "@angular/core";
import { over } from "lodash";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { ExportTypeListResponseDTO } from "src/sm_client/app/common/dataservice/dto/exportTypeListResponseDTO.model";
import { VersionInfoResponse } from "src/sm_client/app/common/dataservice/dto/versionInfoResponse.model";

@Injectable({
    providedIn: 'root',
})

export class ImportExportBuSettingsService {
    constructor ( private angularDataService: AngularDataService ) {

    }

    getVersionInfo(): Observable<VersionInfoResponse> {
        return this.angularDataService.getVersionInfo()
            .pipe(map(response => response.body));
    }

    getExportTypeLists(params: BaseRequestDTO): Observable<ExportTypeListResponseDTO> {
        return this.angularDataService.getExportTypeLists(params)
            .pipe(map(response => response.body));
    }

    importBuSettings(file: any, overwriteSettings: boolean, businessUnit: string): Observable<BaseDTO> {
        return this.angularDataService.importBuSettings(file, overwriteSettings, businessUnit)
            .pipe(map(response => response.body));
    }
}
