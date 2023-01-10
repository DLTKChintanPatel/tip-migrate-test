// LINT_TAG 5E8789337138F2BB18F35D15FC1B9891787781D67FF3D67AA1E30131D4479065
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
        let columns = [ {
            "alignment":    'center',
            "dataField":    'aql',
            "caption":      lang.AQL,
            "allowEditing": true,
            "dataType":     'number'
        },
        {
            "alignment":    'center',
            "dataField":    'sampleCode',
            "caption":      lang.LOT_QUANTITY_CODE,
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'sampleSize',
            "caption":      lang.SAMPLE_SIZE,
            "allowEditing": true,
            "dataType":     'number'
        },
        {
            "alignment":    'center',
            "dataField":    'rejectQty',
            "caption":      lang.C_ALLOWABLE_DEFECTS,
            "allowEditing": true,
            "dataType":     'number'
        },
        {
            "alignment":    'center',
            "dataField":    'samplePlanType',
            "caption":      lang.SAMPLE_PLAN_TYPE,
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'revisedBy',
            "caption":      lang.REVISED_BY,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'dateRevised',
            "caption":      lang.DATE_REVISED,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'businessUnit',
            "caption":      lang.BUSINESS_UNIT,
            "allowEditing": false
        }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new SampleMethodToSampleSizeFormViewService( dataService );
    }
}

SampleMethodToSampleSizeFormViewService.factory.$inject = [ 'dataService' ];
export default SampleMethodToSampleSizeFormViewService;
