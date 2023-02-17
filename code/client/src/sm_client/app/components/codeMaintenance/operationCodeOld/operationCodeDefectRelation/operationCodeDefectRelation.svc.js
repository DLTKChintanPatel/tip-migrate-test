// LINT_TAG D925C68D7187CE7F90D75FE3C2F7F73DCEBF9D50F8114B7574C52522F7A433C4
'use strict';
import $log from 'hlog';

class OperationCodeDefectRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationDefectRelationList(params) {
        return this.dataService.getOperationDefectRelationList(params).then(result => result.data);
    }

    saveOrUpdateOperationCodeData(params) {
        return this.dataService.saveOrUpdateOperationCodeData(params).then(result => result.data);
    }

    getDefectRelationGridColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'gOperationDefect.defectCode',
                "caption":      lang.DEFECT_CODE
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'defectCodeDesc',
                "caption":      lang.DESCRIPTION
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'gOperationDefect.businessUnit',
                "caption":      lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'gOperationDefect.origBusinessUnit',
                "allowEditing": false,
                "caption":      lang.ORIGINATING_BUSINESS_UNIT
            }

        ];
        return columns;
    }

    static factory (dataService) {
        return new OperationCodeDefectRelationService(dataService);
    }
}

OperationCodeDefectRelationService.factory.$inject = [ 'dataService' ];
export default OperationCodeDefectRelationService;

