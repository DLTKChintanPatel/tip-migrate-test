// LINT_TAG 35DE9D485EC258E6C56EF3E077855666E5EC329795793E6C1B135C8CCBC9091B
'use strict';

class SampleAdjustListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getColumns(lang) {
        let columns = [
            {
                "alignment":   'center',
                "dataField":   'sampleType',
                "caption":     lang.SAMPLING_TYPE,
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'autoLevel',
                "caption":     lang.AUTOMATIC_LEVEL,
                "allowSearch": false
            },
            {
                "alignment":   'left',
                "dataField":   'autoLevelDesc',
                "caption":     lang.DESCRIPTION,
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'planCode',
                "caption":     lang.SAMPLE_METHOD,
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'inspectionLevel',
                "caption":     lang.INSPECTION_LEVEL,
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'aql',
                "caption":     lang.AQL,
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'autoLevelOrder',
                "caption":     lang.DISPLAY_ORDER,
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'percentQty',
                "caption":     lang.QUANTITY_OR_PERCENT,
                "allowSearch": false
            }
        ];

        return columns;
    }

    static factory ( dataService ) {
        return new SampleAdjustListService( dataService );
    }
}

SampleAdjustListService.factory.$inject = [ 'dataService' ];
export default SampleAdjustListService;