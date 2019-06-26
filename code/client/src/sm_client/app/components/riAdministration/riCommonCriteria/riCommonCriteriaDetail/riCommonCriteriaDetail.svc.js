// LINT_TAG 73A9BE0CD6A4E678EA10C4DF5108F61D2C47D021870BCF6FFD735C41006705A9
'use strict';

class riCommonCriteriaDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiCommCritHistory(request) {
        return this.dataService.getRiCommCritHistory(request).then(result => result.data);
    }

    getCommCritDescriptionListsData() {
        return this.dataService.getCommCritDescriptionListsData().then(result => result.data);
    }

    getAqlSampleList(request) {
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new riCommonCriteriaDetailService( dataService );
    }

    getrequiredToolsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang.ASSET_TYPE
            } ];
        return columns;
    }

    getRequiredToolsGridList(params) {
        return this.dataService.getRiCriteriaReqToolList(params).then(result => result.data);
    }
}

riCommonCriteriaDetailService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaDetailService;
