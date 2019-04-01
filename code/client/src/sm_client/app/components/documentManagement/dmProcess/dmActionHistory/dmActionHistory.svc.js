// LINT_TAG C72E2725822512CA9976C938FBC58B89E3710EF2ED1593AD3D71F4E7D50E2C6E
'use strinct';
import $log from 'hlog';

class dmActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getDmDocumentActionList(request){
        return this.dataService.getDmDocumentActionList(request).then(result => result.data);
    }

    getActionHistoryGridColumns(lang, vm, $scope, $compile){
        let columns = [
            {
                alignment:'center',
                dataField:'beforeStat',
                caption: lang.STATUS_BEFORE
            },
            {
                alignment:'center',
                dataField:'afterStat',
                caption: lang.STATUS_AFTER
            },
            {
                alignment:'center',
                dataField:'afterResp',
                caption: lang.AFTER_RESP
            },
            {
                alignment:'center',
                dataField:'afterDept',
                caption: lang.AFTER_DEPT
            },
            {
                alignment:'center',
                dataField:'actionDate',
                dataType : 'datetime',
                caption: lang.DATE_OF_ACTION
            },
            {
                alignment:'center',
                dataField:'delayMin',
                caption: lang.ACTION_DELAY_TIME,
                calculateCellValue: function (data) {
                    let cellvalue = data.agingMtsn ? 'X': '';
                    return cellvalue;
                },
            },
            {
                alignment:'center',
                dataField:'actionBy',
                caption: lang.ACTION_BY
            },
            {
                alignment:'center',
                dataField:'revision',
                caption: lang.DM_REVISION
            },
            {
                alignment:'center',
                dataField:'agingMtsn',
                caption: lang.HAS_COMMENTS
            }
        ];
        return columns;
    }

    getComments(params){
        params.moduleType = "DM";
        params.rStatus = "A";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new dmActionHistoryService(dataService);
    }
}

dmActionHistoryService.factory.$inject = ['dataService'];
export default dmActionHistoryService;
