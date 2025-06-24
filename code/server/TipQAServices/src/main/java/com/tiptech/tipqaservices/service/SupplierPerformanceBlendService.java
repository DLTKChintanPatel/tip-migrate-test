// LINT_TAG 3289E30BD73BD8935ACF0942B80F98F8FED14141E2C6F337BACB81F88735124F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierPerformanceBlendDAO;
import com.tiptech.tipqadatamodel.domain.SpBlendMonthMatrix;
import com.tiptech.tipqadatamodel.domain.SpBlendMonthSummary;
import com.tiptech.tipqadatamodel.domain.SpBlendRate;
import com.tiptech.tipqadatamodel.domain.SpCaDemerit;
import com.tiptech.tipqadatamodel.domain.SpCaRate;
import com.tiptech.tipqadatamodel.domain.SpDelivery;
import com.tiptech.tipqadatamodel.domain.SpNcRate;
import com.tiptech.tipqadatamodel.domain.SpPoDelivery;
import com.tiptech.tipqadatamodel.domain.SpQualitative;
import com.tiptech.tipqadatamodel.domain.SpQuality;
import com.tiptech.tipqadatamodel.domain.SpRIDelivery;
import com.tiptech.tipqadatamodel.domain.SpRIQuality;
import com.tiptech.tipqadatamodel.domain.SpRatingResult;
import com.tiptech.tipqadatamodel.domain.SpSupplierSearch;
import com.tiptech.tipqadatamodel.domain.SpxDelivery;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

//import org.springframework.beans.BeanUtils;

/**
 *
 * @author mob
 */
@Service(value = "SupplierPerformanceBlendService")
@Scope("singleton")
public class SupplierPerformanceBlendService {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceBlendService.class);
    
    @Autowired
    private SupplierPerformanceBlendDAO supplierPerformanceBlendDAO;
    
    /* send siteCode as "" if not managed by site */
    private List<SupplierRating> getSupplierRatesForBlendRating(SupplierPerformanceRequestDTO request,
            SrSetup srSetup, SpSupplierSearch spSupplierSearch, EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH blendMonth, 
            Boolean bySiteCode, String siteCode) {
        
        String calcByActiveOrCalendar = srSetup.getCalcActiveOrCal();

        int startYear = Integer.parseInt(request.getRatingYear());
        int startMonth = Integer.parseInt(request.getRatingMonth());
        long targetMonths;
        if ("A".equals(calcByActiveOrCalendar)) {
            targetMonths = srSetup.getDormantInactiveMonths();
        }
        else {  //calendar months...use only the month range passed and don't include current month
            targetMonths = blendMonth.getValue() - 1; 
        }
        
        Date activityDateLimit = DateUtils.truncate(DateUtils.addOrSubtractMonths(
                DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonths));
        
        //endYear and endMonth are in the past
        int endYear = DateUtils.getYearFromDate(activityDateLimit);
        int endMonth = DateUtils.getMonthFromDate(activityDateLimit);
        
        List<SupplierRating> blendRateList = supplierPerformanceBlendDAO.getSupplierRatesForBlendRating(
            spSupplierSearch.getCalcType(), 
            request.getBusinessUnit(), 
            spSupplierSearch.getSupplier(), 
            siteCode,
            startYear, 
            startMonth,
            endYear, 
            endMonth, 
            spSupplierSearch.getPartNumber(), 
            spSupplierSearch.getCommodity(),
            bySiteCode,
            null);
        
        return blendRateList;
    }
    
    private void setRIDeliveryBlendRates(SpBlendRate blendRate, SupplierRating vendorBlend) {
        //RiDelivery
        SpDelivery riDelPc = blendRate.getRiDelivery().getDeliveryPieces();

        if (vendorBlend.getPiecesTotal() != null) {
            if (riDelPc.getQtyTotal() != null) {
                riDelPc.setQtyTotal(riDelPc.getQtyTotal().add(vendorBlend.getPiecesTotal()));
            } else {
                riDelPc.setQtyTotal(vendorBlend.getPiecesTotal());
            }
        }

        if (vendorBlend.getPiecesEarly() != null) {
            if (riDelPc.getQtyEarly() != null) {
                riDelPc.setQtyEarly(riDelPc.getQtyEarly().add(vendorBlend.getPiecesEarly()));
            } else {
                riDelPc.setQtyEarly(vendorBlend.getPiecesEarly());
            }
        }

        if (vendorBlend.getPiecesLate() != null) {
            if (riDelPc.getQtyLate() != null) {
                riDelPc.setQtyLate(riDelPc.getQtyLate().add(vendorBlend.getPiecesLate()));
            } else {
                riDelPc.setQtyLate(vendorBlend.getPiecesLate());
            }
        }

        SpDelivery riDelLot = blendRate.getRiDelivery().getDeliveryLots();

        if (vendorBlend.getLotTotal() != null) {
            if (riDelLot.getQtyTotal() != null) {
                riDelLot.setQtyTotal(riDelLot.getQtyTotal().add(vendorBlend.getLotTotal()));
            } else {
                riDelLot.setQtyTotal(vendorBlend.getLotTotal());
            }
        }

        if (vendorBlend.getLotEarly() != null) {
            if (riDelLot.getQtyEarly() != null) {
                riDelLot.setQtyEarly(riDelLot.getQtyEarly().add(vendorBlend.getLotEarly()));
            } else {
                riDelLot.setQtyEarly(vendorBlend.getLotEarly());
            }
        }

        if (vendorBlend.getLotLate() != null) {
            if (riDelLot.getQtyLate() != null) {
                riDelLot.setQtyLate(riDelLot.getQtyLate().add(vendorBlend.getLotLate()));
            } else {
                riDelLot.setQtyLate(vendorBlend.getLotLate());
            }
        }
    }

    private void setRIQualityBlendRate(SpRIQuality riQual, SupplierRating vendorBlend) {
        //RiQuality

        SpQuality riQualPcs = riQual.getQualityPieces();

        if (vendorBlend.getPiecesAccept() != null) {
            if (riQualPcs.getQtyAccepted() != null) {
                riQualPcs.setQtyAccepted(riQualPcs.getQtyAccepted().add(vendorBlend.getPiecesAccept()));
            } else {
                riQualPcs.setQtyAccepted(vendorBlend.getPiecesAccept());
            }
        }

        if (vendorBlend.getPiecesReject() != null) {
            if (riQualPcs.getQtyRejected() != null) {
                riQualPcs.setQtyRejected(riQualPcs.getQtyRejected().add(vendorBlend.getPiecesReject()));
            } else {
                riQualPcs.setQtyRejected(vendorBlend.getPiecesReject());
            }
        }
        SpQuality riQualLot = riQual.getQualityLots();

        if (vendorBlend.getLotAccept() != null) {
            if (riQualLot.getQtyAccepted() != null) {
                riQualLot.setQtyAccepted(riQualLot.getQtyAccepted().add(vendorBlend.getLotAccept()));
            } else {
                riQualLot.setQtyAccepted(vendorBlend.getLotAccept());
            }
        }

        if (vendorBlend.getLotReject() != null) {
            if (riQualLot.getQtyRejected() != null) {
                riQualLot.setQtyRejected(riQualLot.getQtyRejected().add(vendorBlend.getLotReject()));
            } else {
                riQualLot.setQtyRejected(vendorBlend.getLotReject());
            }
        }
    }

    private void setDPMOValues(SpRIQuality riQual, SupplierRating vendorBlend) {
        //DPMO
        if (vendorBlend.getTotalDefectQty() != null) {
            if (riQual.getTotalDefects() != null) {
                riQual.setTotalDefects(riQual.getTotalDefects().add(vendorBlend.getTotalDefectQty()));
            } else {
                riQual.setTotalDefects(vendorBlend.getTotalDefectQty());
            }
        }

        if (vendorBlend.getTotalOpportunityCount() != null) {
            if (riQual.getTotalOpportunityCount() != null) {
                riQual.setTotalOpportunityCount(riQual.getTotalOpportunityCount().add(vendorBlend.getTotalOpportunityCount()));
            } else {
                riQual.setTotalOpportunityCount(vendorBlend.getTotalOpportunityCount());
            }
        }

        if (vendorBlend.getTotalReceivingQty() != null) {
            if (riQual.getTotalQty() != null) {
                riQual.setTotalQty(riQual.getTotalQty().add(vendorBlend.getTotalReceivingQty()));
            } else {
                riQual.setTotalQty(vendorBlend.getTotalReceivingQty());
            }
        }
    }

    private void setPODeliveryBlendRate(SpBlendRate blendRate, SupplierRating vendorBlend) {
        //PoDelivery
        SpxDelivery poDel = blendRate.getPoDelivery().getDeliveryPieces();

        if (vendorBlend.getPoQtyOrdered() != null) {
            if (poDel.getQtyOrdered() != null) {
                poDel.setQtyOrdered(poDel.getQtyOrdered().add(vendorBlend.getPoQtyOrdered()));
            } else {
                poDel.setQtyOrdered(vendorBlend.getPoQtyOrdered());
            }
        }

        if (vendorBlend.getPoQtyReceived() != null) {
            if (poDel.getQtyTotal() != null) {
                poDel.setQtyTotal(poDel.getQtyTotal().add(vendorBlend.getPoQtyReceived()));
            } else {
                poDel.setQtyTotal(vendorBlend.getPoQtyReceived());
            }
        }

        if (vendorBlend.getPoQtyEarly() != null) {
            if (poDel.getQtyEarly() != null) {
                poDel.setQtyEarly(poDel.getQtyEarly().add(vendorBlend.getPoQtyEarly()));
            } else {
                poDel.setQtyEarly(vendorBlend.getPoQtyEarly());
            }
        }

        if (vendorBlend.getPoQtyLate() != null) {
            if (poDel.getQtyLate() != null) {
                poDel.setQtyLate(poDel.getQtyLate().add(vendorBlend.getPoQtyLate()));
            } else {
                poDel.setQtyLate(vendorBlend.getPoQtyLate());
            }
        }
    }

    private void setCABlendRate(SpBlendRate blendRate, SupplierRating vendorBlend) {
        //CA
        SpCaDemerit demerit = blendRate.getCaRate().getDemerit();

        if (vendorBlend.getCaLateAction() != null) {
            if (demerit.getLateAction() != null) {
                demerit.setLateAction(demerit.getLateAction().add(vendorBlend.getCaLateAction()));
            } else {
                demerit.setLateAction(vendorBlend.getCaLateAction());
            }
        }

        if (vendorBlend.getCaTaskPlanLateAction() != null) {
            if (demerit.getTaskPlanLateAction() != null) {
                demerit.setTaskPlanLateAction(demerit.getTaskPlanLateAction().add(vendorBlend.getCaTaskPlanLateAction()));
            } else {
                demerit.setTaskPlanLateAction(vendorBlend.getCaTaskPlanLateAction());
            }
        }

        if (vendorBlend.getCaLateResponse() != null) {
            if (demerit.getLateResponse() != null) {
                demerit.setLateResponse(demerit.getLateResponse().add(vendorBlend.getCaLateResponse()));
            } else {
                demerit.setLateResponse(vendorBlend.getCaLateResponse());
            }
        }

        if (vendorBlend.getCaTotal() != null) {
            if (demerit.getQtyTotal() != null) {
                demerit.setTotalQty(demerit.getQtyTotal().add(vendorBlend.getCaTotal()));
            } else {
                demerit.setTotalQty(vendorBlend.getCaTotal());
            }
        }
    }

    private void setNCBlendRate(SpBlendRate blendRate, SupplierRating vendorBlend) {
        //NC
        SpNcRate ncRate = blendRate.getNcRate();

        if (vendorBlend.getNcOverallPieces() != null) {
            if (ncRate.getNcPcsEval() != null) {
                ncRate.setNcPcsEval(ncRate.getNcPcsEval().add(vendorBlend.getNcOverallPieces()));
            } else {
                ncRate.setNcPcsEval(vendorBlend.getNcOverallPieces());
            }
        }

        if (vendorBlend.getNcOverallLots() != null) {
            if (ncRate.getNcLotsEval() != null) {
                ncRate.setNcLotsEval(ncRate.getNcLotsEval().add(vendorBlend.getNcOverallLots()));
            } else {
                ncRate.setNcLotsEval(vendorBlend.getNcOverallLots());
            }
        }
    }

    private void setQualitativeBlendRate(SpBlendRate blendRate, SupplierRating vendorBlend) {
        //qualitative
        SpQualitative qualitative = blendRate.getQualitativeRate();
        if (vendorBlend.getQmiOverall() != null) {
            if (qualitative.getTotalScore() != null) {
                qualitative.setTotalScore(qualitative.getTotalScore().add(vendorBlend.getQmiOverall()));
            } else {
                qualitative.setTotalScore(vendorBlend.getQmiOverall());
            }
        }

    }

    private void setBlendRate(SpBlendRate blendRate, SupplierRating vendorBlend) {

        setRIDeliveryBlendRates(blendRate, vendorBlend);
        SpRIQuality riQual = blendRate.getRiQuality();
        setRIQualityBlendRate(riQual, vendorBlend);
        setDPMOValues(riQual, vendorBlend);
        setPODeliveryBlendRate(blendRate, vendorBlend);
        setCABlendRate(blendRate, vendorBlend);
        setNCBlendRate(blendRate, vendorBlend);
        setQualitativeBlendRate(blendRate, vendorBlend);
    }

    private void calculateRiDeliveryBlendRate(SrSetup srSetup, SpBlendRate blendRate) {
        SpRIDelivery riDel = blendRate.getRiDelivery();
        SpDelivery riDelPc = riDel.getDeliveryPieces();
        SpDelivery riDelLot = riDel.getDeliveryLots();
        if (riDelLot.getQtyTotal().compareTo(BigDecimal.ZERO) > 0) {
            riDelPc.calculateEarly();
            riDelPc.calculateLate();
            riDelPc.calculateOnTime();
            riDelLot.calculateEarly();
            riDelLot.calculateLate();
            riDelLot.calculateOnTime();
            riDel.setWeightPieces(new BigDecimal(srSetup.getRiDelivPieces()));
            riDel.setWeightLots(srSetup.getRiDelivLots() != null ? new BigDecimal(srSetup.getRiDelivLots()) : BigDecimal.ZERO);
            riDel.calculate(riDelPc.getResultOnTime(), riDelLot.getResultOnTime());
        }
    }

    private void calculateRiQualityBlendRate(SrSetup srSetup, SpBlendRate blendRate) {
        SpRIQuality riQual = blendRate.getRiQuality();
        SpQuality riQualPc = riQual.getQualityPieces();
        SpQuality riQualLot = riQual.getQualityLots();
        riQualPc.calculate();
        riQualLot.calculate();
        if ((riQualPc.getResult().compareTo(BigDecimal.ZERO) > 0) 
                || (riQualLot.getResult().compareTo(BigDecimal.ZERO) > 0)) {
            riQual.setWeightPieces(srSetup.getRiWeightPieces() != null ? new BigDecimal(srSetup.getRiWeightPieces()) : BigDecimal.ZERO);
            riQual.setWeightLots(srSetup.getRiWeightLots() != null ? new BigDecimal(srSetup.getRiWeightLots()) : BigDecimal.ZERO);
            riQual.calculate(riQualPc.getResult(), riQualLot.getResult());
        }
    }
    
    private void calculatePoDeliveryBlendRate(SrSetup srSetup, SpBlendRate blendRate) {
        SpPoDelivery poDel = blendRate.getPoDelivery();
        SpxDelivery poDelPc = poDel.getDeliveryPieces();
        if (poDelPc.getQtyTotal().compareTo(BigDecimal.ZERO) > 0) {
            poDelPc.calculateEarly();
            poDelPc.calculateLate();
            poDelPc.calculateOnTime(poDelPc.getQtyOrdered());
            poDelPc.calculateOutstanding();
            poDelPc.calculateResultOutstanding();
            
            poDel.setWeightPieces(srSetup.getPoLineDeliveryWeightOverall());
            poDel.calculate(poDelPc.getQtyEarly(), poDelPc.getQtyLate(), poDelPc.getQtyOrdered());
            //poDel.calculate(poDelPc.getResultOnTime(), poDelPc.getQtyOrdered());
            //poDel.calculate(poDelPc.getResultOutstanding());
        }
    }

    private void calculateCaBlendRate(SrSetup srSetup, EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH blendMonth, SpBlendRate blendRate) {
        SpCaRate caRate = blendRate.getCaRate();
        SpCaDemerit demerit = caRate.getDemerit();
        if (demerit.getQtyTotal().compareTo(BigDecimal.ZERO) > 0) {
            demerit.calculate(srSetup.getCaPoints(), srSetup.getCaLateFlwPnts(), srSetup.getCaLatePoints());
            caRate.setMonthsFound(blendMonth.getValue());
            caRate.calculate();
        }
    }

    private void calculateNcBlendRate(SrSetup srSetup, SpBlendRate blendRate) {
        //Note: This code can be refactored if SupplierPerformanceService do the
        // calculations in a separate method.
        SpNcRate ncRate = blendRate.getNcRate();
        SpDelivery riDelPc = blendRate.getRiDelivery().getDeliveryPieces();
        SpDelivery riDelLot = blendRate.getRiDelivery().getDeliveryLots();
        SpQuality riQualPc = blendRate.getRiQuality().getQualityPieces();
        SpQuality riQualLot = blendRate.getRiQuality().getQualityLots();
        if (ncRate.getNcLotsEval().compareTo(BigDecimal.ZERO) > 0) {
            if ("T".equals(srSetup.getQualUsesDateRec())) {
                ncRate.setTotalPieces(riDelPc.getQtyTotal());
                ncRate.setTotalLots(riDelLot.getQtyTotal());
            }
            else {
                ncRate.setTotalPieces(riQualPc.getQtyAccepted().add(riQualPc.getQtyRejected()));
                ncRate.setTotalLots(riQualLot.getQtyAccepted().add(riQualLot.getQtyRejected()));
            }
            ncRate.setWtPcs(!isNull(srSetup.getNcWeightPieces()) ? new BigDecimal(srSetup.getNcWeightPieces()) : BigDecimal.ZERO);
            ncRate.setWtlots(!isNull(srSetup.getNcWeightLots()) ? new BigDecimal(srSetup.getNcWeightLots()) : BigDecimal.ZERO);

            BigDecimal trueRating = BigDecimal.ZERO;
            BigDecimal finalRating = BigDecimal.ZERO;
            if (!(ncRate.getTotalPieces().compareTo(BigDecimal.ZERO) == 0)){
                trueRating = ((ncRate.getTotalPieces().subtract(ncRate.getNcPcsEval()))
                        .divide(ncRate.getTotalPieces(), 4, BigDecimal.ROUND_HALF_UP)).multiply(ncRate.getWtPcs()).setScale(2, BigDecimal.ROUND_HALF_UP);
            }
            if (!(ncRate.getTotalLots().compareTo(BigDecimal.ZERO) == 0)){
                trueRating = trueRating.add(((ncRate.getTotalLots().subtract(ncRate.getNcLotsEval())).
                        divide(ncRate.getTotalLots(), 4, BigDecimal.ROUND_HALF_UP)).multiply(ncRate.getWtlots()).setScale(2, BigDecimal.ROUND_HALF_UP));
            }
            if (!(trueRating.compareTo(BigDecimal.ZERO) < 0)){
                finalRating = trueRating;
            }
            ncRate.setTrueRating(trueRating);
            ncRate.setFinalRating(finalRating);
        }
    }
   
    private void calculateQualitativeBlendRate(int ratingMonths, SpBlendRate blendRate) {
        SpQualitative spQualitative = blendRate.getQualitativeRate();
        BigDecimal qicScore = BigDecimal.ZERO;
        if (ratingMonths > 0) {
            qicScore = spQualitative.getTotalScore().divide(BigDecimal.valueOf(ratingMonths), 2, BigDecimal.ROUND_HALF_UP);
        }
        spQualitative.setTotalScore(qicScore);
    }

    private void setBlendMonthSummary(SpBlendMonthSummary blendMonthSummary, SpBlendMonthMatrix blendMonthMatrix) {
        
        if (blendMonthMatrix == null || blendMonthSummary == null) {
            throw new IllegalArgumentException("Input arguments to this method are null");
        }

        BigDecimal receivingDlvyRate = ((blendMonthMatrix.getReceivingDeliveryRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getReceivingDeliveryRate());
        BigDecimal poLineDlvyRate = ((blendMonthMatrix.getPoLineDeliveryRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getPoLineDeliveryRate());
        blendMonthSummary.setDeliverySummary(receivingDlvyRate.add(poLineDlvyRate));

        BigDecimal qualitativeAnalysisRate = ((blendMonthMatrix.getQualitativeAnalysisRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getQualitativeAnalysisRate());
        BigDecimal qRiQual = ((blendMonthMatrix.getqRiQualRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getqRiQualRate());
        BigDecimal finalNcRate = ((blendMonthMatrix.getFinalNcRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getFinalNcRate());
        BigDecimal qCaRate = ((blendMonthMatrix.getqCaRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getqCaRate());
        BigDecimal dpmoRate = ((blendMonthMatrix.getDpmoRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getDpmoRate());

        blendMonthSummary.setQualitySummary(
                qualitativeAnalysisRate.add(qRiQual)
                        .add(finalNcRate)
                        .add(qCaRate)
                        .add(dpmoRate));

        BigDecimal rRiDelRate = ((blendMonthMatrix.getRRiDelRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getRRiDelRate());
        BigDecimal poLineDeliveryRateOverall = ((blendMonthMatrix.getPoLineDeliveryRateOverall() == null) ? BigDecimal.ZERO : blendMonthMatrix.getPoLineDeliveryRateOverall());
        BigDecimal qualitativeAnalysisRateOverall = ((blendMonthMatrix.getQualitativeAnalysisRateOverall() == null) ? BigDecimal.ZERO : blendMonthMatrix.getQualitativeAnalysisRateOverall());
        BigDecimal rRiQualRate = ((blendMonthMatrix.getRRiQualRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getRRiQualRate());
        BigDecimal finalNcRatingRateOverall = ((blendMonthMatrix.getFinalNcRatingRateOverall() == null) ? BigDecimal.ZERO : blendMonthMatrix.getFinalNcRatingRateOverall());
        BigDecimal rCaRate = ((blendMonthMatrix.getRCaRate() == null) ? BigDecimal.ZERO : blendMonthMatrix.getRCaRate());
        BigDecimal dpmoRateOverall = ((blendMonthMatrix.getDpmoRateOverall() == null) ? BigDecimal.ZERO : blendMonthMatrix.getDpmoRateOverall());

        blendMonthSummary.setOverallSummary(
                rRiDelRate.add(poLineDeliveryRateOverall)
                        .add(qualitativeAnalysisRateOverall)
                        .add(rRiQualRate)
                        .add(finalNcRatingRateOverall)
                        .add(rCaRate)
                        .add(dpmoRateOverall));
    }
            
    private void setBlendMonthMatrix(EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH blendMonth, SrSetup srSetup, SpRatingResult spSupplierRatingResult) {
        SpBlendMonthMatrix blendMonthMatrix;
        SpBlendMonthSummary blendMonthSummary;
        switch (blendMonth) {
            case THREE:
                blendMonthMatrix = spSupplierRatingResult.getBlendMonth3Matrix();
                blendMonthSummary = spSupplierRatingResult.getBlendMonth3Summary();
                break;
            case SIX:
                blendMonthMatrix = spSupplierRatingResult.getBlendMonth6Matrix();
                blendMonthSummary = spSupplierRatingResult.getBlendMonth6Summary();
                break;
            case TWELVE:
                blendMonthMatrix = spSupplierRatingResult.getBlendMonth12Matrix();
                blendMonthSummary = spSupplierRatingResult.getBlendMonth12Summary();
                break;
            default:  //1 month
                blendMonthMatrix = spSupplierRatingResult.getBlendMonth1Matrix();
                blendMonthSummary = spSupplierRatingResult.getBlendMonth1Summary();
                break;
        }
        
        /* Settings */
        /* Quality Settings */
        blendMonthMatrix.setqRiQual(srSetup.getQRiQual());  //1,2
        blendMonthMatrix.setDpmoWeight(srSetup.getDpmoWeight());  //4,2
        blendMonthMatrix.setFinalNcRatingWeight(srSetup.getFinalNcRatingWeight());  //5,2
        blendMonthMatrix.setqCa(srSetup.getQCa());  //6,2
        blendMonthMatrix.setQualitativeAnalysisWeight(srSetup.getQualitativeAnalysisWeight());  //7,2

        /* Delivery Settings */
        blendMonthMatrix.setReceivingDeliveryWeight(srSetup.getReceivingDeliveryWeight());  //2,4
        blendMonthMatrix.setPoLineDeliveryWeight(srSetup.getPoLineDeliveryWeight());  //3,4

        /* Overall Settings */
        blendMonthMatrix.setRRiQual(srSetup.getRRiQual());  //1,6
        blendMonthMatrix.setRRiDel(srSetup.getRRiDel());  //2,6
        blendMonthMatrix.setPoLineDeliveryWeightOverall(srSetup.getPoLineDeliveryWeightOverall());  //3,6
        blendMonthMatrix.setDpmoWeightOverall(srSetup.getDpmoWeightOverall());  //4,6
        blendMonthMatrix.setFinalNcRatingWeightOverall(srSetup.getFinalNcRatingWeightOverall());  //5,6
        blendMonthMatrix.setRCa(srSetup.getRCa());  //6,6
        blendMonthMatrix.setQualitativeAnalysisWeightOverall(srSetup.getQualitativeAnalysisWeightOverall());  //7,6
        
        /* Results */
        SpBlendRate blendRate = spSupplierRatingResult.getBlendRate();
        blendMonthMatrix.setRiQualityResult(blendRate.getRiQuality().getResult());
        blendMonthMatrix.setRiDeliveryResult(blendRate.getRiDelivery().getResult());
        blendMonthMatrix.setPoDeliveryResult(blendRate.getPoDelivery().getResult());
        blendMonthMatrix.setDpmoResult(blendRate.getRiQuality().getYieldPercent());
        blendMonthMatrix.setNcResult(blendRate.getNcRate().getFinalRating());
        blendMonthMatrix.setCaResult(blendRate.getCaRate().getResult());
        blendMonthMatrix.setQualitativeResult(blendRate.getQualitativeRate().getTotalScore());
        
        /* Delivery Ratings */
        blendMonthMatrix.setReceivingDeliveryRate(SpBlendRate.calculate(blendMonthMatrix.getRiDeliveryResult(), blendMonthMatrix.getReceivingDeliveryWeight()));
        blendMonthMatrix.setPoLineDeliveryRate(SpBlendRate.calculate(blendMonthMatrix.getPoDeliveryResult(), blendMonthMatrix.getPoLineDeliveryWeight()));
        
        /* Quaity Ratings */
        blendMonthMatrix.setQualitativeAnalysisRate(SpBlendRate.calculate(blendMonthMatrix.getQualitativeResult(), blendMonthMatrix.getQualitativeAnalysisWeight()));
        blendMonthMatrix.setqRiQualRate(SpBlendRate.calculate(blendMonthMatrix.getRiQualityResult(), blendMonthMatrix.getqRiQual()));
        blendMonthMatrix.setFinalNcRate(SpBlendRate.calculate(blendMonthMatrix.getNcResult(), blendMonthMatrix.getFinalNcRatingWeight()));
        blendMonthMatrix.setqCaRate(SpBlendRate.calculate(blendMonthMatrix.getCaResult(), blendMonthMatrix.getqCa()));
        blendMonthMatrix.setDpmoRate(SpBlendRate.calculate(blendMonthMatrix.getDpmoResult(), blendMonthMatrix.getDpmoWeight()));
        
        /* Overall Ratings */
        blendMonthMatrix.setRRiDelRate(SpBlendRate.calculate(blendMonthMatrix.getRiDeliveryResult(), blendMonthMatrix.getRRiDel()));
        blendMonthMatrix.setPoLineDeliveryRateOverall(SpBlendRate.calculate(blendMonthMatrix.getPoDeliveryResult(), blendMonthMatrix.getPoLineDeliveryWeightOverall()));
        blendMonthMatrix.setQualitativeAnalysisRateOverall(SpBlendRate.calculate(blendMonthMatrix.getQualitativeResult(), blendMonthMatrix.getQualitativeAnalysisWeightOverall()));
        blendMonthMatrix.setRRiQualRate(SpBlendRate.calculate(blendMonthMatrix.getRiQualityResult(), blendMonthMatrix.getRRiQual()));
        blendMonthMatrix.setFinalNcRatingRateOverall(SpBlendRate.calculate(blendMonthMatrix.getNcResult(), blendMonthMatrix.getFinalNcRatingWeightOverall()));
        blendMonthMatrix.setRCaRate(SpBlendRate.calculate(blendMonthMatrix.getCaResult(), blendMonthMatrix.getRCa()));
        blendMonthMatrix.setDpmoRateOverall(SpBlendRate.calculate(blendMonthMatrix.getDpmoResult(), blendMonthMatrix.getDpmoWeightOverall()));
        
        setBlendMonthSummary(blendMonthSummary, blendMonthMatrix);
        
    }

    /* 
    RI_ACTIVITY: 
        R: Receiving (Active)
        Q: Quality   (Active)
        D: Dormant   (Inactive)
        N: None      (Inactive)
    PO_ACTIVITY:
        P: PO    (Active)
        N: None (Inactive)
    NC_ACTIVITY: 
        A: NC   (Active)
        N: None (Inactive)
    */
    private boolean isSupplierActive(SpRatingResult spSupplierRatingResult) {
        EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE riActivity = spSupplierRatingResult.getRiDelivery().getActivity();
        EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE poActivity = spSupplierRatingResult.getPoDelivery().getActivity();
        EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE ncActivity = spSupplierRatingResult.getNcRate().getActivity();
        EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE riQualityActivity = spSupplierRatingResult.getRiQuality().getActivity();
        return EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE.equals(riActivity)
                    || EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.QUALITY.equals(riQualityActivity)
                    || EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.PO.equals(poActivity)
                    || EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.ACTIVITY_NC.equals(ncActivity);
    }

    private boolean isBlendSupplierMonthActive(SupplierRating blendSupplierRate) {
        EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE riActivity = EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.getByStringValue(blendSupplierRate.getRiActivity());
        EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE poActivity = EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.getByStringValue(blendSupplierRate.getPoActivity());
        EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE ncActivity = EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.getByStringValue(blendSupplierRate.getNcActivity());
        EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE riQualityActivity = EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.getByStringValue(blendSupplierRate.getRiQualityActivity());
        return EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.RECEIVE.equals(riActivity)
                || EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.QUALITY.equals(riQualityActivity)
                || EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.PO.equals(poActivity)
                || EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.ACTIVITY_NC.equals(ncActivity);
    }
    
    private void calculateBlend(SrSetup srSetup, SpRatingResult spSupplierRatingResult, 
            EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH blendMonth, List<SupplierRating> supplierBlendRecords
        ) throws InvocationTargetException, IllegalAccessException, Exception {
        
        int ratingMonthsFound = 0;
        SpBlendRate blendRate = spSupplierRatingResult.getBlendRate();

        SpRIDelivery resultRiDelivery = spSupplierRatingResult.getRiDelivery();
        SpRIQuality resultRiQuality = spSupplierRatingResult.getRiQuality();
        SpPoDelivery resultPoDelivery = spSupplierRatingResult.getPoDelivery();
        SpCaRate resultCaRate = spSupplierRatingResult.getCaRate();
        SpNcRate resultNcRate = spSupplierRatingResult.getNcRate();
        SpQualitative resultQualitative = spSupplierRatingResult.getQualitativeRate();
        
        String calcByActiveOrCalendar = srSetup.getCalcActiveOrCal();

        /* Need a deep copy of each Result object to the blended object so
            we don't updateRelation the actual values (ie CcRate, NcRate, etc */
        SpRIDelivery blendRiDelivery = resultRiDelivery.clone();
        SpRIQuality blendRiQuality = resultRiQuality.clone();
        SpPoDelivery blendPoDelivery = resultPoDelivery.clone();
        SpCaRate blendCaRate = resultCaRate.clone();
        SpNcRate blendNcRate = resultNcRate.clone();      
        SpQualitative blendQualitative = resultQualitative.clone();
        blendRate.setRiDelivery(blendRiDelivery);
        blendRate.setRiQuality(blendRiQuality);
        blendRate.setPoDelivery(blendPoDelivery);
        blendRate.setCaRate(blendCaRate);
        blendRate.setNcRate(blendNcRate);
        blendRate.setQualitativeRate(blendQualitative);
        /* ONE month rating can be directly fetched from already calculated and 
            stored in spSupplierRatingResult for the curent period */
        if (EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH.ONE.equals(blendMonth) || isSupplierActive(spSupplierRatingResult)) {
            ratingMonthsFound = 1;
        }

        if (!supplierBlendRecords.isEmpty() && (blendMonth.getValue() > EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH.ONE.getValue())) {
            SupplierRating vendorBlend = supplierBlendRecords.get(0);
            /* This is to avoid double counting the current month which we already included above. */
            if ((ratingMonthsFound == 1) && !isNull(vendorBlend)
                    && (vendorBlend.getRatingMonth() == spSupplierRatingResult.getBaseVendorRate().getRMnt())
                    && (vendorBlend.getRatingYear() == spSupplierRatingResult.getBaseVendorRate().getRYr())) {
                vendorBlend = (supplierBlendRecords.size() > 1) ? supplierBlendRecords.get(1): null;
            }
            /* Now do the rest of the months */
            if (!isNull(vendorBlend)) {
                for (int i = 0; i < supplierBlendRecords.size() && (ratingMonthsFound < blendMonth.getValue()); i++) {
                    vendorBlend = supplierBlendRecords.get(i);
                    
                    if ("C".equals(calcByActiveOrCalendar) || isBlendSupplierMonthActive(vendorBlend) ||
                            (!StringHelper.isNullorEmpty(vendorBlend.getLegacyActivity()) && "R".equals(vendorBlend.getLegacyActivity()))) {
                        ratingMonthsFound++;
                        setBlendRate(blendRate, vendorBlend);
                    }
                }
            } 
        }
        
        if (EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH.ONE.equals(blendMonth) && "A".equals(calcByActiveOrCalendar)) {
//            blendRiDelivery.setResult(resultRiDelivery.getResult());
//            blendRiQuality.setResult(resultRiQuality.getResult());
//            blendRiQuality.setDpmo(resultRiQuality.getDpmo());
//            blendPoDelivery.setResult(resultPoDelivery.getResult());
//            blendCaRate.setResult(resultCaRate.getResult());
//            blendNcRate.setTrueRating(resultNcRate.getTrueRating());
//            blendQualitative.setTotalScore(resultQualitative.getTotalScore());
        }
        else {
            calculateRiDeliveryBlendRate(srSetup, blendRate);
            calculateRiQualityBlendRate(srSetup, blendRate);
            /* DPMO variables totalDefects, totalOpportunityCount, and totalReceivingQty are already set
               So by calling .getDpmo() in setBlendMonthMatrix would calculate DPMO results */
            calculatePoDeliveryBlendRate(srSetup, blendRate);
            calculateCaBlendRate(srSetup, blendMonth, blendRate);
            calculateNcBlendRate(srSetup, blendRate);
            calculateQualitativeBlendRate(ratingMonthsFound, blendRate);
        }
        
        setBlendMonthMatrix(blendMonth, srSetup, spSupplierRatingResult);
        
        String msg = "in calculating Blended Ratings";
        if (ratingMonthsFound != blendMonth.getValue()) {
            if (ratingMonthsFound <= 0) {
                blendRate.setMessage(String.format("Warning: No rating periods in the %s Month Range were used %s", blendMonth.getValue(), msg));
            }
            else if (ratingMonthsFound == 1) {
                blendRate.setMessage(String.format("Warning: Only %s rating period in the %s Month Range was used %s", ratingMonthsFound, blendMonth.getValue(), msg));
            }
            else {
                blendRate.setMessage(String.format("Warning: Only %s rating periods in the %s Month Range were used %s", ratingMonthsFound, blendMonth.getValue(), msg));
            }
        }
        
    }
    
    public List<SupplierRating> executeBlendRating(SpSupplierSearch spSupplierSearch, 
            SupplierPerformanceRequestDTO request, SrSetup srSetup, SpRatingResult spSupplierRatingResult,
            Boolean bySiteCode, String siteCode) throws Exception {
        
        String calcByActiveOrCalendar = srSetup.getCalcActiveOrCal();

        List<SupplierRating> supplierBlendRecords = null;
        if ("A".equals(calcByActiveOrCalendar)) {
            supplierBlendRecords = getSupplierRatesForBlendRating(request, srSetup, 
                    spSupplierSearch, null, bySiteCode, siteCode);
        }

        for (EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH blendMonth : EnumTypes.SUPPLIER_PERFORMANCE_BLEND_MONTH.values()) {
            if ("C".equals(calcByActiveOrCalendar)) {
                supplierBlendRecords = getSupplierRatesForBlendRating(request, srSetup, 
                        spSupplierSearch, blendMonth, bySiteCode, siteCode);
            }
            calculateBlend(srSetup, spSupplierRatingResult, blendMonth, supplierBlendRecords);

        }
        
        return supplierBlendRecords;        
    }    
    
    
}

