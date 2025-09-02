import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class SmRatingHistoryService {
    constructor ( private angularDataService: AngularDataService) {
    }

    // saveSmGeneral(params: SmCreateOrUpdateRequestDTO) {
    //     return this.angularDataService.saveSmRecord(params).pipe(map(result => result.body));
    // }

    getSMRatingHistoryData(request) {
        return this.angularDataService.getSMRatingHistory(request).pipe(map(result => result.body));
    }
    
    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ratingYear',
                "caption":   lang['YEAR'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'ratingMonth',
                "caption":   lang['MONTH'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'riActivity',
                "caption":   lang['DELIVERY_ACTIVITY'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'riQualityActivity',
                "caption":   lang['QUALITY_ACTIVITY'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'ncActivity',
                "caption":   lang['NC_ACTIVITY'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'poActivity',
                "caption":   lang['PO_ACTIVITY'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang['OVERALL_1_MONTH'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang['OVERALL_3_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang['OVERALL_6_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang['OVERALL_12_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang['QUALITY_1_MONTH'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang['QUALITY_3_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang['QUALITY_6_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang['QUALITY_12_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang['DELIVERY_1_MONTH'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang['DELIVERY_3_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang['DELIVERY_6_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang['DELIVERY_12_MONTH_AVG'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'riDelivery',
                "caption":   lang['RI_DELIVERY_RATING'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'ncOverallFinal',
                "caption":   lang['NC_FINAL_RATING'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'caRate',
                "caption":   lang['CA_FINAL_RATING'],
                "minWidth":  100
            },
            {
                "alignment": 'center',
                "dataField": 'qmiOverall',
                "caption":   lang['QMI_RATING'],
                "minWidth":  130
            }
        ];
        return columns;
    }
}