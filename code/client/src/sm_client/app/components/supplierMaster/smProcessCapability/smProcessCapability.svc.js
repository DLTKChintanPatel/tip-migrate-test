// LINT_TAG 741002FC0F136AEFD82F95B7BC73F66C7B364B44938148CB136101FCF8EBCB6F
'use strict';
import $log from 'hlog';

class smProcessCapabilityService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    loadProcessCapabilities(request) {
        // let userData = this.dataService.getUser().getUserData();
        // let request = {
        //     loginId: userData.loginId,
        //     businessUnit: userData.businessUnit,
        //     supplierNumber: params.supplier,
        //     siteCode: params.siteCode
        // }
        return this.dataService.getProcessCapabilities(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    getCapabilities(request) {
        return this.dataService.getCapabilities(request).then(result => result.data);
    }

    getProcessCodes() {
        return this.dataService.getSrProcessCodes().then(result => result.data);
    }

    saveProcessCapability(request, hideLoadPanel) {
        return this.dataService.updateProcessCapabilities(request, hideLoadPanel).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            // {
            //     allowEditing: false,
            //     cssClass: 'readonly',
            //     alignment: 'center',
            //     dataField: 'siteCode',
            //     caption: lang.SITE_CODE
            // },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processCode',
                "caption":      lang.PROCESS_CODE
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processDescription',
                "caption":      lang.PROCESS_DESC
            },
            {
                "alignment":    'center',
                "dataField":    'status',
                "caption":      lang.CAPABILITY,
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.status ? options.data.status : "";
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'statusDescription',
                "caption":      lang.CAPABILITY_DESCRIPTION
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processSpec',
                "caption":      lang.PROCESS_SPECIFICATION
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processSRev',
                "caption":      lang.PROCESS_REVISION
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processCategory',
                "caption":      lang.PROCESS_CATEGORY_CODE
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processIntS',
                "caption":      lang.PROCESS_INTERNAL_SPECIFICATION
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processIntSRev',
                "caption":      lang.PROCESS_INTERNAL_SPECIFICATION_REV
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang.REVISED_BY
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'addDate',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang.HOST_ORGANIZATION
            }
        ];
        return columns;
    }

    getProcessCodesSelectGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   lang.PROCESS_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'processSpec',
                "caption":   lang.PROCESS_SPECIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'processSRev',
                "caption":   lang.PROCESS_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'processCategory',
                "caption":   lang.PROCESS_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'processIntS',
                "caption":   lang.PROCESS_INTERNAL_SPECIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'processIntSRev',
                "caption":   lang.PROCESS_INTERNAL_SPECIFICATION_REV
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new smProcessCapabilityService(dataService);
    }
}

smProcessCapabilityService.factory.$inject = [ 'dataService' ];
export default smProcessCapabilityService;
