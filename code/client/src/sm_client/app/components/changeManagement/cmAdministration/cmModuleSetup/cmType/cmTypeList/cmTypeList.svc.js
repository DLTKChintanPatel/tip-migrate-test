// LINT_TAG 7A6A26460A0047750624E786E091DF4C72D6FB3418EA86BB0EA9C8AF9FB5CC5
'use strict';

class CmTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCmTypeList(params) {
        return this.dataService.getCmTypeList(params).then(result => result.data);
    }

    getCmTypeListCurrentGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CmTypeListService(dataService);
    }
}

CmTypeListService.factory.$inject = [ 'dataService' ];

export default CmTypeListService;