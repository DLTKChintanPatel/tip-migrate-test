import { NavigationService } from "../../../../services/navigation.service";
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class ByCommodityCodeService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSupplierAndCommodityGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'byCommodityCodeGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
				"id":	'byCommodityCodeGrid2',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
				"id":	'byCommodityCodeGrid3',
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   lang.COMMODITY_CODE,
            },
            {
				"id":	'byCommodityCodeGrid4',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
				"id":	'byCommodityCodeGrid5',
                "alignment": 'center',
                "dataField": 'ratingYear',
                "caption":   lang.RATE_YEAR,
            },
            {
				"id":	'byCommodityCodeGrid6',
                "alignment": 'center',
                "dataField": 'ratingMonth',
                "caption":   lang.RATE_MONTH
            },
            {
				"id":	'byCommodityCodeGrid7',
                "alignment": 'center',
                "dataField": 'riActivity',
                "caption":   lang.DELIVERY_ACTIVITY,
            },
            {
				"id":	'byCommodityCodeGrid8',
                "alignment": 'center',
                "dataField": 'riDelivery',
                "caption":   lang.RI_DELIVERY_RATING,
            },
            {
				"id":	'byCommodityCodeGrid64',
                "alignment": 'center',
                "dataField": 'riQualityActivity',
                "caption":   lang.QUALITY_ACTIVITY,
            },
            {
				"id":	'byCommodityCodeGrid9',
                "alignment": 'center',
                "dataField": 'riQuality',
                "caption":   lang.RI_QUALITY_RATING,
            },
            {
				"id":	'byCommodityCodeGrid10',
                "alignment": 'center',
                "dataField": 'poActivity',
                "caption":   lang.PO_ACTIVITY,
            },
            {
				"id":	'byCommodityCodeGrid11',
                "alignment": 'center',
                "dataField": 'ncActivity',
                "caption":   lang.NC_ACTIVITY,
            },
            {
				"id":	'byCommodityCodeGrid12',
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid13',
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid14',
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid15',
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid16',
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid17',
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid18',
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid19',
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid20',
                "alignment": 'center',
                "dataField": 'caLateAction',
                "caption":   lang.LATE_ACTIONS,
            },
            {
				"id":	'byCommodityCodeGrid21',
                "alignment": 'center',
                "dataField": 'caLateResponse',
                "caption":   lang.LATE_RESPONSES,
            },
            {
				"id":	'byCommodityCodeGrid22',
                "alignment": 'center',
                "dataField": 'caPenalty',
                "caption":   lang.CA_PENALTY,
            },
            {
				"id":	'byCommodityCodeGrid23',
                "alignment": 'center',
                "dataField": 'caRate',
                "caption":   lang.FINAL_CA_RATING,
            },
            {
				"id":	'byCommodityCodeGrid24',
                "alignment": 'center',
                "dataField": 'caTaskPlanLateAction',
                "caption":   lang.CA_TASK_PLAN_LATE_ACTIONS,
            },
            {
				"id":	'byCommodityCodeGrid25',
                "alignment": 'center',
                "dataField": 'caTotal',
                "caption":   lang.CA_TOTAL,
            },
            {
				"id":	'byCommodityCodeGrid26',
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid27',
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid28',
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid29',
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH,
            },
            {
				"id":	'byCommodityCodeGrid30',
                "alignment": 'center',
                "dataField": 'dpmo',
                "caption":   lang.DPMO,
            },
            {
				"id":	'byCommodityCodeGrid31',
                "alignment": 'center',
                "dataField": 'lotAccept',
                "caption":   lang.RI_QUALITY_LOTS_ACCEPTED,
            },
            {
				"id":	'byCommodityCodeGrid32',
                "alignment": 'center',
                "dataField": 'lotEarly',
                "caption":   lang.LOTS_EARLY,
            },
            {
				"id":	'byCommodityCodeGrid33',
                "alignment": 'center',
                "dataField": 'lotLate',
                "caption":   lang.LOTS_LATE,
            },
            {
				"id":	'byCommodityCodeGrid34',
                "alignment": 'center',
                "dataField": 'lotPercentAccept',
                "caption":   lang.PERCENT_QUALITY_LOTS_ACCEPTED,
            },
            {
				"id":	'byCommodityCodeGrid35',
                "alignment": 'center',
                "dataField": 'lotReject',
                "caption":   lang.RI_QUALITY_LOTS_REJECTED,
            },
            {
				"id":	'byCommodityCodeGrid36',
                "alignment": 'center',
                "dataField": 'lotTotal',
                "caption":   lang.TOTAL_LOTS_RECEIVED,
            },
            {
				"id":	'byCommodityCodeGrid37',
                "alignment": 'center',
                "dataField": 'ncOverall',
                "caption":   lang.NC_OVERALL,
            },
            {
				"id":	'byCommodityCodeGrid38',
                "alignment": 'center',
                "dataField": 'ncOverallFinal',
                "caption":   lang.NC_FINAL_RATING,
            },
            {
				"id":	'byCommodityCodeGrid39',
                "alignment": 'center',
                "dataField": 'ncOverallLots',
                "caption":   lang.NC_LOTS_RATED,
            },
            {
				"id":	'byCommodityCodeGrid40',
                "alignment": 'center',
                "dataField": 'ncOverallPieces',
                "caption":   lang.NC_PIECES_RATED,
            },
            {
				"id":	'byCommodityCodeGrid41',
                "alignment": 'center',
                "dataField": 'percentEarly',
                "caption":   lang.RI_PERCENT_EARLY,
            },
            {
				"id":	'byCommodityCodeGrid42',
                "alignment": 'center',
                "dataField": 'percentLate',
                "caption":   lang.RI_PERCENT_LATE,
            },
            {
				"id":	'byCommodityCodeGrid43',
                "alignment": 'center',
                "dataField": 'piecesAccept',
                "caption":   lang.RI_PIECES_ACCEPTED,
            },
            {
				"id":	'byCommodityCodeGrid44',
                "alignment": 'center',
                "dataField": 'piecesEarly',
                "caption":   lang.RI_PIECES_EARLY,
            },
            {
				"id":	'byCommodityCodeGrid45',
                "alignment": 'center',
                "dataField": 'piecesLate',
                "caption":   lang.RI_PIECES_LATE,
            },
            {
				"id":	'byCommodityCodeGrid46',
                "alignment": 'center',
                "dataField": 'piecesPercentAccept',
                "caption":   lang.RI_PERCENT_ACCEPTED,
            },
            {
				"id":	'byCommodityCodeGrid47',
                "alignment": 'center',
                "dataField": 'piecesReject',
                "caption":   lang.RI_PIECES_REJECTED,
            },
            {
				"id":	'byCommodityCodeGrid48',
                "alignment": 'center',
                "dataField": 'piecesTotal',
                "caption":   lang.RI_TOTAL_PIECES_RECEIVED,
            },
            {
				"id":	'byCommodityCodeGrid49',
                "alignment": 'center',
                "dataField": 'poDelivery',
                "caption":   lang.RI_PO_DELIVERY_RATING,
            },
            {
				"id":	'byCommodityCodeGrid50',
                "alignment": 'center',
                "dataField": 'poPercentEarly',
                "caption":   lang.PO_PERCENT_EARLY,
            },
            {
				"id":	'byCommodityCodeGrid51',
                "alignment": 'center',
                "dataField": 'poPercentLate',
                "caption":   lang.PO_PERCENT_LATE,
            },
            {
				"id":	'byCommodityCodeGrid52',
                "alignment": 'center',
                "dataField": 'poPercentOutstanding',
                "caption":   lang.PO_PERCENT_OUTSTANDING,
            },
            {
				"id":	'byCommodityCodeGrid53',
                "alignment": 'center',
                "dataField": 'poQtyEarly',
                "caption":   lang.PO_QUANTITY_EARLY,
            },
            {
				"id":	'byCommodityCodeGrid54',
                "alignment": 'center',
                "dataField": 'poQtyLate',
                "caption":   lang.PO_QUANTITY_LATE,
            },
            {
				"id":	'byCommodityCodeGrid55',
                "alignment": 'center',
                "dataField": 'poQtyOrdered',
                "caption":   lang.PO_QUANTITY_ORDERED,
            },
            {
				"id":	'byCommodityCodeGrid56',
                "alignment": 'center',
                "dataField": 'poQtyOutstanding',
                "caption":   lang.PO_QUANTITY_OUTSTANDING,
            },
            {
				"id":	'byCommodityCodeGrid57',
                "alignment": 'center',
                "dataField": 'poQtyReceived',
                "caption":   lang.PO_QUANTITY_RECEIVED,
            },
            {
				"id":	'byCommodityCodeGrid58',
                "alignment": 'center',
                "dataField": 'qmiOverall',
                "caption":   lang.QUALITATIVE_RATING,
            },
            {
				"id":	'byCommodityCodeGrid59',
                "alignment": 'center',
                "dataField": 'totalDefectQty',
                "caption":   lang.DPMO_DEFECT_QUANTITY,
            },
            {
				"id":	'byCommodityCodeGrid60',
                "alignment": 'center',
                "dataField": 'totalOpportunityCount',
                "caption":   lang.DPMO_OPPORTUNITY_COUNT,
            },
            {
				"id":	'byCommodityCodeGrid61',
                "alignment": 'center',
                "dataField": 'totalReceivingQty',
                "caption":   lang.DPMO_RECEIVING_QUANTITY,
            },
            {
				"id":	'byCommodityCodeGrid62',
                "alignment": 'center',
                "dataField": 'yieldPercent',
                "caption":   lang.DPMO_YIELD_PERCENT,
            },
            {
				"id":	'byCommodityCodeGrid63',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }
}