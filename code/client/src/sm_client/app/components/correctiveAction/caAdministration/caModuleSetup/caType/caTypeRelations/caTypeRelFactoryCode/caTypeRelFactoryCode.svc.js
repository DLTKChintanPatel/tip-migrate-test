// LINT_TAG 3BA383D332A1FCF855DD69ED14754B5EBA3AA03AA00C691AC81E595C0AD4AFA2
'use strict';

class CaTypeRelFactoryCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeFactoryCdRelList(params) {
        return this.dataService.getCaTypeFactoryCdRelList(params).then(result => result.data);
    }

    updateSaveCaTypeFactoryCdRelRecord(params) {
        return this.dataService.updateSaveCaTypeFactoryCdRelRecord(params).then(result => result.data);
    }

    deleteCaTypeFactoryCdRelRecord(params) {
        return this.dataService.deleteCaTypeFactoryCdRelRecord(params).then(result => result.data);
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
        return new CaTypeRelFactoryCodeService(dataService);
    }
}

CaTypeRelFactoryCodeService.factory.$inject = ['dataService'];
export default CaTypeRelFactoryCodeService;