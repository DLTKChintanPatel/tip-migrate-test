// LINT_TAG 4B680A88C88EBA8191BCD5DDA0E924C406F8D3FB92346FA7C1E3CCA5F9642F7E
'use strict';

class AssetFamilyListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang.ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamilyDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'datetime'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new AssetFamilyListService(dataService);
    }
}

AssetFamilyListService.factory.$inject = [ 'dataService' ];

export default AssetFamilyListService;
