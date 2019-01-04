'use strict';

class RiDefaultCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiDefaultCriteria(request){
        return this.dataService.getRiDefaultCriteria(request).then(result => result.data);
    }

    getCommCritDescriptionListsData(request){
        return this.dataService.getCommCritDescriptionListsData(request).then(result => result.data);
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
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiDefaultCriteriaService( dataService );
    }
}

RiDefaultCriteriaService.factory.$inject = [ 'dataService' ];
export default RiDefaultCriteriaService;
