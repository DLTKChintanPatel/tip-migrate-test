'use strict';
import $log from 'hlog';
import MemoRequestDto from '../../../common/dataservice/dataTransferObject/memoRequestDto'
import NonconformanceTaskLoadRequestDto from '../../../common/dataservice/dataTransferObject/nonconformanceTaskLoadRequestDto';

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
        $log.error('need to implement setNonconformanceTask');

        //const url = REST.get(this).getUrl() + '/saveNonconformanceTask';
        //return HTTP.get(this).put(url, data).then(result => result.data);
    }
    static factory (dataService) {
        return new NcTaskPlanService(dataService);
    }
}

//NcTaskPlanService.factory.$inject = ['dataService'];

export default NcTaskPlanService;
