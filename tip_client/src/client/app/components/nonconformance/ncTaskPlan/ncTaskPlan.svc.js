'use strict';
import $log from '../../../../hiram-logger.js';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import NonconformanceTaskLoadRequestDto from '../../../common/dataservice/dataTransferObject/nonconformanceTaskLoadRequestDto';
import NonconformanceTaskSaveRequestDto from '../../../common/dataservice/dataTransferObject/nonconformanceTaskSaveRequestDto';
import NonconformanceGetRequestDto from '../../../common/dataservice/dataTransferObject/NonconformanceGetRequestDto';
import lodash from 'lodash';

class NcTaskPlanService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.$q = $q;
        this.allowEditKeyTaskData = null;
        this.ncStatus = null;
    }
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
    getNonconformanceTask(nonconformCloseResponseDto, ncLetter, ncLineNumber) {
        const request = new NonconformanceTaskLoadRequestDto();

        request.businessUnit = this.userData.businessUnit;
        request.loginId = this.userData.loginId;
        request.masterBusinessUnit = this.userData.masterBusinessUnit;;
        request.ncsn = nonconformCloseResponseDto.ncsn;
        if (nonconformCloseResponseDto.ncType.consolidateTaskPlan == "F"){
            request.ncLetter = ncLetter;
            request.ncLineNumber = ncLineNumber;
        }

        this.allowEditKeyTaskData = nonconformCloseResponseDto.allowEditKeyTaskData;
        this.ncStatus = nonconformCloseResponseDto.ncStatus;

        return this.dataService.nonconformanceTaskLoad(request)
            .then(nonconformanceTaskLoadResponseDto => {
                for (let i = 0; i < nonconformanceTaskLoadResponseDto.data.taskPlanData.length; i++) {
                    const taskPlan = nonconformanceTaskLoadResponseDto.data.taskPlanData[i];
                    //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
                    taskPlan.taskCompleteBool = (taskPlan.taskComplete === 'T' ? true : false);
                    taskPlan.taskCompleteOriginal = taskPlan.taskComplete;
                    taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType);

                    taskPlan.inspectCompleteBool = (taskPlan.inspectComplete === 'T' ? true : false);
                    taskPlan.inspectCompleteOriginal = taskPlan.inspectComplete;
                    taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType);

                    //taskPlan.resultsTextOriginal = taskPlan.resultsText;
                }
                return nonconformanceTaskLoadResponseDto.data;
            });
    }
    isTaskCompleteEditable(taskPlanType) {
        if (this.allowEditKeyTaskData.toLowerCase() === 't' || this.ncStatus.toLowerCase() === 'wcl') {
            switch (taskPlanType.toLowerCase()) {
            case 't':
                return true;
            case 'i':
                return false;
            case 'b':
                return true;
            default:
                $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                return false;
            }
        } else {
            return false;
        }
    }
    isInspectionCompleteEditable(taskPlanType) {
        if (this.allowEditKeyTaskData.toLowerCase() === 't' || this.ncStatus.toLowerCase() === 'wcl') {
            switch (taskPlanType.toLowerCase()) {
            case 't':
                return false;
            case 'i':
                return true;
            case 'b':
                return true;
            default:
                $log.error('isInspectionCompleteEditable - invalid case: ', taskPlanType);
                return false;
            }
        } else {
            return false;
        }
    }
    setNonconformanceTask(taskPlanDto, resultsText, originalResultsText, cleanup) {
        $log.info('NcTaskPlanService::setNonconformanceTask [taskPlanDto, resultsText, originalResultsText]', [taskPlanDto, resultsText, originalResultsText]);

        const request = new NonconformanceTaskSaveRequestDto();

        request.businessUnit = this.userData.businessUnit;
        request.inspectComplete = taskPlanDto.inspectComplete;
        request.isResultTextRevised = originalResultsText !== resultsText ? 'T' : 'F';
        request.ncsn = taskPlanDto.ncsn;
        request.ncTaskPlanPk = taskPlanDto.ncTaskPlanPk;
        
        request.attachGrpResult = taskPlanDto.attachGrpResult;

        request.resultsText = resultsText;
        request.taskComplete = taskPlanDto.taskComplete;
        request.tpsn = taskPlanDto.tpsn;
        request.taskDesc = taskPlanDto.taskDesc;
        request.taskSequence = taskPlanDto.taskSequence;
        request.assignTo = taskPlanDto.assignTo;
        request.dateActionDue = this.dateToFrmtDate(taskPlanDto.dateActionDue);

        // TODO the server should clear the date if the datecompleted or the inspectioncompleted
        // changes from true to false but it can't do that right now so the client code doesn't
        // reflect that ability

        request.completedBy = taskPlanDto.completedBy;
        // TASK COMPLETE
        // it's true, editable and has changed
        //mwi 4/11/2016 32251 - added modifyDateCompleted.  If we didn't update the field, but it is checked,
        //we don't want to modify the saved date.  
        if (taskPlanDto.taskCompleteBool
            && taskPlanDto.taskCompleteIsEditable
            && taskPlanDto.taskCompleteOriginal !== taskPlanDto.taskComplete) {
            request.updateDateCompleted = true;
            request.modifyDateCompleted = true;
        } else {
            if(taskPlanDto.taskCompleteBool || !taskPlanDto.taskCompleteIsEditable){
                request.modifyDateCompleted = false
            }else{
                request.modifyDateCompleted = true;
            }
            request.updateDateCompleted = false;
        }

        request.inspectedBy = taskPlanDto.inspectedBy;
        // INSPECT Complete
        // it's true, editable and has changed
        //mwi 4/11/2016 32251 - added modifyDateInspected.  If we didn't update the field, but it is checked,
        //we don't want to modify the saved date.
        if (taskPlanDto.inspectCompleteBool
            && taskPlanDto.inspectCompleteIsEditable
            && taskPlanDto.inspectCompleteOriginal !== taskPlanDto.inspectComplete) {
            request.updateDateInspected = true;
            request.modifyDateInspected = true;
        } else {
            if(taskPlanDto.inspectCompleteBool || !taskPlanDto.inspectCompleteIsEditable){
                request.modifyDateInspected = false;
            }else{
                request.modifyDateInspected = true;
            }
            request.updateDateInspected = false;
        }
        request.loginId = this.userData.loginId;
        $log.info('setNonconformanceTask: request', request);
        return this.dataService.nonconformanceTaskSave(request, cleanup)
            .then(response => {

                // TODO do some error checking
                if (response.data.message) {
                    $log.error('Error in setNonconformanceTask: response', response);
                } else {
                    $log.info('setNonconformanceTask: response', response);
                }
                return response.data;
            }, error => {});
    }

    isTaskPlanComplete(gridDataSourceConfiguration, isAutoCloseAfterTaskPlan, nonconformCloseResponseDto) {
        $log.info('NcTaskPlanController::isTaskPlanComplete');
        var deferred = this.$q.defer();
        //If autoCloseAfterTaskPlan = 'T'
        if (isAutoCloseAfterTaskPlan) {
            $log.info('isTaskPlanComplete: AutoCloseAfterTaskPlan');
            if (nonconformCloseResponseDto.ncType.consolidateTaskPlan == "T"){
                //then determine if the Task Plan is complete.
                //  Loop through all the Task Plan rows and evaulate each row that
                //      if (taskPlanType = 'T' or taskPlanType = 'B') then taskComplete = 'T' and
                //      if (taskPlanType = 'I' or taskPlanType = 'B') then inspectComplete = 'T'.
                //If all rows pass this condition then the Task Plan is complete.
                // return back to the calling form (NC Closure screen) that the Task Plan is complete. �(i.e. taskPlanComplete = true).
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
                deferred.resolve(val);    
            }else{
                this.dataService.nonconformanceCheckTaskIsComplete(nonconformCloseResponseDto.ncsn).then(response => {
                    deferred.resolve(response.data);
                    $log.info('is the task plan complete?', response.data);
                });    
            }
        } else {
            $log.info('isTaskPlanComplete: Do not AutoCloseAfterTaskPlan');
            deferred.resolve(false);    
        }
        return deferred.promise;
    }

    unlock(nonconformCloseResponseDto) {
        const request = new NonconformanceGetRequestDto();
        request.ncsn = nonconformCloseResponseDto.ncsn;
        request.ncnumber = nonconformCloseResponseDto.ncnumber;  //Not needed.
        request.loginId = this.userData.loginId;
        request.businessUnit = this.userData.businessUnit;
        $log.info('nonconformanceUnlock request', request);
        return this.dataService.nonconformanceUnlock(request);
    } 
    
    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' + year);
            return frmtDate;
        } else {
            return null;
        }
    }
    
    static factory (dataService, $q) {
        return new NcTaskPlanService(dataService, $q);
    }
}

//NcTaskPlanService.factory.$inject = ['dataService'];

export default NcTaskPlanService;
