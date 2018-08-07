// LINT_TAG 68887B9B27CD09F0D70B013F3C4B08CE5D895468729CAD44922B6A92CACA746B
'use strict';

class dataSegmentListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCustomElementByPk(params) {
        return this.dataService.getCustomElementByPk(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'label',
                caption: lang.SEGMENT_NAME
            },
            {            
                alignment: 'center',
                dataField: 'elementType',
                caption: lang.SEGMENT_TYPE
            }
        ]
        return columns;
    }

    static factory ( dataService ) {
        return new dataSegmentListService( dataService );
    }
}

dataSegmentListService.factory.$inject = [ 'dataService' ];
export default dataSegmentListService;
