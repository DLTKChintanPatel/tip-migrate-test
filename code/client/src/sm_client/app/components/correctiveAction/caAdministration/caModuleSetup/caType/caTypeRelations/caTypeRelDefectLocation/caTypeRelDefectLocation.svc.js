// LINT_TAG 5ED83DBECA89BA2A5024A23E190451269492342C070D655BDB9479649EC1987B
'use strict';

class CaTypeRelDefectLocationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeDefectLocRelList(params) {
        return this.dataService.getCaTypeDefectLocRelList(params).then(result => result.data);
    }

    updateSaveCaTypeDefectLocRelRecord(params) {
        return this.dataService.updateSaveCaTypeDefectLocRelRecord(params).then(result => result.data);
    }

    deleteCaTypeDefectLocRelRecord(params) {
        return this.dataService.deleteCaTypeDefectLocRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION
            },
            {
                "alignment":    'center',
                "dataField":    'defectLocDesc',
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
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CaTypeRelDefectLocationService(dataService);
    }
}

CaTypeRelDefectLocationService.factory.$inject = [ 'dataService' ];
export default CaTypeRelDefectLocationService;