// LINT_TAG FC18A96ACCA0543F77C08C08C4AD920DD7B15BCC71CDE87CA1E9D3F5640EE958
'use strict';

class dataSegmentDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    customElementAuditTrail( params ) {
        return this.dataService.customElementAuditTrail( params ).then( result => result.data );
    }
    
    updateSaveSfeSpcDataEntry (params) {
        return this.dataService.updateSaveSfeSpcDataEntry(params).then(result => result.data);
    }

    getHistoryGridColumns (lang, segmentTypeList) {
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
                dataField: 'revision',
                caption: lang.REVISION
            },
            {            
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.WHO_MODIFIED
            },
            {            
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_MODIFIED,
                dataType : 'date'
            },
            {            
                alignment: 'center',
                dataField: 'numMinValue',
                caption: lang.NUMERIC_MINIMUM_VALUE
            },
            {            
                alignment: 'center',
                dataField: 'numMaxValue',
                caption: lang.NUMERIC_MAXIMUM_VALUE
            },
            {            
                alignment: 'center',
                dataField: 'maxlength',
                caption: lang.FIELD_SIZE
            },
            {            
                alignment: 'center',
                dataField: 'radioGroupOptions',
                caption: lang.RADIO_GROUP_OPTIONS
            },
            {            
                alignment: 'center',
                dataField: 'dropDownOptions',
                caption: lang.DROP_DOWN_OPTIONS
            },
            {            
                alignment: 'center',
                dataField: 'mruCapable',
                caption: lang.MRU_CAPABLE
            },
            {            
                alignment: 'center',
                dataField: 'duration',
                caption: lang.DURATION
            },
            
        ]
        return columns;
    }

    getInvItemNumberGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'inventoryItemNumber',
                caption: lang.INVENTORY_ITEM_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeExpirationDate',
                dataType: 'date',
                caption: lang.EXPIRATION_DATE
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            }
        ];
        return columns;
    }

    getInventoryItemNumberRecords(params){
        return this.dataService.getInventoryItemNumberRecords(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new dataSegmentDetailService( dataService );
    }
}

dataSegmentDetailService.factory.$inject = [ 'dataService' ];
export default dataSegmentDetailService;
