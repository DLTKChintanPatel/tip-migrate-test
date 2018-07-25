'use strict';

class specificCriteriaListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getDescriptionListsData(){
        return this.dataService.getDescriptionListsData().then(result => result.data);
    }

    getAqlSampleList(request){
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new specificCriteriaListService( dataService );
    }
}

specificCriteriaListService.factory.$inject = [ 'dataService' ];
export default specificCriteriaListService;
