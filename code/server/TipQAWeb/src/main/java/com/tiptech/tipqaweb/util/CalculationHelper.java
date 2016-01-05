package com.tiptech.tipqaweb.util;

import java.math.BigDecimal;

public class CalculationHelper {

    public static BigDecimal calculateSamplingValues(String sampleMethod, Long qtyOrPercent, Long lotQty) {
        BigDecimal result = new BigDecimal(0L);
        qtyOrPercent = qtyOrPercent==null ? 0L : qtyOrPercent;
        lotQty = lotQty==null ? 0L : lotQty;
        
        if ("F".equals(sampleMethod)) {
            result = new BigDecimal(qtyOrPercent);
        } else {
            result = new BigDecimal((qtyOrPercent/100) * lotQty);
        }
        return result;
    }
}
