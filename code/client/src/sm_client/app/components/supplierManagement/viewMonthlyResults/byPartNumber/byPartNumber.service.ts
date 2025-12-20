import { NavigationService } from "../../../../services/navigation.service";
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class ByPartNumberService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSupplierAndPartGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'byPartNumberGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
				"id":	'byPartNumberGrid2',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
				"id":	'byPartNumberGrid3',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
				"id":	'byPartNumberGrid4',
                "alignment": 'center',
                "dataField": 'ratingYear',
                "caption":   lang.RATE_YEAR,
            },
            {
				"id":	'byPartNumberGrid5',
                "alignment": 'center',
                "dataField": 'ratingMonth',
                "caption":   lang.RATE_MONTH
            },
            {
				"id":	'byPartNumberGrid6',
                "alignment": 'center',
                "dataField": 'riActivity',
                "caption":   lang.DELIVERY_ACTIVITY,
            },
            {
				"id":	'byPartNumberGrid7',
                "alignment": 'center',
                "dataField": 'riDelivery',
                "caption":   lang.RI_DELIVERY_RATING,
            },
            {
				"id":	'byPartNumberGrid63',
                "alignment": 'center',
                "dataField": 'riQualityActivity',
                "caption":   lang.QUALITY_ACTIVITY,
            },
            {
				"id":	'byPartNumberGrid8',
                "alignment": 'center',
                "dataField": 'riQuality',
                "caption":   lang.RI_QUALITY_RATING,
            },
            {
				"id":	'byPartNumberGrid9',
                "alignment": 'center',
                "dataField": 'poActivity',
                "caption":   lang.PO_ACTIVITY,
            },
            {
				"id":	'byPartNumberGrid10',
                "alignment": 'center',
                "dataField": 'ncActivity',
                "caption":   lang.NC_ACTIVITY,
            },
            {
				"id":	'byPartNumberGrid11',
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH,
            },
            {
				"id":	'byPartNumberGrid12',
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH,
            },
            {
				"id":	'byPartNumberGrid13',
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH,
            },
            {
				"id":	'byPartNumberGrid14',
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH,
            },
            {
				"id":	'byPartNumberGrid15',
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH,
            },
            {
				"id":	'byPartNumberGrid16',
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH,
            },
            {
				"id":	'byPartNumberGrid17',
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH,
            },
            {
				"id":	'byPartNumberGrid18',
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH,
            },
            {
				"id":	'byPartNumberGrid19',
                "alignment": 'center',
                "dataField": 'caLateAction',
                "caption":   lang.LATE_ACTIONS,
            },
            {
				"id":	'byPartNumberGrid20',
                "alignment": 'center',
                "dataField": 'caLateResponse',
                "caption":   lang.LATE_RESPONSES,
            },
            {
				"id":	'byPartNumberGrid21',
                "alignment": 'center',
                "dataField": 'caPenalty',
                "caption":   lang.CA_PENALTY,
            },
            {
				"id":	'byPartNumberGrid22',
                "alignment": 'center',
                "dataField": 'caRate',
                "caption":   lang.FINAL_CA_RATING,
            },
            {
				"id":	'byPartNumberGrid23',
                "alignment": 'center',
                "dataField": 'caTaskPlanLateAction',
                "caption":   lang.CA_TASK_PLAN_LATE_ACTIONS,
            },
            {
				"id":	'byPartNumberGrid24',
                "alignment": 'center',
                "dataField": 'caTotal',
                "caption":   lang.CA_TOTAL,
            },
            {
				"id":	'byPartNumberGrid25',
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   lang.COMMODITY_CODE,
            },
            {
				"id":	'byPartNumberGrid26',
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH,
            },
            {
				"id":	'byPartNumberGrid27',
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH,
            },
            {
				"id":	'byPartNumberGrid28',
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH,
            },
            {
				"id":	'byPartNumberGrid29',
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH,
            },
            {
				"id":	'byPartNumberGrid30',
                "alignment": 'center',
                "dataField": 'dpmo',
                "caption":   lang.DPMO_VALUE,
            },
            {
				"id":	'byPartNumberGrid31',
                "alignment": 'center',
                "dataField": 'lotAccept',
                "caption":   lang.RI_QUALITY_LOTS_ACCEPTED,
            },
            {
				"id":	'byPartNumberGrid32',
                "alignment": 'center',
                "dataField": 'lotEarly',
                "caption":   lang.LOTS_EARLY,
            },
            {
				"id":	'byPartNumberGrid33',
                "alignment": 'center',
                "dataField": 'lotLate',
                "caption":   lang.LOTS_LATE,
            },
            {
				"id":	'byPartNumberGrid34',
                "alignment": 'center',
                "dataField": 'lotPercentAccept',
                "caption":   lang.PERCENT_QUALITY_LOTS_ACCEPTED,
            },
            {
				"id":	'byPartNumberGrid35',
                "alignment": 'center',
                "dataField": 'lotReject',
                "caption":   lang.RI_QUALITY_LOTS_REJECTED,
            },
            {
				"id":	'byPartNumberGrid36',
                "alignment": 'center',
                "dataField": 'lotTotal',
                "caption":   lang.TOTAL_LOTS_RECEIVED,
            },
            {
				"id":	'byPartNumberGrid37',
                "alignment": 'center',
                "dataField": 'ncOverall',
                "caption":   lang.NC_OVERALL,
            },
            {
				"id":	'byPartNumberGrid38',
                "alignment": 'center',
                "dataField": 'ncOverallFinal',
                "caption":   lang.NC_FINAL_RATING,
            },
            {
				"id":	'byPartNumberGrid39',
                "alignment": 'center',
                "dataField": 'ncOverallLots',
                "caption":   lang.NC_LOTS_RATED,
            },
            {
				"id":	'byPartNumberGrid40',
                "alignment": 'center',
                "dataField": 'ncOverallPieces',
                "caption":   lang.NC_PIECES_RATED,
            },
            {
				"id":	'byPartNumberGrid41',
                "alignment": 'center',
                "dataField": 'percentEarly',
                "caption":   lang.RI_PERCENT_EARLY,
            },
            {
				"id":	'byPartNumberGrid42',
                "alignment": 'center',
                "dataField": 'percentLate',
                "caption":   lang.RI_PERCENT_LATE,
            },
            {
				"id":	'byPartNumberGrid43',
                "alignment": 'center',
                "dataField": 'piecesAccept',
                "caption":   lang.RI_PIECES_ACCEPTED,
            },
            {
				"id":	'byPartNumberGrid44',
                "alignment": 'center',
                "dataField": 'piecesEarly',
                "caption":   lang.RI_PIECES_EARLY,
            },
            {
				"id":	'byPartNumberGrid45',
                "alignment": 'center',
                "dataField": 'piecesLate',
                "caption":   lang.RI_PIECES_LATE,
            },
            {
				"id":	'byPartNumberGrid46',
                "alignment": 'center',
                "dataField": 'piecesPercentAccept',
                "caption":   lang.RI_PERCENT_ACCEPTED,
            },
            {
				"id":	'byPartNumberGrid47',
                "alignment": 'center',
                "dataField": 'piecesReject',
                "caption":   lang.RI_PIECES_REJECTED,
            },
            {
				"id":	'byPartNumberGrid48',
                "alignment": 'center',
                "dataField": 'piecesTotal',
                "caption":   lang.RI_TOTAL_PIECES_RECEIVED,
            },
            {
				"id":	'byPartNumberGrid49',
                "alignment": 'center',
                "dataField": 'poDelivery',
                "caption":   lang.RI_PO_DELIVERY_RATING,
            },
            {
				"id":	'byPartNumberGrid50',
                "alignment": 'center',
                "dataField": 'poPercentEarly',
                "caption":   lang.PO_PERCENT_EARLY,
            },
            {
				"id":	'byPartNumberGrid51',
                "alignment": 'center',
                "dataField": 'poPercentLate',
                "caption":   lang.PO_PERCENT_LATE,
            },
            {
				"id":	'byPartNumberGrid52',
                "alignment": 'center',
                "dataField": 'poPercentOutstanding',
                "caption":   lang.PO_PERCENT_OUTSTANDING,
            },
            {
				"id":	'byPartNumberGrid53',
                "alignment": 'center',
                "dataField": 'poQtyEarly',
                "caption":   lang.PO_QUANTITY_EARLY,
            },
            {
				"id":	'byPartNumberGrid54',
                "alignment": 'center',
                "dataField": 'poQtyLate',
                "caption":   lang.PO_QUANTITY_LATE,
            },
            {
				"id":	'byPartNumberGrid55',
                "alignment": 'center',
                "dataField": 'poQtyOrdered',
                "caption":   lang.PO_QUANTITY_ORDERED,
            },
            {
				"id":	'byPartNumberGrid56',
                "alignment": 'center',
                "dataField": 'poQtyOutstanding',
                "caption":   lang.PO_QUANTITY_OUTSTANDING,
            },
            {
				"id":	'byPartNumberGrid57',
                "alignment": 'center',
                "dataField": 'poQtyReceived',
                "caption":   lang.PO_QUANTITY_RECEIVED,
            },
            {
				"id":	'byPartNumberGrid58',
                "alignment": 'center',
                "dataField": 'qmiOverall',
                "caption":   lang.QUALITATIVE_RATING,
            },
            {
				"id":	'byPartNumberGrid59',
                "alignment": 'center',
                "dataField": 'totalDefectQty',
                "caption":   lang.DPMO_DEFECT_QUANTITY,
            },
            {
				"id":	'byPartNumberGrid60',
                "alignment": 'center',
                "dataField": 'totalOpportunityCount',
                "caption":   lang.DPMO_OPPORTUNITY_COUNT,
            },
            {
				"id":	'byPartNumberGrid61',
                "alignment": 'center',
                "dataField": 'totalReceivingQty',
                "caption":   lang.DPMO_RECEIVING_QUANTITY,
            },
            {
				"id":	'byPartNumberGrid62',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }
}