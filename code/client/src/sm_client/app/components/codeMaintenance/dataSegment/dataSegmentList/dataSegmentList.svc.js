// LINT_TAG 602ED285D2B1D4B274C55EEAE82F79C18AA1C0DF76C94CB1121B9F901A3C257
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
                    container[0].innerText = segmentType ? segmentType.name : options.data.elementType;
                }
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {            
                alignment: 'center',
                dataField: 'appliesToOperation',
                caption: lang.APPLIES_TO_OPERATION,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToOperation == 'T' || data.appliesToOperation == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'appliesToNc',
                caption: lang.APPLIES_TO_NC_NAME,
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'appliesToRi',
                caption: lang.APPLIES_TO_RI,
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'appliesToIp',
                caption: lang.APPLIES_TO_IP,
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true)? true: false;
                    return cellvalue;
                }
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
