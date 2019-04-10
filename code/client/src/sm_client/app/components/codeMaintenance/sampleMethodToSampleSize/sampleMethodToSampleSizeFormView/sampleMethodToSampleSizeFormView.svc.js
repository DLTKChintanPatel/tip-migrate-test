// LINT_TAG 3EEFDD384447939CCC3BE9C2A83D994D3B6B96EB646B81FA13E0AB9A429DB9A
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
                allowEditing: true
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
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'rejectQty',
                caption: lang.C_ALLOWABLE_DEFECTS,
                allowEditing: true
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
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                allowEditing: true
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
