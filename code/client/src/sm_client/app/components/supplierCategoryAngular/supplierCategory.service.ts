import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DuplicateSrCategoryResponseDTO } from "../../common/dataservice/dto/duplicateSrCategoryResponseDTO.model";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "../../common/dataservice/dto/memoResponseDTO.model";
import { SrCategoryListRequestDTO } from "../../common/dataservice/dto/srCategoryListRequestDTO.model";
import { SrCategoryListResponseDTO } from "../../common/dataservice/dto/srCategoryListResponseDTO.model";
import { SrCategoryRequestDTO } from "../../common/dataservice/dto/srCategoryRequestDTO.model";
import { SrCategoryResponseDTO } from "../../common/dataservice/dto/srCategoryResponseDTO.model";
import { SrCategoryUpdateRequestDTO } from "../../common/dataservice/dto/srCategoryUpdateRequestDTO.model";
import { SrCategoryUpdateResponseDTO } from "../../common/dataservice/dto/srCategoryUpdateResponseDTO.model";
import { TipGridColumn } from "../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class SupplierCategoryService {
    constructor(private angularDataService: AngularDataService) {};

    getSupplierCategoryListData(params: SrCategoryListRequestDTO): Observable<SrCategoryListResponseDTO> {
        return this.angularDataService.getSupplierList(params).pipe(map(response => response.body));
    }

    getSupplierHistoryCommentsData(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getSupplierHistoryComments(params).pipe(map(response => response.body));
    }

    getSrCategoryData(params: SrCategoryRequestDTO): Observable<SrCategoryResponseDTO> {
        return this.angularDataService.getSrCategoryData(params).pipe(map(response => response.body));
    }

    saveSrCategory(params: SrCategoryUpdateRequestDTO): Observable<SrCategoryUpdateResponseDTO> {
        return this.angularDataService.saveSrCategory(params).pipe(map(response => response.body));
    }

    deleteSrCategory(params: SrCategoryUpdateRequestDTO): Observable<SrCategoryUpdateResponseDTO> {
        return this.angularDataService.deleteSrCategory(params).pipe(map(response => response.body));
    }

    checkForDupplicateCategory(params: SrCategoryRequestDTO): Observable<DuplicateSrCategoryResponseDTO> {
        return this.angularDataService.checkForDupplicateCategory(params).pipe(map(response => response.body));
    }

    getDispositionScaleFactorsGridColumns(lang: Map<string, string>, checkForDups): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing":    false,
                "alignment":       'center',
                "dataField":       'ncDisposition',
                "caption":         lang['NC_DISPOSITION'], //'NC Disposition'
                "validationRules": [
                    {
                        "type": 'required'
                    },
                    {
                        "type":               'custom',
                        "validationCallback": checkForDups
                    }
                ],
            },
            {
                "alignment":       'center',
                "dataField":       'scaleFactor',
                "dataType":        'number',
                "format":          "#,##0.##",
                "validationRules": [ {
                    "type": 'required'
                } ],
                "caption":       lang['NC_SCALE_FACTOR'], //'Scale Factor'
                "editorOptions": {
                    "min": 0.99,
                    "max": 9.99
                }
            }
        ];
        return columns;
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "caption":   lang['SR_CATEGORY']
            },
            {
                "alignment": 'center',
                "dataField": 'srCategoryDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'srCategoryRev',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

    getReceivingScaleFactorsGridColumns(lang: Map<string, string>, checkForDups): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing":    false,
                "alignment":       'center',
                "dataField":       'daysEarlyLate',
                "caption":         lang['DAYS_EARLY_LATE'], //'Days(Early/Late)'
                "dataType":        'number',
                "validationRules": [ {
                    "type": 'required'
                },
                {
                    "type":               'custom',
                    "validationCallback": checkForDups
                }
                ],
                "editorOptions": {
                    "min": -999,
                    "max": 5500
                }
            },
            {
                "alignment":       'center',
                "dataField":       'scaleFactor',
                "caption":         lang['SCALE_FACTOR'], //'Scale Factor'
                "dataType":        'number',
                "format":          "#,##0.##",
                "validationRules": [ {
                    "type": 'required'
                } ],
                "editorOptions": {
                    "min": 0.99,
                    "max": 9.99
                }
            }
        ];
        return columns;
    }

    getPOScaleFactorsGridColumns(lang: Map<string, string>, checkForDups): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing":    false,
                "alignment":       'center',
                "dataField":       'daysEarlyLate',
                "caption":         lang['DAYS_EARLY_LATE'], //'Days(Early/Late)'
                "dataType":        'number',
                "validationRules": [ {
                    "type": 'required'
                },
                {
                    "type":               'custom',
                    "validationCallback": checkForDups
                } ],
                "editorOptions": {
                    "min": -999,
                    "max": 5500
                }
            },
            {
                "alignment":       'center',
                "dataField":       'scaleFactor',
                "caption":         lang['SCALE_FACTOR'], //'Scale Factor'
                "dataType":        'number',
                "format":          "#,##0.##",
                "validationRules": [ {
                    "type": 'required'
                } ],
                "editorOptions": {
                    "min": 0.99,
                    "max": 9.99
                }
            }
        ];
        return columns;
    }

    getHistoryGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "caption":   lang['SR_CATEGORY']
            },
            {
                "alignment": 'center',
                "dataField": 'srCategoryDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'srCategoryRev',
                "caption":   lang['REVISION']
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang['REVISED_BY'],
                // "cellTemplate": (container, options) => {
                //     if (options.data.revisedBy) {
                //         container.append(`${options.data.revisedBy} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownHistoryRevisedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'useNcScales',
                "caption":   lang['USE_NC_DISPOSITION_SCALE_FACTOR']
            },
            {
                "alignment": 'center',
                "dataField": 'ncWeightPieces',
                "caption":   lang['NONCONFORMANCE_WEIGHT_PIECES']
            },
            {
                "alignment": 'center',
                "dataField": 'ncWeightLots',
                "caption":   lang['NONCONFORMANCE_WEIGHT_LOTS']
            },
            {
                "alignment": 'center',
                "dataField": 'dateForDelivery',
                "caption":   lang['DATE_TYPE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'FBussCode',
                "caption":   lang['ADJ_FACTOR_BUS_CODE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'FLaborType',
                "caption":   lang['ADJ_FACTOR_LABOR_TYPE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'FQualityRate',
                "caption":   lang['ADJ_FACTOR_QUAL_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'FDeliveryRate',
                "caption":   lang['ADJ_FACTOR_DELIVERY_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'FPriceRate',
                "caption":   lang['ADJ_FACTOR_PRICE_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'FOtherRate',
                "caption":   lang['ADJ_FACTOR_OTHER_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'RBussCode',
                "caption":   lang['OVR_SET_BUS_CODE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'RLaborType',
                "caption":   lang['OVR_SET_LABOR_TYPE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'RQualityRate',
                "caption":   lang['OVR_SET_QUAL_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'RDeliveryRate',
                "caption":   lang['OVR_SET_DELIVERY_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'RPriceRate',
                "caption":   lang['OVR_SET_PRICE_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ROtherRate',
                "caption":   lang['OVR_SET_OTHER_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'RNcRec',
                "caption":   lang['OVR_SET_RECEIVE_NC_WEIGHT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'RNcProd',
                "caption":   lang['OVR_SET_PROC_NC_WEIGHT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'QBussCode',
                "caption":   lang['QUAL_SET_BUS_CODE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'QLaborType',
                "caption":   lang['QUAL_SET_LABOR_TYPE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'QQualityRate',
                "caption":   lang['QUAL_SET_QUAL_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'QDeliveryRate',
                "caption":   lang['QUAL_SET_DELIVERY_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'QPriceRate',
                "caption":   lang['QUAL_SET_PRICE_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'QOtherRate',
                "caption":   lang['QUAL_SET_OTHER_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'QRiDel',
                "caption":   lang['QUAL_SET_RI_DELIVER_WEIGHT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'QNcRec',
                "caption":   lang['QUAL_SET_RECEIVE_NC_WEIGHT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'RRiDel',
                "caption":   lang['RECEIVING_DELIVERY_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'poLineDeliveryWeightOverall',
                "caption":   lang['PO_LINE_DELIVERY_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'qualitativeAnalysisWeightOverall',
                "caption":   lang['QUALITATIVE_ANALYSIS_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'RRiQual',
                "caption":   lang['RI_QUALITY_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'finalNcRatingWeightOverall',
                "caption":   lang['FINAL_NC_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'RCa',
                "caption":   lang['FINAL_CA_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'dpmoWeightOverall',
                "caption":   lang['DEFECTS_PER_MILLION_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'QNcProd',
                "caption":   lang['QUAL_SET_PROD_NC_WEIGHT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'caPoints',
                "caption":   lang['POINTS_TO_BE_SUBTRACTED_FOR_EACH_CORRECTIVE_ACTION_GENERATED']
            },
            {
                "alignment": 'center',
                "dataField": 'caLatePoints',
                "caption":   lang['POINTS_TO_BE_SUBTRACTED_FOR_EACH_LATE_RESPONSE_TO_A_CORRECTIVE_ACTION']
            },
            {
                "alignment": 'center',
                "dataField": 'caLateFlwPnts',
                "caption":   lang['POINTS_TO_BE_SUBTRACTED_FOR_EACH_LATE_ACTION_ON_A_CORRECTIVE_ACTION']
            },
            {
                "alignment": 'center',
                "dataField": 'includeLateTasks',
                "caption":   lang['INCLUDE_LATE_TASK_PLANNING_TASKS_WHEN_ACTION_DUE_POINTS_ARE_BEING_SUBTRACTED']
            },
            {
                "alignment": 'center',
                "dataField": 'receivingDeliveryWeight',
                "caption":   lang['RECEIVING_DELIVERY_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'poLineDeliveryWeight',
                "caption":   lang['PO_LINE_DELIVERY_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'qualitativeAnalysisWeight',
                "caption":   lang['QUALITATIVE_ANALYSIS_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'QRiQual',
                "caption":   lang['RI_QUALITY_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'finalNcRatingWeight',
                "caption":   lang['FINAL_NC_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'QCa',
                "caption":   lang['FINAL_CA_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'dpmoWeight',
                "caption":   lang['DEFECTS_PER_MILLION_RATING_WEIGHT']
            },
            {
                "alignment": 'center',
                "dataField": 'caAllowNegative',
                "caption":   lang['CA_ALLOW_NEGATIVE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'riWeightLots',
                "caption":   lang['QUALITY_WEIGHTING_LOTS']
            },
            {
                "alignment": 'center',
                "dataField": 'riWeightPieces',
                "caption":   lang['QUALITY_WEIGHTING_PIECES']
            },
            {
                "alignment": 'center',
                "dataField": 'ncpWeightLots',
                "caption":   lang['NC_PROD_LOTS'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncpWeightPieces',
                "caption":   lang['NC_PROD_PIECES'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncrWeightLots',
                "caption":   lang['NC_RECEIVE_LOTS'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncrWeightPieces',
                "caption":   lang['NC_RECEIVE_PIECES'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncDetailsOnLett',
                "caption":   lang['NC_DETAILS_ON_LETT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'valueForNoActiv',
                "caption":   lang['VALUE_FOR_NO_ACTIV'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'valueForNoRecpt',
                "caption":   lang['VALUE_FOR_NO_RECPT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'menucopyright',
                "caption":   lang['MENUCOPYRIGHT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'earlyShipDays',
                "caption":   lang['DELIVERY_WINDOW_ALLOW_EARLY']
            },
            {
                "alignment": 'center',
                "dataField": 'lateShipDays',
                "caption":   lang['DELIVERY_WINDOW_ALLOW_LATE']
            },
            {
                "alignment": 'center',
                "dataField": 'rtngTypeOnLett',
                "caption":   lang['RTNG_TYPE_ON_LETT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'suplStatForCalc',
                "caption":   lang['SUPL_STAT_FOR_CALC'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'riDeliveryDate',
                "dataType":  'date',
                "caption":   lang['RI_DELIVERY_DATE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'winOrScaleDel',
                "caption":   lang['RATE_METHOD']
            },
            {
                "alignment": 'center',
                "dataField": 'recPurchaseTypes',
                "caption":   lang['EXCLUDE_RECEIVERS_WITH_THIS_BUYER']
            },
            {
                "alignment": 'center',
                "dataField": 'certCreditAmount',
                "caption":   lang['DOLLAR_AMOUNT']
            },
            {
                "alignment": 'center',
                "dataField": 'certCreditPercnt',
                "caption":   lang['PERCENTAGE']
            },
            {
                "alignment": 'center',
                "dataField": 'bidcalcUseRate',
                "caption":   lang['NOTIFICATION_RATING']
            },
            {
                "alignment": 'center',
                "dataField": 'riDelivPieces',
                "caption":   lang['DELIVERY_WEIGHTING_PIECES']
            },
            {
                "alignment": 'center',
                "dataField": 'riDelivLots',
                "caption":   lang['DELIVERY_WEIGHTING_LOTS']
            },
            {
                "alignment":    'center',
                "dataField":    'ratingAlertUser',
                "caption":      lang['EMAIL_RECIPIENT_LOGINID'],
                // "cellTemplate": (container, options) => {
                //     if (options.data.ratingAlertUser) {
                //         container.append(`${options.data.ratingAlertUser} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownEmailRecipientLoginId(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'alertRatingPercnt',
                "caption":   lang['SENDING_ALERT_NOTIFICATION']
            },
            {
                "alignment": 'center',
                "dataField": 'alertUseRate',
                "caption":   lang['ALERT_USE_RATE']
            },
            {
                "alignment": 'center',
                "dataField": 'gblDlvrPrfmTrgt',
                "caption":   lang['DEFAULT_DELIVERY_TARGET']
            },
            {
                "alignment": 'center',
                "dataField": 'gblQltyPrfmTrgt',
                "caption":   lang['DEFAULT_PERFORMANCE_TARGET']
            },
            {
                "alignment": 'center',
                "dataField": 'pnValidate',
                "caption":   lang['VALIDATE_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'capabilityValidate',
                "caption":   lang['VALIDATE_CAPABILITY']
            },
            {
                "alignment": 'center',
                "dataField": 'vendorTypeValidate',
                "caption":   lang['VALIDATE_VENDOR']
            },
            {
                "alignment": 'center',
                "dataField": 'commodityValidate',
                "caption":   lang['VALIDATE_COMMODITY']
            },
            {
                "alignment": 'center',
                "dataField": 'partStatusEffectiveFrom',
                "caption":   lang['PART_STATUS_EFFECTIVE_FROM']
            },
            {
                "alignment": 'center',
                "dataField": 'partStatusEffectiveTo',
                "caption":   lang['PART_STATUS_EFFECTIVE_TO']
            },
            {
                "name":      "qualUsesReceivedDate",
                "alignment": 'center',
                "dataField": 'qualUsesDateRec',
                "caption":   lang['QUAL_USES_RECEIVED_DATE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'caStatusRate',
                "caption":   lang['CA_STATUS_RATE'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'useWorkDays',
                "caption":   lang['USE_WORK_DAYS'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'srCertFromSmPn',
                "caption":   lang['EVALUATE_CERTIFICATION_VALUE_FROM_SUPPLIER_MASTER_PART_NUM_OR_BOTH']
            },
            {
                "alignment": 'center',
                "dataField": 'useCaCcaCode',
                "caption":   lang['USE_CAUSE_CODE_FOR_COUNT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'valueForNoMonth',
                "caption":   lang['VAL_FOR_NO_MONTH'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'recalcCaDateReq',
                "caption":   lang['RECALC_CA_DUE_ON_STAT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncAllowNegative',
                "caption":   lang['NC_ALLOW_NEG'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'calcActiveOrCal',
                "caption":   lang['USE_ACTIVE_OR_CALENDAR_MONTHS_WHEN_PROCESSING_BLENDED_RATINGS']
            },
            {
                "alignment": 'center',
                "dataField": 'alwNcpcsGtNcqty',
                "caption":   lang['NC_ALLOW_LINE_QTY_EXCEED'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'valueForDormant',
                "caption":   lang['VAL_FOR_DORMANT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'nullDateOntime',
                "caption":   lang['TREAT_BLANK_DATES_AS_ON_TIME']
            },
            {
                "alignment": 'center',
                "dataField": 'dormantInactiveMonths',
                "caption":   lang['CONSIDER_A_SUPPLIER_DORMANT_WHEN_THE_NUMBER_OF_CONSECUTIVE_INACTIVE_MONTHS_N_OR_A']
            },
            {
                "alignment": 'center',
                "dataField": 'commentsMtsn',
                "caption":   lang['COMMENTS_MTSN'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'attachmentGrp',
                "caption":   lang['ATTACH_GROUP'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'excludeReceiversWithBuyer',
                "caption":   lang['EX_RECEIVER_WITH_BUYER'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'useInSkipLot',
                "caption":   lang['USE_IN_SKIP_LOT'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'skipLotRequiredRating',
                "caption":   lang['SKIP_LOT_REQ_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'skipLotUseRating',
                "caption":   lang['SKIP_LOT_USE_RATING'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'skipFrequency',
                "caption":   lang['SKIP_LOTS'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'qualLotsReq',
                "caption":   lang['QUALIFYING_LOTS_REQUESTED'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'overrideDays',
                "caption":   lang['OVERRIDE_NUMBER_OF_DAYS'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'lowRatingDisableSkipLot',
                "caption":   lang['TURN_OFF_SKIP_LOT_FOR_SUPPLIERS_PARTS'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'lowRatingResetQualLots',
                "caption":   lang['RESET_QUAL_LOTS_TO_ZERO_FOR_SUPPLIERS_PARTS'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'useRecDateScheduled',
                "caption":   lang['RECEIVING_DATE_SCHEDULED']
            },
            {
                "alignment": 'center',
                "dataField": 'useRecDatePromised',
                "caption":   lang['RECEIVING_DATE_ORIGINALLY_PROMISED']
            },
            {
                "alignment": 'center',
                "dataField": 'useRecDateMRP',
                "caption":   lang['RECEIVING_DATE_MRP_NEEDED']
            },
            {
                "alignment": 'center',
                "dataField": 'poRateMethod',
                "caption":   lang['PO_RATE_METHOD']
            },
            {
                "alignment": 'center',
                "dataField": 'poPurchaseTypes',
                "caption":   lang['ALLOW_RECEIVERS_WITH_PURCHASE_TYPE']
            },
            {
                "name":      "qualUsesDateRec",
                "alignment": 'center',
                "dataField": 'qualUsesDateRec',
                "caption":   lang['QUAL_USES_DATE_REC'],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'usePoDateScheduled',
                "dataType":  'date',
                "caption":   lang['PO_DATE_SCHEDULED']
            },
            {
                "alignment": 'center',
                "dataField": 'usePoDatePromised',
                "dataType":  'date',
                "caption":   lang['PO_DATE_ORIGINALLY_PROMISED']
            },
            {
                "alignment": 'center',
                "dataField": 'usePoDateMRP',
                "dataType":  'date',
                "caption":   lang['PO_DATE_MRP_NEEDED']
            },
            {
                "alignment": 'center',
                "dataField": 'poDelivPieces',
                "caption":   lang['PO_DELIVERY_PIECES']
            },
            {
                "alignment": 'center',
                "dataField": 'poDelivLots',
                "caption":   lang['PO_DELIVERY_LOTS']
            },
            {
                "alignment": 'center',
                "dataField": 'poNullDateOntime',
                "caption":   lang['PO_TREAT_BLANK_DATES_AS_ON_TIME']
            },
            {
                "alignment": 'center',
                "dataField": 'poEarlyShipDays',
                "caption":   lang['PO_DELIVERY_WINDOW_ALLOW_EARLY']
            },
            {
                "alignment": 'center',
                "dataField": 'poLateShipDays',
                "caption":   lang['PO_DELIVERY_WINDOW_ALLOW_LATE']
            },
            {
                "alignment":    'center',
                "dataField":    'defaultInternalContact1',
                "caption":      lang['INTERNAL_CONTACT'],
                // "cellTemplate": (container, options) => {
                //     if (options.data.defaultInternalContact1) {
                //         container.append(`${options.data.defaultInternalContact1} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownInternalContact1(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment":    'center',
                "dataField":    'defaultInternalContact2',
                "caption":      lang['INTERNAL_CONTACT2'],
                // "cellTemplate": (container, options) => {
                //     if (options.data.defaultInternalContact2) {
                //         container.append(`${options.data.defaultInternalContact2} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownInternalContact2(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            }
        ];
        return columns;
    }

    getQualitativeScaleFactorsGridColumns(lang: Map<string, string>, checkForDups): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing":    false,
                "alignment":       'center',
                "dataField":       'qicCode',
                "caption":         lang['QUALITATIVE_INDICATOR_CODE'],
                "validationRules": [ {
                    "type": 'required'
                },
                {
                    "type":               'custom',
                    "validationCallback": checkForDups
                } ],
            },
            {
                "alignment":       'center',
                "dataField":       'qicWeight',
                "caption":         lang['WEIGHT'],
                "dataType":        'number',
                "format":          "#,##0.##",
                "validationRules": [ {
                    "type": 'required'
                } ],
                "editorOptions": {
                    "min": 0,
                    "max": 100
                }
            }
        ];
        return columns;
    }
}
