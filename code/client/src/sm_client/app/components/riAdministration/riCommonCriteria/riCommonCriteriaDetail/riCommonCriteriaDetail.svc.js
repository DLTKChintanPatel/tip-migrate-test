// LINT_TAG 177115669742D5FB40F80E0E632A5A8B5E176A9D5A9449AEE4DE9A26E2213EDC
'use strict';

class riCommonCriteriaDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCommCritDescriptionListsData(request){
        return this.dataService.getCommCritDescriptionListsData(request).then(result => result.data);
    }
    
    getRiCommCritHistory(request){
        return this.dataService.getRiCommCritHistory(request).then(result => result.data);
    }

    getCommCritDescriptionListsData(){
        return this.dataService.getCommCritDescriptionListsData().then(result => result.data);
    }

    getAqlSampleList(request){
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new riCommonCriteriaDetailService( dataService );
    }
}

riCommonCriteriaDetailService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaDetailService;
