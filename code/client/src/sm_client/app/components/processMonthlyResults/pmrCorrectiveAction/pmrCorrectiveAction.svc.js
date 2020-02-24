// LINT_TAG A4C15E78AA9A358D6DD40A1C47A1AC409B18E25ABE266515C751FE34D8CD81DA
'use strict';
import $log from 'hlog';

class PmrCorrectiveActionService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPmrCorrectiveActionGridColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'supplier',
                "caption":      lang.SUPPLIER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang.SITE_CODE
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caNumber',
                "caption":      lang.CA_NUMBER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caSummary',
                "caption":      lang.SUMMARY
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caStatus',
                "caption":      lang.CA_STATUS
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'poNumber',
                "caption":      lang.PO_NUMBER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lineNumber',
                "caption":      lang.PO_LINE_NUMBER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'dateResponseReceived',
                "dataType":     'date',
                "caption":      lang.DATE_RESPONSE_RECEIVED
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caExtension',
                "dataType":     'date',
                "caption":      lang.DATE_EXTENDED
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caDateReq',
                "dataType":     'date',
                "caption":      lang.DATE_RESPONSE_DUE
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caFlwDate',
                "dataType":     'date',
                "caption":      lang.DATE_VERIFIED
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'caFlwActionDue',
                "dataType":     'date',
                "caption":      lang.DATE_ACTION_DUE
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processDateCca',
                "dataType":     'date',
                "caption":      lang.DATE_PROCESSED_FROM_WCA_TO_WA
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processDateDis',
                "dataType":     'date',
                "caption":      lang.DATE_PROCESSED_FROM_NEW_TO_WCA
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new PmrCorrectiveActionService(dataService);
    }
}

PmrCorrectiveActionService.factory.$inject = [ 'dataService' ];
export default PmrCorrectiveActionService;

