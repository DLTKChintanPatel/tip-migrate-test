// LINT_TAG 21FF7CBA45C60FF069C4F6063D2BFB804A614B3713635249F1C8AC8DCCA1B883
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
public class SpVendorRateBlend {
    
    private BaseVendorRate baseVendorRate;
    private String partNumber;
    private String commodity;
    private SrVendorRateActivity srVendorRateActivity;
    private SrVendorRateQm srVendorRateQm;

    public SpVendorRateBlend(EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE calcType, Object[] queryResult) {
        this.baseVendorRate = new BaseVendorRate();
        this.srVendorRateActivity = new SrVendorRateActivity();
        this.srVendorRateQm = new SrVendorRateQm();

        this.baseVendorRate.setBusinessUnit((String)queryResult[0]);
        this.baseVendorRate.setVNumber((String)queryResult[1]);
        this.baseVendorRate.setSiteCode((String)queryResult[2]);
        switch (calcType) {
            case PART_NUMBER:
                this.partNumber = (String)queryResult[3];
                break;
            case COMMODITY:
                this.commodity = (String)queryResult[4];
                break;
            default:
                break;
        }
        if (!isNull(queryResult[5])) {
            long rYr = ((BigDecimal)queryResult[5]).longValue();
            this.baseVendorRate.setRYr(rYr);
        }
        if (!isNull(queryResult[6])) {
            long rMnt = ((BigDecimal)queryResult[6]).longValue();
            this.baseVendorRate.setRMnt(rMnt);
        }
        this.srVendorRateActivity.setRiActivity((String)queryResult[7]);
        this.srVendorRateActivity.setPoActivity((String)queryResult[8]);
        this.srVendorRateActivity.setNcActivity((String)queryResult[9]);
        this.baseVendorRate.setQtyAcc((BigDecimal)queryResult[10]);
        this.baseVendorRate.setQtyRej((BigDecimal)queryResult[11]);
        this.baseVendorRate.setQtyTotal((BigDecimal)queryResult[12]);
        this.baseVendorRate.setQtyPercentAcc((BigDecimal)queryResult[13]);
        this.baseVendorRate.setLotAcc((BigDecimal)queryResult[14]);
        this.baseVendorRate.setLotRej((BigDecimal)queryResult[15]);
        this.baseVendorRate.setLotPercentAcc((BigDecimal)queryResult[16]);
        this.baseVendorRate.setQtyEarly((BigDecimal)queryResult[17]);
        this.baseVendorRate.setQtyLate((BigDecimal)queryResult[18]);
        this.baseVendorRate.setLotEarly((BigDecimal)queryResult[19]);
        this.baseVendorRate.setLotLate((BigDecimal)queryResult[20]);
        this.baseVendorRate.setLotTotal((BigDecimal)queryResult[21]);
        this.baseVendorRate.setPercentEarly((BigDecimal)queryResult[22]);
        this.baseVendorRate.setPercentLate((BigDecimal)queryResult[23]);
        this.baseVendorRate.setRiDelivery((BigDecimal)queryResult[24]);
        this.baseVendorRate.setRiQuality((BigDecimal)queryResult[25]);
        this.baseVendorRate.setCaLateAction((BigDecimal)queryResult[26]);
        this.srVendorRateQm.setCaTaskPlanLateAction((BigDecimal)queryResult[27]);
        this.baseVendorRate.setCaLateResponse((BigDecimal)queryResult[28]);
        this.baseVendorRate.setCaPenalty((BigDecimal)queryResult[29]);
        this.baseVendorRate.setCaTotal((BigDecimal)queryResult[30]);
        this.baseVendorRate.setCaRate((BigDecimal)queryResult[31]);
        this.srVendorRateQm.setTotalDefectQty((BigDecimal)queryResult[32]);
        this.srVendorRateQm.setTotalOpportunityCount((BigDecimal)queryResult[33]);
        this.srVendorRateQm.setTotalReceivingQty((BigDecimal)queryResult[34]);
        this.srVendorRateQm.setNcOverallPieces((BigDecimal)queryResult[35]);
        this.srVendorRateQm.setNcOverallLots((BigDecimal)queryResult[36]);
        this.srVendorRateQm.setNcOverallFinal((BigDecimal)queryResult[37]);
        this.srVendorRateQm.setPoQtyOrdered((BigDecimal)queryResult[38]);
        this.srVendorRateQm.setPoQtyReceived((BigDecimal)queryResult[39]);
        this.srVendorRateQm.setPoQtyEarly((BigDecimal)queryResult[40]);
        this.srVendorRateQm.setPoQtyLate((BigDecimal)queryResult[41]);
        this.srVendorRateQm.setQmiOverall((BigDecimal)queryResult[42]);
        
    }

    public BaseVendorRate getBaseVendorRate() {
        return baseVendorRate;
    }

    public void setBaseVendorRate(BaseVendorRate baseVendorRate) {
        this.baseVendorRate = baseVendorRate;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCommodity() {
        return commodity;
    }

    public void setCommodity(String commodity) {
        this.commodity = commodity;
    }
    

    public SrVendorRateActivity getSrVendorRateActivity() {
        return srVendorRateActivity;
    }

    public void setSrVendorRateActivity(SrVendorRateActivity srVendorRateActivity) {
        this.srVendorRateActivity = srVendorRateActivity;
    }

    public SrVendorRateQm getSrVendorRateQm() {
        return srVendorRateQm;
    }

    public void setSrVendorRateQm(SrVendorRateQm srVendorRateQm) {
        this.srVendorRateQm = srVendorRateQm;
    }

//    public SrVendorRateQic getSrVendorRateQic() {
//        return srVendorRateQic;
//    }
//
//    public void setSrVendorRateQic(SrVendorRateQic srVendorRateQic) {
//        this.srVendorRateQic = srVendorRateQic;
//    }
    
    
}
