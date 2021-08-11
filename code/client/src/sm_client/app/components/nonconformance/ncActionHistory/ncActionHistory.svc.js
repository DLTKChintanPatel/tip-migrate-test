// LINT_TAG 6C586D79D175832E175739ED060B62601CBF4B3DF4F3E41788256409BC4CF1BC
'use strinct';
import $log from 'hlog';

class NcActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getActionHistoryList(request) {
        return this.dataService.getNcActionHistoryList(request).then(result => result.data);
    }

    updateActionHistory(request) {
        return this.dataService.updateActionHistory(request).then(result => result.data);
    }

    getActionHistoryGridColumns(lang, vm, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'beforeStat',
                "caption":   lang.STATUS_BEFORE
            },
            {
                "alignment": 'center',
                "dataField": 'afterStat',
                "caption":   lang.STATUS_AFTER
            },
            {
                "alignment": 'center',
                "dataField": 'afterResp',
                "caption":   lang.AFTER_RESP
            },
            {
                "alignment": 'center',
                "dataField": 'afterDept',
                "caption":   lang.AFTER_DEPT
            },
            {
                "alignment": 'center',
                "dataField": 'actionDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_ACTION
            },
            {
                "alignment": 'center',
                "dataField": 'prevActionDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_PREVIOUS_ACTION
            },
            {
                "alignment":          'center',
                "dataField":          'delayMin',
                "calculateCellValue": function (data) {
                    let days =  Math.trunc(((data.delayMin) ? (data.delayMin / 24 / 60) : 0));
                    let hrs =  Math.trunc(((data.delayMin) ? (data.delayMin / 60 % 24) : 0));
                    let mins = Math.trunc(((data.delayMin) ? (data.delayMin % 60) : 0));
                    let dayCount = days ? (days + ' days, ') : null;
                    let hrsMins = hrs + ' hrs, ' + mins + ' min';
                    let cellVal = dayCount ? (dayCount + hrsMins) : hrsMins;
                    return cellVal;
                },
                "caption": lang.ACTION_DELAY_TIME
            },
            {
                "alignment":    'center',
                "dataField":    'actionBy',
                "caption":      lang.ACTION_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.actionBy) {
                        container.append(`${options.data.actionBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownActionBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "caption":            lang.HAS_COMMENTS,
                "calculateCellValue": function (data) {
                    let cellvalue = data.agingMtsn ? 'X' : '';
                    return cellvalue;
                },
            }
        ];
        return columns;
    }

    getComments(params) {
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

NcActionHistoryService.factory.$inject = [ 'dataService' ];
export default NcActionHistoryService;
