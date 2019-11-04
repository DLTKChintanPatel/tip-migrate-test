// LINT_TAG 7B78E0D6A5F461F3B7735813423C8FEEACA47C1348288B1111A9045590EEE2C
'use strinct';
import $log from 'hlog';

class ChActionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    getActionHistoryList(request) {
        return this.dataService.getChActionHistoryList(request).then(result => result.data);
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
                "alignment":          'center',
                "dataField":          'actionDate',
                "dataType":           'string',
                "caption":            lang.DATE_OF_ACTION,
                "calculateCellValue": function (data) {
                    let cellvalue = data.actionDate ? vm.dateToFrmtDateDetailed(data.actionDate) : "";
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prevActionDate',
                "caption":            lang.DATE_OF_PREVIOUS_ACTION,
                "dataType":           'string',
                "calculateCellValue": function (data) {
                    let cellvalue = data.prevActionDate ? vm.dateToFrmtDateDetailed(data.prevActionDate) : "";
                    return cellvalue;
                },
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
                "alignment":    'center',
                "dataField":    'actionBy',
                "caption":      lang.ACTION_BY,
                "dataType":     'string',
                "cellTemplate": (container, options) => {
                    if (options.data.actionBy) {
                        container.append(`${options.data.actionBy} `);
                        container.append($compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownActionBy(${options.rowIndex})"></i>`)($scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "caption":            lang.HAS_COMMENTS,
                "dataType":           'string',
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
        params.moduleType = "CH";
        params.rStatus = "A";
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChActionHistoryService(dataService);
    }
}

ChActionHistoryService.factory.$inject = [ 'dataService' ];
export default ChActionHistoryService;
