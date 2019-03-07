// LINT_TAG DDD25A13F9AA5299551F281A29F08F1A4554BD6DD00E945FCA973D94FD048C07
'use strinct';
import $log from 'hlog';

class ChActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getActionHistoryList(request){
        return this.dataService.getChActionHistoryList(request).then(result => result.data);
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
                caption: lang.DATE_OF_ACTION,
                calculateCellValue: function (data) {
                    let cellvalue = data.actionDate ? vm.dateToFrmtDateDetailed(data.actionDate) : "";
                    return cellvalue;
                    },
            },
            {
                alignment:'center',
                dataField:'prevActionDate',
                caption: lang.DATE_OF_PREVIOUS_ACTION,
                calculateCellValue: function (data) {
                    let cellvalue = data.prevActionDate ? vm.dateToFrmtDateDetailed(data.prevActionDate) : "";
                    return cellvalue;
                    },
            },
            {
                alignment:'center',
                dataField:'delayMin',
                caption: lang.ACTION_DELAY_TIME
            },
            {
                alignment:'center',
                dataField:'actionBy',
                caption: lang.ACTION_BY,
                cellTemplate: (container, options) => {
                    if(options.data.actionBy) {
                        container.append(`${options.data.actionBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownActionBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                alignment:'center',
                dataField:'revision',
                caption: lang.REVISION
            },
            {
                alignment:'center',
                dataField:'agingMtsn',
                caption: lang.HAS_COMMENTS,
                calculateCellValue: function (data) {
                    let cellvalue = data.agingMtsn ? 'X': '';
                    return cellvalue;
                    },
            }
        ];
        return columns;
    }

    getComments(params){
        //Needs 
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "CH";
        params.rStatus = "A";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChActionHistoryService(dataService);
    }
}

ChActionHistoryService.factory.$inject = ['dataService'];
export default ChActionHistoryService;
