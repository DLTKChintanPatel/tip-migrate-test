// LINT_TAG C0DDA996882B4423587035F2622D0FFEEF67D2FB2D0CD7EEBFC296C043E4AFAC
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { GetCalRecordRequestDTO } from "../../../../common/dataservice/dto/getCalRecordRequestDTO.model";
import { GetCalRecordResponseDTO } from "../../../../common/dataservice/dto/getCalRecordResponseDTO.model";
import { GtCalibStdToolSaveUpdateRequestDTO } from "../../../../common/dataservice/dto/gtCalibStdToolSaveUpdateRequestDTO.model";
import { GtProcCalibPmResultsRequestDTO } from "../../../../common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model";
import { GtProcCalibResultsResponseDTO } from "../../../../common/dataservice/dto/gtProcCalibResultsResponseDTO.model";
import { GtUpdateCaliResultsRequestDTO } from "../../../../common/dataservice/dto/gtUpdateCaliResultsRequestDTO.model";
import { MemoRequestDTO } from "../../../../common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "../../../../common/dataservice/dto/memoResponseDTO.model";
import { SaveLabelDataRequestDTO } from "../../../../common/dataservice/dto/saveLabelDataRequestDTO.model";
import { SaveLabelDataResponseDTO } from "../../../../common/dataservice/dto/saveLabelDataResponseDTO.model";
import { StandardToolUsedHistoryResponseDTO } from "../../../../common/dataservice/dto/standardToolUsedHistoryResponseDTO.model";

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
