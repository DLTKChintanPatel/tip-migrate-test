// LINT_TAG C957505C515D2527389C3D1DC0C8384DBA6CEBB8E6303908C6DFDBE7CD749D3D
'use strict';

class documentViewerQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    retriveDMDocuments(params) {
        return this.dataService.retriveDMDocuments(params);
    }

    getDmViewerBusinessUnitObjList(params) {
        return this.dataService.getDmViewerBusinessUnitObjList(params).then(data=>data);
    }

    getDmTypeList(params) {
        return this.dataService.getDmTypeList(params).then(result => result.data);
    }

    getBusinessUnitListGridColumns(lang) {
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'businessUnit',
                "caption":         lang.BUSINESS_UNIT,
                "allowReordering": false
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnitDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'buIsMasterBu',
                "caption":            lang.MASTER_BUSINESS_UNIT,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.buIsMasterBu == 'T' || data.buIsMasterBu == true) ? true : false;
                    return cellvalue;
                },
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new documentViewerQueryService( dataService );
    }
}

documentViewerQueryService.factory.$inject = [ 'dataService' ];
export default documentViewerQueryService;
