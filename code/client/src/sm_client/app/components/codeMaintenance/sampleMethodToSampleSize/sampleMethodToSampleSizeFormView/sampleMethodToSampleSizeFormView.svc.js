// LINT_TAG 5D0562763F36B86E88E10D71B9B50A8CAFE8B0225E862D20D1E66878D9AF2696
'use strict';

class SampleMethodToSampleSizeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSampleMethodToSampleSizeList(params) {
        return this.dataService.getSampleMethodToSampleSizeList(params).then(result => result.data);
    }

    sampleMethodToSampleSizeSaveOrUpdate(params) {
        return this.dataService.sampleMethodToSampleSizeSaveOrUpdate(params).then(result => result.data);
    }

     getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'aql',
                caption: lang.AQL,
                allowEditing: true,
                dataType: 'number'
            },
            {
                alignment: 'center',
                dataField: 'sampleCode',
                caption: lang.LOT_QUANTITY_CODE,
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'sampleSize',
                caption: lang.SAMPLE_SIZE,
                allowEditing: true,
                dataType: 'number'
            },
            {
                alignment: 'center',
                dataField: 'rejectQty',
                caption: lang.C_ALLOWABLE_DEFECTS,
                allowEditing: true,
                dataType: 'number'
            },
            {
                alignment: 'center',
                dataField: 'samplePlanType',
                caption: lang.SAMPLE_PLAN_TYPE,
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                allowEditing: false
            },
        ]
        return columns;
    }

    static factory ( dataService ) {
        return new SampleMethodToSampleSizeFormViewService( dataService );
    }
}

SampleMethodToSampleSizeFormViewService.factory.$inject = [ 'dataService' ];
export default SampleMethodToSampleSizeFormViewService;
