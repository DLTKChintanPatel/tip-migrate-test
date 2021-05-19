// LINT_TAG 80ECE57CA01D7D68866515166FD803D92ED69BF05B76B14CC0C78AD7122D8472
'use strict';

class RskTypeRelDefectLocationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeDefectLocRelList(params) {
        return this.dataService.getRskTypeDefectLocRelList(params).then(result => result.data);
    }

    updateSaveRskTypeDefectLocRelRecord(params) {
        return this.dataService.updateSaveRskTypeDefectLocRelRecord(params).then(result => result.data);
    }

    deleteRskTypeDefectLocRelRecord(params) {
        return this.dataService.deleteRskTypeDefectLocRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'defectLocation',
                caption: lang.DEFECT_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'defectLocDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new RskTypeRelDefectLocationService(dataService);
    }
}

RskTypeRelDefectLocationService.factory.$inject = ['dataService'];
export default RskTypeRelDefectLocationService;