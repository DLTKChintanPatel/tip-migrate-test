
export interface SupplierRating {
    businessUnit?: string;
    supplier?: string;
    siteCode?: string;
    ratingMonth?: number;
    ratingYear?: number;
    
    piecesReject?: number;
    piecesPercentAccept?: number;
    lotAccept?: number;
    lotReject?: number;
    lotPercentAccept?: number;
    riQuality?: number;
    
    piecesEarly?: number;
    piecesLate?: number;
    lotTotal?: number;
    lotEarly?: number;
    lotLate?: number;
    percentEarly?: number;
    percentLate?: number;
    riDelivery?: number;

    poQtyReceived?: number;
    poQtyOutstanding?: number;
    poQtyEarly?: number;
    poQtyLate?: number;
    poPercentOutstanding?: number;
    poPercentEarly?: number;
    poPercentLate?: number;
    poDelivery?: number;
  
    ncOverallLots?: number;
    ncOverall?: number;
    ncOverallFinal?: number;

    caTaskPlanLateAction?: number;
    caLateResponse?: number;
    caTotal?: number;
    caPenalty?: number;
    caRate?: number;
   
    totalReceivingQty?: number;
    totalDefectQty?: number;
    yieldPercent?: number;
    dpmo?: number;

    quality3Month?: number;
    quality6Month?: number;
    quality12Month?: number;

    delivery3Month?: number;
    delivery6Month?: number;
    delivery12Month?: number;
   
    overall3Month?: number;
    overall6Month?: number;
    overall12Month?: number;
   
    riActivity?: string;
    riQualityActivity?: string;
    poActivity?: string;
    ncActivity?: string;
    legacyActivity?: string;

    commodity?: string;
}