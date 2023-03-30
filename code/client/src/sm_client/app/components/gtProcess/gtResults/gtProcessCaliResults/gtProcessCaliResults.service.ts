// LINT_TAG C0DDA996882B4423587035F2622D0FFEEF67D2FB2D0CD7EEBFC296C043E4AFAC
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetCalRecordRequestDTO } from "src/sm_client/app/common/dataservice/dto/getCalRecordRequestDTO.model";
import { GetCalRecordResponseDTO } from "src/sm_client/app/common/dataservice/dto/getCalRecordResponseDTO.model";
import { GtCalibStdToolSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalibStdToolSaveUpdateRequestDTO.model";
import { GtCalResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultRequestDTO.model";
import { GtCalResultResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultResponseDTO.model";
import { GtProcCalibPmResultsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model";
import { GtProcCalibResultsResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtProcCalibResultsResponseDTO.model";
import { GtUpdateCaliResultsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtUpdateCaliResultsRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { SaveGtIssuedToUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveGtIssuedToUpdateRequestDTO.model";
import { SaveGtIssuedToUpdateResponseDTO } from "src/sm_client/app/common/dataservice/dto/saveGtIssuedToUpdateResponseDTO.model";
import { SaveLabelDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model";
import { SaveLabelDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/saveLabelDataResponseDTO.model";
import { StandardToolUsedHistoryResponseDTO } from "src/sm_client/app/common/dataservice/dto/standardToolUsedHistoryResponseDTO.model";
import { StandardToolUsedResponseList } from "src/sm_client/app/common/dataservice/dto/standardToolUsedResponseList.model";

@Injectable({
    providedIn: 'root',
})

export class GtProcessCaliResultsService {
    constructor(private angularDataService: AngularDataService) {

    }

    getGtCalibrationRecord(request: GtProcCalibPmResultsRequestDTO): Observable<GtProcCalibResultsResponseDTO> {
        return this.angularDataService.getGtCalibrationRecord(request)
            .pipe(map(response => response.body));
    }

    getGtCalResultList(request: GtCalResultRequestDTO): Observable<GtCalResultResponseDTO> {
        return this.angularDataService.getGtCalResultList(request)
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

    getMemoText(request: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(request)
            .pipe(map(response => response.body));
    }

    saveUpdateDeleteCalibStdTools(request: GtCalibStdToolSaveUpdateRequestDTO): Observable<GtCalibStdToolSaveUpdateRequestDTO> {
        return this.angularDataService.saveUpdateDeleteCalibStdTools(request)
            .pipe(map(response => response.body));
    }

    updateGtCalibResultRecord(request: GtUpdateCaliResultsRequestDTO): Observable<GtProcCalibResultsResponseDTO> {
        return this.angularDataService.updateGtCalibResultRecord(request)
            .pipe(map(response => response.body));
    }

    getCalRecord(request: GetCalRecordRequestDTO): Observable<GetCalRecordResponseDTO> {
        return this.angularDataService.getCalRecord(request)
            .pipe(map(response => response.body));
    }

    saveLabelData(request: SaveLabelDataRequestDTO): Observable<SaveLabelDataResponseDTO> {
        return this.angularDataService.saveLabelData(request)
            .pipe(map(response => response.body));
    }
}
