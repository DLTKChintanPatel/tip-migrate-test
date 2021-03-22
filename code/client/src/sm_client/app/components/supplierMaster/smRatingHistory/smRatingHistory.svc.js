// LINT_TAG 121C0DE403B4604239FE38DCC2DA599BBC655C910964D62362C0EEDFA8BAA395
'use strict';
import $log from 'hlog';

class smRatingHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSMRatingHistoryData(request) {
        // $log.info('getSMRatingHistoryData');
        return this.dataService.getSMRatingHistory(request).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ratingYear',
                "caption":   lang.YEAR,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'ratingMonth',
                "caption":   lang.MONTH,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'riActivity',
                "caption":   lang.RI_ACTIVITY,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'ncActivity',
                "caption":   lang.NC_ACTIVITY,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'poActivity',
                "caption":   lang.PO_ACTIVITY,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH_AVG,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'riDelivery',
                "caption":   lang.RI_DELIVERY_RATING,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'dpmo',
                "caption":   lang.DPM_OVERALL_RATING,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallFinal',
                "caption":   lang.NC_FINAL_RATING,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'caRate',
                "caption":   lang.CA_FINAL_RATING,
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'qmiOverall',
                "caption":   lang.QMI_RATING,
                "minWidth":  130
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new smRatingHistoryService(dataService);
    }
}

smRatingHistoryService.factory.$inject = [ 'dataService' ];
export default smRatingHistoryService;
