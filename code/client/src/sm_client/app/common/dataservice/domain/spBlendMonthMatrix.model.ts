
export interface SpBlendMonthMatrix {
    receivingDeliveryWeight?: number;
    receivingDeliveryRate?: number;
    poLineDeliveryWeight?: number;
    poLineDeliveryRate?: number;
    qualitativeAnalysisWeight?: number;
    qualitativeAnalysisRate?: number;
    qRiQual?: number;
    qRiQualRate?: number;
    finalNcRatingWeight?: number;
    finalNcRate?: number;
    qCa?: number;
    qCaRate?: number;
    dpmoWeight?: number;
    dpmoRate?: number;
    RRiDel?: number;
    RRiDelRate?: number;
    poLineDeliveryWeightOverall?: number;
    poLineDeliveryRateOverall?: number;
    qualitativeAnalysisWeightOverall?: number;
    qualitativeAnalysisRateOverall?: number;
    RRiQual?: number;
    RRiQualRate?: number;
    finalNcRatingWeightOverall?: number;
    finalNcRatingRateOverall?: number;
    RCa?: number;
    RCaRate?: number;
    dpmoWeightOverall?: number;
    dpmoRateOverall?: number;
    riDeliveryResult?: number;
    riQualityResult?: number;
    poDeliveryResult?: number;
    dpmoResult?: number;
    ncResult?: number;
    caResult?: number;
    qualitativeResult?: number;
}