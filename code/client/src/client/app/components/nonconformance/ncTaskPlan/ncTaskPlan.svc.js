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
    getMemoText(mtsn) {
        const memoRequestDto = new MemoRequestDto();
        memoRequestDto.businessUnit = this.userData.businessUnit;
        memoRequestDto.masterBusinessUnit = this.userData.masterBusinessUnit;
        memoRequestDto.moduleType = 'NC';
        memoRequestDto.mtsn = mtsn;
        memoRequestDto.rStatus = 'A';
        return this.dataService.getMemo(memoRequestDto)
            .then(result => { return result.data });
    }

    //getMemoText(memoRequestDto) {

    //    return this.dataService.getMemo(memoRequestDto)
    //        .then(result => { return result.data });
    //}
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
        request.ncsn = nonconformCloseResponseDto.ncsn;

        return this.dataService.nonconformanceTaskLoad(request)
            .then(nonconformanceTaskLoadResponseDto => {
                return nonconformanceTaskLoadResponseDto.data;
            });
    }
    setNonconformanceTask(taskPlanDto, resultsText, originalResultsText) {
        $log.info('NcTaskPlanService::setNonconformanceTask [taskPlanDto, resultsText, originalResultsText]', [taskPlanDto, resultsText, originalResultsText]);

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

        //request.updateDateCompleted = taskPlanDto.inspectComplete !== taskPlanDto.inspectCompleteOriginal;
        //request.updateDateInspected = taskPlanDto.updateDateInspected !== taskPlanDto.updateDateInspectedOriginal;

        if (request.taskComplete) {
            request.updateDateCompleted = true;
        }
        if (request.inspectComplete) {
            request.updateDateInspected = true;
        }

        $log.info('setNonconformanceTask: request', request);

        return this.dataService.nonconformanceTaskSave(request)
            .then(response => {

                // TODO do some error checking
                if (response.data.message) {
                    $log.error('Error in setNonconformanceTask: response', response);
                } else {
                    $log.info('setNonconformanceTask: response', response);
                }
                return response.data;
            });
    }
    isTaskPlanComplete(gridDataSourceConfiguration) {
        $log.info('NcTaskPlanController::isTaskPlanComplete');
        //If autoCloseAfterTaskPlan = 'T'
        if (this.isAutoCloseAfterTaskPlan) {
            $log.info('AutoCloseAfterTaskPlan');
            //then determine if the Task Plan is complete.
            //  Loop through all the Task Plan rows and evaulate each row that
            //      if (taskPlanType = 'T' or taskPlanType = 'B') then taskComplete = 'T' and
            //      if (taskPlanType = 'I' or taskPlanType = 'B') then inspectComplete = 'T'.
            //If all rows pass this condition then the Task Plan is complete.
            // return back to the calling form (NC Closure screen) that the Task Plan is complete.  (i.e. taskPlanComplete = true).


            // If any of the task plans and inspections are not checked then the task plan is not complete
            // https://lodash.com/docs#every
            // Checks if predicate returns truthy for all elements of collection.
            // Iteration is stopped once predicate returns falsey. The predicate is invoked with three arguments: (value, index|key, collection).
            const val = lodash.every(gridDataSourceConfiguration,
                function(value, key, collection) {
                    const taskPlanType = value.taskPlanType.toLowerCase();
                    const isTaskComplete = (taskPlanType === 't' || taskPlanType === 'b') ? value.taskCompleteBool : true;
                    const isInspectionComplete = (taskPlanType === 'i' || taskPlanType === 'b') ? value.inspectCompleteBool : true;
                    return (isTaskComplete && isInspectionComplete);
                });
            $log.info('is the task plan complete?', val);
            return val;
        } else {
            $log.info('Do not AutoCloseAfterTaskPlan');
            return null;
        }
    }
    static factory (dataService, $q) {
        return new NcTaskPlanService(dataService, $q);
    }
}

//NcTaskPlanService.factory.$inject = ['dataService'];

export default NcTaskPlanService;
