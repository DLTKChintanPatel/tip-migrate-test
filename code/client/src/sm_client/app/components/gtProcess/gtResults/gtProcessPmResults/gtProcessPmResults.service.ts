// LINT_TAG 49D9CB24B950323F5EA49247D554E1AEEBF821D19F306C0D0A49A955A79B5419
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GtCalResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultRequestDTO.model";
import { GtCalResultResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultResponseDTO.model";
import { GtCalibStdToolSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalibStdToolSaveUpdateRequestDTO.model";
import { GtPrevMaintSchedulingResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtPrevMaintSchedulingResponseDTO.model";
import { GtProcCalibPmResultsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model";
import { GtProcCalibResultsResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtProcCalibResultsResponseDTO.model";
import { GtUpdateCaliResultsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtUpdateCaliResultsRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { StandardToolUsedHistoryResponseDTO } from "src/sm_client/app/common/dataservice/dto/standardToolUsedHistoryResponseDTO.model";
import { StandardToolUsedResponseList } from "src/sm_client/app/common/dataservice/dto/standardToolUsedResponseList.model";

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

    getGtStdToolsUsedHistoryList(request: GtProcCalibPmResultsRequestDTO): Observable<StandardToolUsedHistoryResponseDTO> {
        return this.angularDataService.getGtStdToolsUsedHistoryList(request)
            .pipe(map(response => response.body));
    }

    getMemoText(request: MemoRequestDTO, hideLoadPanal?: boolean): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(request, hideLoadPanal)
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
