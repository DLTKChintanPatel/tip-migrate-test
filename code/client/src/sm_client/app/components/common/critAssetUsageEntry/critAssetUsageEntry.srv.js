// LINT_TAG 9C20F51285A79E3BC31B77CCFD2F9EF89704DCE7A87CA69F688854A3F635EC36
'use strict';
import $log from 'hlog';

class AssetUsageEntryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getRIToolGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'req_satisfied',
                "caption":   "Req Satisfied"
            } ];
        return columns;
    }

    getRIToolUsageColumns(lang) {
        return [ {
            "alignment":    "center",
            "allowEditing": false,
            "caption":      lang.TOOL_NUMBER,
            "dataField":    'toolNum'
        }, {
            "alignment":    "center",
            "allowEditing": false,
            "caption":      lang.DESCRIPTION,
            "dataField":    'toolNumDesc'
        } ];
    }

    static factory (dataService) {
        return new AssetUsageEntryService(dataService);
    }
}

AssetUsageEntryService.factory.$inject = [ 'dataService' ];
export default AssetUsageEntryService;

