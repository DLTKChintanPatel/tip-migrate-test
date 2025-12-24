import { NavigationService } from "../../../../services/navigation.service";
import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class BySupplierService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSupplierGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'bySupplierGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
				"id":	'bySupplierGrid2',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
				"id":	'bySupplierGrid3',
                "alignment": 'center',
                "dataField": 'ratingYear',
                "caption":   lang.RATE_YEAR,
            },
            {
				"id":	'bySupplierGrid4',
                "alignment": 'center',
                "dataField": 'ratingMonth',
                "caption":   lang.RATE_MONTH
            },
            {
				"id":	'bySupplierGrid5',
                "alignment": 'center',
                "dataField": 'riActivity',
                "caption":   lang.DELIVERY_ACTIVITY,
            },
            {
				"id":	'bySupplierGrid6',
                "alignment": 'center',
                "dataField": 'riDelivery',
                "caption":   lang.RI_DELIVERY_RATING,
            },
            {
				"id":	'bySupplierGrid62',
                "alignment": 'center',
                "dataField": 'riQualityActivity',
                "caption":   lang.QUALITY_ACTIVITY,
            },
            {
				"id":	'bySupplierGrid7',
                "alignment": 'center',
                "dataField": 'riQuality',
                "caption":   lang.RI_QUALITY_RATING,
            },
            {
				"id":	'bySupplierGrid8',
                "alignment": 'center',
                "dataField": 'poActivity',
                "caption":   lang.PO_ACTIVITY,
            },
            {
				"id":	'bySupplierGrid9',
                "alignment": 'center',
                "dataField": 'ncActivity',
                "caption":   lang.NC_ACTIVITY,
            },
            {
				"id":	'bySupplierGrid10',
                "alignment": 'center',
                "dataField": 'quality1Month',
                "caption":   lang.QUALITY_1_MONTH,
            },
            {
				"id":	'bySupplierGrid11',
                "alignment": 'center',
                "dataField": 'quality3Month',
                "caption":   lang.QUALITY_3_MONTH,
            },
            {
				"id":	'bySupplierGrid12',
                "alignment": 'center',
                "dataField": 'quality6Month',
                "caption":   lang.QUALITY_6_MONTH,
            },
            {
				"id":	'bySupplierGrid13',
                "alignment": 'center',
                "dataField": 'quality12Month',
                "caption":   lang.QUALITY_12_MONTH,
            },
            {
				"id":	'bySupplierGrid14',
                "alignment": 'center',
                "dataField": 'overall1Month',
                "caption":   lang.OVERALL_1_MONTH,
            },
            {
				"id":	'bySupplierGrid15',
                "alignment": 'center',
                "dataField": 'overall3Month',
                "caption":   lang.OVERALL_3_MONTH,
            },
            {
				"id":	'bySupplierGrid16',
                "alignment": 'center',
                "dataField": 'overall6Month',
                "caption":   lang.OVERALL_6_MONTH,
            },
            {
				"id":	'bySupplierGrid17',
                "alignment": 'center',
                "dataField": 'overall12Month',
                "caption":   lang.OVERALL_12_MONTH,
            },
            {
				"id":	'bySupplierGrid18',
                "alignment": 'center',
                "dataField": 'caLateAction',
                "caption":   lang.LATE_ACTIONS,
            },
            {
				"id":	'bySupplierGrid19',
                "alignment": 'center',
                "dataField": 'caLateResponse',
                "caption":   lang.LATE_RESPONSES,
            },
            {
				"id":	'bySupplierGrid20',
                "alignment": 'center',
                "dataField": 'caPenalty',
                "caption":   lang.CA_PENALTY,
            },
            {
				"id":	'bySupplierGrid21',
                "alignment": 'center',
                "dataField": 'caRate',
                "caption":   lang.FINAL_CA_RATING,
            },
            {
				"id":	'bySupplierGrid22',
                "alignment": 'center',
                "dataField": 'caTaskPlanLateAction',
                "caption":   lang.CA_TASK_PLAN_LATE_ACTIONS,
            },
            {
				"id":	'bySupplierGrid23',
                "alignment": 'center',
                "dataField": 'caTotal',
                "caption":   lang.CA_TOTAL,
            },
            {
				"id":	'bySupplierGrid24',
                "alignment": 'center',
                "dataField": 'commodity',
                "caption":   lang.COMMODITY_CODE,
            },
            {
				"id":	'bySupplierGrid25',
                "alignment": 'center',
                "dataField": 'delivery1Month',
                "caption":   lang.DELIVERY_1_MONTH,
            },
            {
				"id":	'bySupplierGrid26',
                "alignment": 'center',
                "dataField": 'delivery3Month',
                "caption":   lang.DELIVERY_3_MONTH,
            },
            {
				"id":	'bySupplierGrid27',
                "alignment": 'center',
                "dataField": 'delivery6Month',
                "caption":   lang.DELIVERY_6_MONTH,
            },
            {
				"id":	'bySupplierGrid28',
                "alignment": 'center',
                "dataField": 'delivery12Month',
                "caption":   lang.DELIVERY_12_MONTH,
            },
            {
				"id":	'bySupplierGrid29',
                "alignment": 'center',
                "dataField": 'dpmo',
                "caption":   lang.DPMO_VALUE,
            },
            {
				"id":	'bySupplierGrid30',
                "alignment": 'center',
                "dataField": 'lotAccept',
                "caption":   lang.RI_QUALITY_LOTS_ACCEPTED,
            },
            {
				"id":	'bySupplierGrid31',
                "alignment": 'center',
                "dataField": 'lotEarly',
                "caption":   lang.LOTS_EARLY,
            },
            {
				"id":	'bySupplierGrid32',
                "alignment": 'center',
                "dataField": 'lotLate',
                "caption":   lang.LOTS_LATE,
            },
            {
				"id":	'bySupplierGrid33',
                "alignment": 'center',
                "dataField": 'lotPercentAccept',
                "caption":   lang.PERCENT_QUALITY_LOTS_ACCEPTED,
            },
            {
				"id":	'bySupplierGrid34',
                "alignment": 'center',
                "dataField": 'lotReject',
                "caption":   lang.RI_QUALITY_LOTS_REJECTED,
            },
            {
				"id":	'bySupplierGrid35',
                "alignment": 'center',
                "dataField": 'lotTotal',
                "caption":   lang.TOTAL_LOTS_RECEIVED,
            },
            {
				"id":	'bySupplierGrid36',
                "alignment": 'center',
                "dataField": 'ncOverall',
                "caption":   lang.NC_OVERALL,
            },
            {
				"id":	'bySupplierGrid37',
                "alignment": 'center',
                "dataField": 'ncOverallFinal',
                "caption":   lang.NC_FINAL_RATING,
            },
            {
				"id":	'bySupplierGrid38',
                "alignment": 'center',
                "dataField": 'ncOverallLots',
                "caption":   lang.NC_LOTS_RATED,
            },
            {
				"id":	'bySupplierGrid39',
                "alignment": 'center',
                "dataField": 'ncOverallPieces',
                "caption":   lang.NC_PIECES_RATED,
            },
            {
				"id":	'bySupplierGrid40',
                "alignment": 'center',
                "dataField": 'percentEarly',
                "caption":   lang.RI_PERCENT_EARLY,
            },
            {
				"id":	'bySupplierGrid41',
                "alignment": 'center',
                "dataField": 'percentLate',
                "caption":   lang.RI_PERCENT_LATE,
            },
            {
				"id":	'bySupplierGrid42',
                "alignment": 'center',
                "dataField": 'piecesAccept',
                "caption":   lang.RI_PIECES_ACCEPTED,
            },
            {
				"id":	'bySupplierGrid43',
                "alignment": 'center',
                "dataField": 'piecesEarly',
                "caption":   lang.RI_PIECES_EARLY,
            },
            {
				"id":	'bySupplierGrid44',
                "alignment": 'center',
                "dataField": 'piecesLate',
                "caption":   lang.RI_PIECES_LATE,
            },
            {
				"id":	'bySupplierGrid45',
                "alignment": 'center',
                "dataField": 'piecesPercentAccept',
                "caption":   lang.RI_PERCENT_ACCEPTED,
            },
            {
				"id":	'bySupplierGrid46',
                "alignment": 'center',
                "dataField": 'piecesReject',
                "caption":   lang.RI_PIECES_REJECTED,
            },
            {
				"id":	'bySupplierGrid47',
                "alignment": 'center',
                "dataField": 'piecesTotal',
                "caption":   lang.RI_TOTAL_PIECES_RECEIVED,
            },
            {
				"id":	'bySupplierGrid48',
                "alignment": 'center',
                "dataField": 'poDelivery',
                "caption":   lang.RI_PO_DELIVERY_RATING,
            },
            {
				"id":	'bySupplierGrid49',
                "alignment": 'center',
                "dataField": 'poPercentEarly',
                "caption":   lang.PO_PERCENT_EARLY,
            },
            {
				"id":	'bySupplierGrid50',
                "alignment": 'center',
                "dataField": 'poPercentLate',
                "caption":   lang.PO_PERCENT_LATE,
            },
            {
				"id":	'bySupplierGrid51',
                "alignment": 'center',
                "dataField": 'poPercentOutstanding',
                "caption":   lang.PO_PERCENT_OUTSTANDING,
            },
            {
				"id":	'bySupplierGrid52',
                "alignment": 'center',
                "dataField": 'poQtyEarly',
                "caption":   lang.PO_QUANTITY_EARLY,
            },
            {
				"id":	'bySupplierGrid53',
                "alignment": 'center',
                "dataField": 'poQtyLate',
                "caption":   lang.PO_QUANTITY_LATE,
            },
            {
				"id":	'bySupplierGrid54',
                "alignment": 'center',
                "dataField": 'poQtyOrdered',
                "caption":   lang.PO_QUANTITY_ORDERED,
            },
            {
				"id":	'bySupplierGrid55',
                "alignment": 'center',
                "dataField": 'poQtyOutstanding',
                "caption":   lang.PO_QUANTITY_OUTSTANDING,
            },
            {
				"id":	'bySupplierGrid56',
                "alignment": 'center',
                "dataField": 'poQtyReceived',
                "caption":   lang.PO_QUANTITY_RECEIVED,
            },
            {
				"id":	'bySupplierGrid57',
                "alignment": 'center',
                "dataField": 'qmiOverall',
                "caption":   lang.QUALITATIVE_RATING,
            },
            {
				"id":	'bySupplierGrid58',
                "alignment": 'center',
                "dataField": 'totalDefectQty',
                "caption":   lang.DPMO_DEFECT_QUANTITY,
            },
            {
				"id":	'bySupplierGrid59',
                "alignment": 'center',
                "dataField": 'totalOpportunityCount',
                "caption":   lang.DPMO_OPPORTUNITY_COUNT,
            },
            {
				"id":	'bySupplierGrid60',
                "alignment": 'center',
                "dataField": 'totalReceivingQty',
                "caption":   lang.DPMO_RECEIVING_QUANTITY,
            },
            {
				"id":	'bySupplierGrid61',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }
}