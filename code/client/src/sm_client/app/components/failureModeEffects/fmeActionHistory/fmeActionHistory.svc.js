// LINT_TAG 84DC9D72510CA2F1AC9E5E0E562852EB91A271C576E7D1A94EF43AE00BD93E86
'use strict';

class FmeActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getFmeActionHistoryList(params) {
        return this.dataService.getFmeActionHistoryList(params).then(result => result.data);
    }

    getDepartmentList(params) {
        return this.dataService.getDepartmentList(params).then(result => result.data);
    }

    getMemo(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getActionHistoryGridColumns(lang, $scope, $compile, departmentMap) {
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
                "alignment":    'center',
                "dataField":    'afterResp',
                "dataType":     'string',
                "caption":      lang.AFTER_RESP,
                "cellTemplate": (container, options) => {
                    if (options.data.afterResp) {
                        container.append(`${options.data.afterResp} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign pull-right" ng-click="vm.drillDownInfo(${options.rowIndex}, 'afterResp')"></i>`)($scope));
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'afterDept',
                "dataType":     'string',
                "caption":      lang.AFTER_DEPT,
                "cellTemplate": (container, options) => {
                    if (options.data.afterResp && options.data.afterDept) {
                        let deptName = departmentMap.get(options.data.afterDept);
                        if (deptName) {
                            container.append($compile(`<span ng-attr-title="${deptName}">${options.data.afterDept}</span>`)($scope));
                        } else {
                            container.append(`${options.data.afterDept}`);
                        }
                    } else {
                        container.append('-');
                    }
                }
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
                "caption": lang.ACTION_DELAY_TIME
            },
            {
                "alignment":    'center',
                "dataField":    'actionBy',
                "dataType":     'string',
                "caption":      lang.ACTION_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.actionBy) {
                        container.append(`${options.data.actionBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign pull-right" ng-click="vm.drillDownInfo(${options.rowIndex}, 'actionBy')"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'string',
                "caption":   lang.REVISION
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "dataType":           'boolean',
                "caption":            lang.HAS_COMMENTS,
                "calculateCellValue": (data) => data.agingMtsn ? true : false
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new FmeActionHistoryService(dataService);
    }
}

FmeActionHistoryService.factory.$inject = [ 'dataService' ];

export default FmeActionHistoryService;
