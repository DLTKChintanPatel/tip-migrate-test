// LINT_TAG 1BD630D52A55C66A2729E09335F13A3D15F5D9F004726DFC14CE32EB70E042B6
'use strict';

class SampleAdjustListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'sampleType',
                "caption":   lang.SAMPLING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'autoLevel',
                "caption":   lang.AUTOMATIC_LEVEL
            },
            {
                "alignment": 'left',
                "dataField": 'autoLevelDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'planType',
                "caption":   lang.SAMPLE_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang.INSPECTION_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang.AQL
            },
            {
                "alignment": 'center',
                "dataField": 'autoLevelOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'percentQty',
                "caption":   lang.QUANTITY_OR_PERCENT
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