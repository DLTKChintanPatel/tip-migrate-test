// LINT_TAG 56DCC2ABC62AD1922EE5DA28898500549BFDAC0521BBC0836A179485B4B65963
'use strict';

class dataSegmentListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCustomElementByPk(params) {
        return this.dataService.getCustomElementByPk(params).then(result => result.data);
    }

    getListGridColumns(lang, segmentTypeList) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'label',
                caption: lang.SEGMENT_NAME
            },
            {            
                alignment: 'center',
                dataField: 'elementType',
                caption: lang.SEGMENT_TYPE,
                cellTemplate: function (container, options) {
                    let segmentType = segmentTypeList.find( x => x.id === options.data.elementType );
                    container[0].innerText = options.data.elementType ? segmentType.name : "";
                }
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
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
