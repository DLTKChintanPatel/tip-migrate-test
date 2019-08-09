// LINT_TAG 5F1B7684A1E2AA4814BE1ABF786C4C88288889709628C95530C13123DC43F131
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
                "alignment":          'center',
                "dataField":          'delayMin',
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
                "alignment": 'center',
                "dataField": 'actionBy',
                "caption":   lang.ACTION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.DM_REVISION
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
