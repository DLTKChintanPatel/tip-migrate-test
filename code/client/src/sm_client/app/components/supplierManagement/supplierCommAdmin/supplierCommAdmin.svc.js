'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierCommAdminService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    getAvailablePeriods(){    
        return ['1', '3', '6', '12', '24'  ]
    }

    getLetterListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'letterSetupType',
                caption: lang.LETTER_SETUP_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'reportTitle',
                caption: lang.REPORT_TITLE,
            },
            {
                alignment: 'center',
                dataField: 'attentionLine',
                caption: lang.ATTENTION_LINE
            },
            {
                alignment: 'center',
                dataField: 'subjectLine',
                caption: lang.SUBJECT_LINE,
            },
            {
                alignment: 'center',
                dataField: 'salutation',
                caption: lang.SALUTATION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    getSpecificRemarks(params){
        //Needs 
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "SR";
        params.rStatus = "R";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getSQMData(params) {
        // TODO make call;
        return [];
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCommAdminService(dataService);
    }

}
SupplierCommAdminService.factory.$inject = ['dataService'];
export default SupplierCommAdminService;