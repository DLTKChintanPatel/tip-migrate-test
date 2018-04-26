'use strict';
import $log from 'hlog';

class OperationCodeDefectRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationDefectRelationList(params){
        return this.dataService.getOperationDefectRelationList(params).then(result => result.data);
    }

    saveOrUpdateOperationCodeData(params){
        return this.dataService.saveOrUpdateOperationCodeData(params).then(result => result.data);
    }
    
    getDefectRelationGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'gOperationDefect.defectCode',
                caption: lang.DEFECT_CODE
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'defectCodeDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'gOperationDefect.businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory (dataService) {
        return new OperationCodeDefectRelationService(dataService);
    }
}

OperationCodeDefectRelationService.factory.$inject = ['dataService'];
export default OperationCodeDefectRelationService;

			