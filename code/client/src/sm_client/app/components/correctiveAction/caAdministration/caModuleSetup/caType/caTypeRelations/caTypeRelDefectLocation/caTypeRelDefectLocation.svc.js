// LINT_TAG FCF4067DAA7DBE5FE97C2E30FE85803018D0D60A033EE8A199F41FC86607B6A9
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
        return new CaTypeRelDefectLocationService(dataService);
    }
}

CaTypeRelDefectLocationService.factory.$inject = [ 'dataService' ];
export default CaTypeRelDefectLocationService;