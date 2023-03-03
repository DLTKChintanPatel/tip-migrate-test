// LINT_TAG 4E74320B3934BF133C42B6939415DE071D401CFEF82CB55D7D5A6FF09307FB70
'use strinct';
import $log from 'hlog';

class dmActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getDmDocumentActionList(request) {
        return this.dataService.getDmDocumentActionList(request).then(result => result.data);
    }

    getActionHistoryGridColumns(lang, vm, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'beforeStat',
                "dataType":  'string',
                "caption":   lang.STATUS_BEFORE
            },
            {
                "alignment": 'center',
                "dataField": 'afterStat',
                "dataType":  'string',
                "caption":   lang.STATUS_AFTER
            },
            {
                "alignment": 'center',
                "dataField": 'afterResp',
                "dataType":  'string',
                "caption":   lang.AFTER_RESP
            },
            {
                "alignment": 'center',
                "dataField": 'afterDept',
                "dataType":  'string',
                "caption":   lang.AFTER_DEPT
            },
            {
                "alignment": 'center',
                "dataField": 'actionDate',
                // "dataType":  'datetime',
                "caption":   lang.DATE_OF_ACTION
            },
            {
                "alignment":          'center',
                "dataField":          'delayMin',
                "caption":            lang.ACTION_DELAY_TIME,
                "dataType":           'string',
                "calculateCellValue": function (data) {
                    let days =  Math.trunc(((data.delayMin) ? (data.delayMin / 24 / 60) : 0));
                    let hrs =  Math.trunc(((data.delayMin) ? (data.delayMin / 60 % 24) : 0));
                    let mins = Math.trunc(((data.delayMin) ? (data.delayMin % 60) : 0));
                    let dayCount = days ? (days + ' days, ') : null;
                    let hrsMins = hrs + ' hrs, ' + mins + ' min';
                    let cellVal = dayCount ? (dayCount + hrsMins) : hrsMins;
                    return cellVal;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'actionBy',
                "dataType":  'string',
                "caption":   lang.ACTION_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.actionBy) {
                        container.append(`${options.data.actionBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign pull-right" ng-click="vm.drilldownActionBy(${options.rowIndex}, 'actionBy')"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "dataType":  'string',
                "caption":   lang.DM_REVISION
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "dataType":           'string',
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
        params.moduleType = "DM";
        params.rStatus = "A";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new dmActionHistoryService(dataService);
    }
}

dmActionHistoryService.factory.$inject = [ 'dataService' ];
export default dmActionHistoryService;
