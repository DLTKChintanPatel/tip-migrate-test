// LINT_TAG 652B98F9C6C73329AB6F03B3906271F21DCD073D483600CC45669426BAE6800C
'use strict';

class RskTypeRelFactoryCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeFactoryCdRelList(params) {
        return this.dataService.getRskTypeFactoryCdRelList(params).then(result => result.data);
    }

    updateSaveRskTypeFactoryCdRelRecord(params) {
        return this.dataService.updateSaveRskTypeFactoryCdRelRecord(params).then(result => result.data);
    }

    deleteRskTypeFactoryCdRelRecord(params) {
        return this.dataService.deleteRskTypeFactoryCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'factoryDesc',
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
        return new RskTypeRelFactoryCodeService(dataService);
    }
}

RskTypeRelFactoryCodeService.factory.$inject = ['dataService'];
export default RskTypeRelFactoryCodeService;