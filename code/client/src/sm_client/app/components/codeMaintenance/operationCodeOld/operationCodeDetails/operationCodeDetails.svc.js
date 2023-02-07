// LINT_TAG 4DE7D16BE653EAE487420F7A1B71E74D39CD92FDB1B882B9C30DB806183E308F
'use strict';
import $log from 'hlog';

class OperationCodeDetailsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateOperationCodeData(params) {
        return this.dataService.saveOrUpdateOperationCodeData(params).then(result => result.data);
    }

    getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params) {
        return this.dataService.getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params).then(result => result.data);
    }

    updateRouteCodeTemplateList(params) {
        return this.dataService.updateRouteCodeTemplateList(params).then(result => result.data);
    }

    updateOpenWOWithOperationRoutingRecords(params) {
        return this.dataService.updateOpenWOWithOperationRoutingRecords(params).then(result => result.data);
    }

    getrequiredToolsGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang.ASSET_TYPE
            } ];
        return columns;
    }

    getOpRequiredToolsGridList(params) {
        return this.dataService.getOpCriteriaReqToolList(params).then(result => result.data);
    }
    static factory (dataService) {
        return new OperationCodeDetailsService(dataService);
    }
}

OperationCodeDetailsService.factory.$inject = [ 'dataService' ];
export default OperationCodeDetailsService;

