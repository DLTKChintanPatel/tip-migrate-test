'use strict';
import $log from 'hlog';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import NonconformanceTaskLoadRequestDto from '../../../common/dataservice/dataTransferObject/nonconformanceTaskLoadRequestDto';
import NonconformanceTaskSaveRequestDto from '../../../common/dataservice/dataTransferObject/nonconformanceTaskSaveRequestDto';


class NcTaskPlanService {
    constructor(dataService) {
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
    }

    // mtsn, moduleType, rStatus
//request.businessUnit = this.userData.businessUnit;
//request.mtsn = data.mtsn;
//request.masterBusinessUnit = this.userData.masterBusinessUnit;
//request.moduleType = data.moduleType;
//request.rStatus = data.rStatus;

    getMemoText(memoRequestDto) {
        return this.dataService.getMemo(memoRequestDto)
            .then(result => { return result.data });
    }
    getNonconformanceTask(nonconformCloseResponseDto) {
        //The view will call the server task plan method using the current logged in users'
        //"loginID" (jpc) and
        //"businessUnit" ('DEM')
        //"ncsn" (12225)

        const request = new NonconformanceTaskLoadRequestDto();
        //const userData = this.dataService.getUser().getUserData();

        request.businessUnit = this.userData.businessUnit;
        request.loginId = this.userData.loginId;
        request.masterBusinessUnit = this.userData.masterBusinessUnit;;
        request.ncsn = nonconformCloseResponseDto.data.ncsn;

        return this.dataService.nonconformanceTaskLoad(request)
            .then(nonconformanceTaskLoadResponseDto => {
                return nonconformanceTaskLoadResponseDto.data;
            });
    }
    setNonconformanceTask(taskPlanDto, resultsText, originalResultsText) {
        const request = new NonconformanceTaskSaveRequestDto();

        request.businessUnit = this.userData.businessUnit;
        request.completedBy = taskPlanDto.completedBy;
        request.inspectComplete = taskPlanDto.inspectComplete;
        request.inspectedBy = this.userData.loginId;
        request.isResultTextRevised = originalResultsText !== resultsText ? 'T' : 'F';
        request.ncsn = taskPlanDto.ncsn;
        request.ncTaskPlanPk = taskPlanDto.ncTaskPlanPk;
        request.resultsText = resultsText;
        request.taskComplete = taskPlanDto.taskComplete;
        request.tpsn = taskPlanDto.tpsn;
        request.updateDateCompleted = taskPlanDto.updateDateCompleted || false;
        request.updateDateInspected = taskPlanDto.updateDateInspected || false;
        $log.info("setNonconformanceTask: request", request);

        // TODO send a resolved defer if we don't need to save
        //if (request.isResultTextRevised === 'F' && !request.updateDateCompleted && !request.updateDateInspected) {
        //    $log.warn('nothing has changed. no save required.');
        //    return null;
        //}

        return this.dataService.nonconformanceTaskSave(request)
            .then(response => {
                $log.info("setNonconformanceTask: response", response);
                return response.data;
            });
    }
    static factory (dataService) {
        return new NcTaskPlanService(dataService);
    }
}

//NcTaskPlanService.factory.$inject = ['dataService'];

export default NcTaskPlanService;
