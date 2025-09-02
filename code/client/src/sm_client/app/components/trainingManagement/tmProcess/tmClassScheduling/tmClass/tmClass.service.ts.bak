'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { UpdatePersonnelToSkillRecordsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updatePersonnelToSkillRecordsRequestDTO.model';
import { UpdatePersonnelToSkillRecordsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/updatePersonnelToSkillRecordsResponseDTO.model';
import { RoomSetupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/roomSetupListRequestDTO.model';
import { RoomSetupListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/roomSetupListResponseDTO.model';
import { SurveyFollowUpListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/surveyFollowUpListRequestDTO.model';
import { SurveyFollowUpListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/surveyFollowUpListResponseDTO.model';
import { TrainingMethodListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/trainingMethodListRequestDTO.model';
import { TrainingMethodListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/trainingMethodListResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class TmClassService {

    constructor (public angularDataService: AngularDataService) {}

    applyUpdatePersonnelToSkillRelationRecords(params: UpdatePersonnelToSkillRecordsRequestDTO): Observable<UpdatePersonnelToSkillRecordsResponseDTO> {
        return this.angularDataService.applyUpdatePersonnelToSkillRelationRecords(params).pipe(map(response => response.body));
    }

    getTmTrainingMethodList(params: TrainingMethodListRequestDTO): Observable<TrainingMethodListResponseDTO> {
        return this.angularDataService.getTmTrainingMethodList(params).pipe(map(response => response.body));
    }

    getTmRoomSetupList(params: RoomSetupListRequestDTO): Observable<RoomSetupListResponseDTO> {
        return this.angularDataService.getTmRoomSetupList(params).pipe(map(response => response.body));
    }

    getTmSurveyFollowUpFreqList(params: SurveyFollowUpListRequestDTO): Observable<SurveyFollowUpListResponseDTO> {
        return this.angularDataService.getTmSurveyFollowUpFreqList(params).pipe(map(response => response.body));
    }
}