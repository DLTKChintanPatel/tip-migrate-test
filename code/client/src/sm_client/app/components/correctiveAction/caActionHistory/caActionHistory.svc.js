// LINT_TAG 9FEFEF83DD96989D7C199F829335C03AADD1B08AFAFFFEF8D6FB112F31ECDDDA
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
                "caption":   lang.STATUS_BEFORE
            },
            {
                "alignment": 'center',
                "dataField": 'afterStat',
                "caption":   lang.STATUS_AFTER
            },
            {
                "alignment":    'center',
                "dataField":    'afterResp',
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
                "calculateCellValue": function(data) {
                    let cellvalue = data.actionDate ? vm.dateToFrmtDateDetailed(data.actionDate) : "";
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prevActionDate',
                "caption":            lang.DATE_OF_PREVIOUS_ACTION,
                "calculateCellValue": function (data) {
                    let cellvalue = data.prevActionDate ? vm.dateToFrmtDateDetailed(data.prevActionDate) : "";
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'delayMin',
                "caption":   lang.ACTION_DELAY_TIME
            },
            {
                "alignment":    'center',
                "dataField":    'actionBy',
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

    static factory(dataService) {
        return new CaActionHistoryService(dataService);
    }
}

CaActionHistoryService.factory.$inject = [ 'dataService' ];
export default CaActionHistoryService;
