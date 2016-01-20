'use strict';
import $log from 'hlog';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import NonconformanceTaskLoadRequestDto from '../../../common/dataservice/dataTransferObject/nonconformanceTaskLoadRequestDto';
import NonconformanceTaskSaveRequestDto from '../../../common/dataservice/dataTransferObject/nonconformanceTaskSaveRequestDto';


class NcTaskPlanService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.$q = $q;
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
        $log.info('setNonconformanceTask: request', request);

        return this.dataService.nonconformanceTaskSave(request)
            .then(response => {
                // TODO do some error checking
                if (response.data.message) {
                    $log.error('Error in setNonconformanceTask: response', response);
                }else{
                    $log.info('setNonconformanceTask: response', response);
                }
                return response.data;
            });
    }
    static factory (dataService, $q) {
        return new NcTaskPlanService(dataService, $q);
    }
}

//NcTaskPlanService.factory.$inject = ['dataService'];

export default NcTaskPlanService;
