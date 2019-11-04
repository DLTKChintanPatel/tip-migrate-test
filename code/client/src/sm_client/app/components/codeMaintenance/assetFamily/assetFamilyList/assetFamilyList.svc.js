// LINT_TAG 52900C68AA58940422FC44B4FD1C9E5D64933FDC07BE0A4F25742700E29DB34A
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
                "dataField": 'dateModifiedValue',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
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
