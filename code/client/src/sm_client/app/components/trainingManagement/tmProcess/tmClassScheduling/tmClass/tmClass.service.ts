'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { UpdatePersonnelToSkillRecordsRequestDTO } from '../../../../../common/dataservice/dto/updatePersonnelToSkillRecordsRequestDTO.model';
import { UpdatePersonnelToSkillRecordsResponseDTO } from '../../../../../common/dataservice/dto/updatePersonnelToSkillRecordsResponseDTO.model';
import { RoomSetupListRequestDTO } from '../../../../../common/dataservice/dto/roomSetupListRequestDTO.model';
import { RoomSetupListResponseDTO } from '../../../../../common/dataservice/dto/roomSetupListResponseDTO.model';
import { SurveyFollowUpListRequestDTO } from '../../../../../common/dataservice/dto/surveyFollowUpListRequestDTO.model';
import { SurveyFollowUpListResponseDTO } from '../../../../../common/dataservice/dto/surveyFollowUpListResponseDTO.model';
import { TrainingMethodListRequestDTO } from '../../../../../common/dataservice/dto/trainingMethodListRequestDTO.model';
import { TrainingMethodListResponseDTO } from '../../../../../common/dataservice/dto/trainingMethodListResponseDTO.model';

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