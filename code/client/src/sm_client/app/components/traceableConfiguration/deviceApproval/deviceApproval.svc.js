'use strict';
import $log from 'hlog';

class deviceApprovalService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new deviceApprovalService(dataService);
    }

    getCheckDeviceApproval(qryParms) {
        $log.info('getCheckDeviceApproval()', qryParms);
        return this.dataService.getCheckDeviceApproval(qryParms).then(result => result.data);                    
    }

    getapproveDeviceApproval(qryParms) {
        $log.info('getapproveDeviceApproval()', qryParms);
        return this.dataService.getapproveDeviceApproval(qryParms).then(result => result.data);                    
    }

    getSnSetup() {
        return this.dataService.getSnSetup().then(result => result.data);                    
    }

    getSnUpperLevelHistory(params) {
        return this.dataService.getSnUpperLevelHistory(params).then(result => result.data);                    
    }

    getDeviceApprHistGridColumns(lang){
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'isConfigComplete',
                "caption":   lang.CONFIGURATION_COMPLETE,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.isConfigComplete == 'T' || data.isConfigComplete == true)? true: false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceApproved',
                "caption":   lang.DEVICE_APPROVED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.deviceApproved == 'T' || data.deviceApproved == true)? true: false;
                    return cellvalue;
                },
            }
        ];
        return columns;
    }
}

deviceApprovalService.factory.$inject = ['dataService'];
export default deviceApprovalService;
