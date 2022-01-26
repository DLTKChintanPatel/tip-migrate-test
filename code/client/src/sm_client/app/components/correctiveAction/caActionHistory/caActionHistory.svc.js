// LINT_TAG 733685EF6FD93F533A00BFEE94A8B09608550137EEE12EB7B097CEF082500036
'use strict';
import $log from 'hlog';

class CaActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getActionHistoryList(request) {
        return this.dataService.getCaActionHistoryList(request).then(result => result.data);
    }

    getActionHistoryGridColumns(lang, vm, $scope, $compile, departmentMap) {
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
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign pull-right" ng-click="vm.drilldownAfterResp(${options.rowIndex})"></i>`)($scope));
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
                "alignment":          'center',
                "dataField":          'actionDate',
                "caption":            lang.DATE_OF_ACTION,
                "dataType":           'datetime',
                "calculateCellValue": function(data) {
                    let cellvalue = data.actionDate ? vm.dateToFrmtDateDetailedWithoutAmPm(data.actionDate) : "";
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prevActionDate',
                "dataType":           'datetime',
                "caption":            lang.DATE_OF_PREVIOUS_ACTION,
                "calculateCellValue": function (data) {
                    let cellvalue = data.prevActionDate ? vm.dateToFrmtDateDetailedWithoutAmPm(data.prevActionDate) : "";
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'delayMin',
                "dataType":           'string',
                "caption":            lang.ACTION_DELAY_TIME,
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
                "alignment":    'center',
                "dataField":    'actionBy',
                "dataType":     'string',
                "caption":      lang.ACTION_BY,
                "cellTemplate": (container, options) => {
                    if (options.data.actionBy) {
                        container.append(`${options.data.actionBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign pull-right" ng-click="vm.drilldownActionBy(${options.rowIndex})"></i>`)($scope));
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

    getComments(params) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "CA";
        params.rStatus = "A";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    updateActionHistory(request) {
        return this.dataService.updateCaActionHistory(request).then(result => result.data);
    }

    static factory(dataService) {
        return new CaActionHistoryService(dataService);
    }
}

CaActionHistoryService.factory.$inject = [ 'dataService' ];
export default CaActionHistoryService;
