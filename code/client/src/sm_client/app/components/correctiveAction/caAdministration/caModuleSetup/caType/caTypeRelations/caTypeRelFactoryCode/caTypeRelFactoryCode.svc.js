// LINT_TAG 16AD3DFD37DB6EC2A429DFFCD827B450275B5EC712BB811E402D629463D1851C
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
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'factoryDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CaTypeRelFactoryCodeService(dataService);
    }
}

CaTypeRelFactoryCodeService.factory.$inject = [ 'dataService' ];
export default CaTypeRelFactoryCodeService;