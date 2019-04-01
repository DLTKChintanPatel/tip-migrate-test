// LINT_TAG 968CDA6E88FA7F4F0FAE93DE826D291E415DD8A0E86D65ECFF6E85AA92846676
'use strinct';
import $log from 'hlog';

class NcActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getActionHistoryList(request){
        return this.dataService.getNcActionHistoryList(request).then(result => result.data);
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
                dataField:'prevActionDate',
                dataType : 'datetime',
                caption: lang.DATE_OF_PREVIOUS_ACTION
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
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownActionBy(${options.rowIndex})"></i>`)($scope));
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
        params.moduleType = "NC";
        params.rStatus = "A";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new NcActionHistoryService(dataService);
    }
}

NcActionHistoryService.factory.$inject = ['dataService'];
export default NcActionHistoryService;
