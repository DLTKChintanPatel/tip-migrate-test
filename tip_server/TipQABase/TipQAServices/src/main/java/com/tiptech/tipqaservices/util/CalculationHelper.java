package com.tiptech.tipqaservices.util;

import java.math.BigDecimal;

public class CalculationHelper {

    public static BigDecimal calculateSamplingValues(String sampleMethod, Long qtyOrPercent, Long lotQty) {
        BigDecimal result = new BigDecimal(0L);
        qtyOrPercent = qtyOrPercent==null ? 0L : qtyOrPercent;
        lotQty = lotQty==null ? 0L : lotQty;
        
        if ("F".equals(sampleMethod)) {
            result = new BigDecimal(qtyOrPercent);
        } else {
           //mwi 4/8/2016 if the percent calculation is not cast as a double, any value less than 100 will cause the calculation to return zero 
           result = new BigDecimal(((double) qtyOrPercent/100) * lotQty); 
        }
        return result;
    }
}
