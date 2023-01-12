import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FindFormSkillLevelRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormSkillLevelRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { RoomSetupListRequestDTO } from "src/sm_client/app/common/dataservice/dto/roomSetupListRequestDTO.model";
import { SurveyFollowUpListRequestDTO } from "src/sm_client/app/common/dataservice/dto/surveyFollowUpListRequestDTO.model";
import { TmParametersRequestDTO } from "src/sm_client/app/common/dataservice/dto/tmParametersRequestDTO.model";
import { TrainingMethodListRequestDTO } from "src/sm_client/app/common/dataservice/dto/trainingMethodListRequestDTO.model";

@Injectable({
    providedIn: 'root'
})

export class TmCourseTemplateCourseService {
    constructor(private angularDataService: AngularDataService){}

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(response => response.body)
        );
    }

    getTmParameters(params: TmParametersRequestDTO) {
        return this.angularDataService.getTmParameters(params).pipe(
            map(response => response.body)
        );
    }

    getTmTrainingMethodList(params: TrainingMethodListRequestDTO) {
        return this.angularDataService.getTmTrainingMethodList(params).pipe(
            map(response => response.body)
        );
    }

    getTmRoomSetupList(params: RoomSetupListRequestDTO) {
        return this.angularDataService.getTmRoomSetupList(params).pipe(
            map(response => response.body)
        );
    }

    
    getTmSurveyFollowUpFreqList(params: SurveyFollowUpListRequestDTO) {
        return this.angularDataService.getTmSurveyFollowUpFreqList(params).pipe(
            map(response => response.body)
        );
    }

    findSkillLevelList(params: FindFormSkillLevelRequestDTO) {
        return this.angularDataService.findSkillLevelList(params);
    }
}