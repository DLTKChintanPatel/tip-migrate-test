// LINT_TAG 1FCBFD7FAA0AF2BDCEEAA9CB482D6B7EA5D8D740480B0F41D670F495E2EFDFB7
'use strict';

class riPriorityByInspectionDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityByInspList( params ) {
        return this.dataService.getRiPriorityByInspList( params ).then( result => result.data );
    }

    updateRiPriority( params ) {
        return this.dataService.updateRiPriority( params ).then( result => result.data );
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
                caption: lang.DATE_MODIFIED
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

    static factory ( dataService ) {
        return new riPriorityByInspectionDetailService( dataService );
    }
}

riPriorityByInspectionDetailService.factory.$inject = [ 'dataService' ];
export default riPriorityByInspectionDetailService;
