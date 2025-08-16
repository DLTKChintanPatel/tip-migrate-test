// LINT_TAG 49D9CB24B950323F5EA49247D554E1AEEBF821D19F306C0D0A49A955A79B5419
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { GtCalResultRequestDTO } from "../../../../common/dataservice/dto/gtCalResultRequestDTO.model";
import { GtCalResultResponseDTO } from "../../../../common/dataservice/dto/gtCalResultResponseDTO.model";
import { GtCalibStdToolSaveUpdateRequestDTO } from "../../../../common/dataservice/dto/gtCalibStdToolSaveUpdateRequestDTO.model";
import { GtPrevMaintSchedulingResponseDTO } from "../../../../common/dataservice/dto/gtPrevMaintSchedulingResponseDTO.model";
import { GtProcCalibPmResultsRequestDTO } from "../../../../common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model";
import { GtProcCalibResultsResponseDTO } from "../../../../common/dataservice/dto/gtProcCalibResultsResponseDTO.model";
import { GtUpdateCaliResultsRequestDTO } from "../../../../common/dataservice/dto/gtUpdateCaliResultsRequestDTO.model";
import { MemoRequestDTO } from "../../../../common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "../../../../common/dataservice/dto/memoResponseDTO.model";
import { StandardToolUsedResponseList } from "../../../../common/dataservice/dto/standardToolUsedResponseList.model";

@Injectable({
    providedIn: 'root',
})

export class GtProcessPmResultsService {
    constructor(private angularDataService: AngularDataService) {

    }

    getGtCalibrationRecord(request: GtProcCalibPmResultsRequestDTO): Observable<GtProcCalibResultsResponseDTO> {
        return this.angularDataService.getGtCalibrationRecord(request)
            .pipe(map(response => response.body));
    }

    getGtStdToolsUsed(request: GtProcCalibPmResultsRequestDTO): Observable<StandardToolUsedResponseList> {
        return this.angularDataService.getGtStdToolsUsed(request)
            .pipe(map(response => response.body));
    }

    saveUpdateDeleteCalibStdTools(request: GtCalibStdToolSaveUpdateRequestDTO): Observable<GtCalibStdToolSaveUpdateRequestDTO> {
        return this.angularDataService.saveUpdateDeleteCalibStdTools(request)
            .pipe(map(response => response.body));
    }

    getGtPmSchedulingList(request: GtProcCalibPmResultsRequestDTO): Observable<GtPrevMaintSchedulingResponseDTO> {
        return this.angularDataService.getGtPmSchedulingList(request)
            .pipe(map(response => response.body));
    }

    getGtCalResultList(request: GtCalResultRequestDTO): Observable<GtCalResultResponseDTO> {
        return this.angularDataService.getGtCalResultList(request)
            .pipe(map(response => response.body));
    }

    updateGtCalibResultRecord(request: GtUpdateCaliResultsRequestDTO): Observable<GtProcCalibResultsResponseDTO> {
        return this.angularDataService.updateGtCalibResultRecord(request)
            .pipe(map(response => response.body));
    }
}
