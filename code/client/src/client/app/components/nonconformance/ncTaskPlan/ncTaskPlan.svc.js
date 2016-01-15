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
    getMemoText(data) {
        const request = new MemoRequestDto();

        request.businessUnit = this.userData.businessUnit;
        request.mtsn = data.mtsn;
        request.masterBusinessUnit = this.userData.masterBusinessUnit;
        request.moduleType = data.moduleType;
        request.rStatus = data.rStatus;

        return this.dataService.getMemo(request)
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
    setNonconformanceTask(data) {
        debugger;
        //assignTo: "psa"
        //attachGrpResult: 0
        //attachGrpTaskPlan: 0
        //businessUnit: "jmw"
        //completedBy: "lmh"
        //dateActionDue: 1330495200000
        //dateCompleted: 1328725087000
        //dateExtended: null
        //dateInspected: null
        //disLongDesc: "RP3"
        //disposition: "RP3"
        //escsn: 573
        //inspectComplete: "F"
        //inspectCompleteBool: false
        //inspectedBy: null
        //isResultTextRevised: "F"
        //message: null
        //ncLetter: "A"
        //ncTaskPlanPk: 359
        //ncsn: 12225
        //preventPriorTaskEditSeq: "W"
        //resultsText: ""
        //skillLevel: null
        //taskCode: "INSPECT_GE"
        //taskComplete: "T"
        //taskCompleteBool: true
        //taskDesc: null
        //taskPlanMtsn: 5936
        //taskPlanType: "T"
        //taskSequence: 1
        //tpsn: 420
        //updateDateCompleted: false
        //updateDateInspected: false


        const request = new NonconformanceTaskSaveRequestDto();

        request.businessUnit = data.businessUnit;
        request.completedBy = data.completedBy;
        request.inspectComplete = data.inspectComplete;
        request.inspectedBy = data.inspectedBy;
        request.isResultTextRevised = data.resultsTextOriginal !== data.resultsText;
        request.ncsn = data.ncsn;
        request.ncTaskPlanPk = data.ncTaskPlanPk;
        request.resultsText = data.resultsText;
        //request.revision = data.revision + 1; // TODO not in data
        request.taskComplete = data.taskComplete;
        request.tpsn = data.tpsn;
        request.updateDateCompleted = data.updateDateCompleted;
        request.updateDateInspected = data.updateDateInspected;

        return this.dataService.nonconformanceTaskSave(request)
            .then(response => {
                debugger;
            });
    }
    static factory (dataService) {
        return new NcTaskPlanService(dataService);
    }
}

//NcTaskPlanService.factory.$inject = ['dataService'];

export default NcTaskPlanService;
