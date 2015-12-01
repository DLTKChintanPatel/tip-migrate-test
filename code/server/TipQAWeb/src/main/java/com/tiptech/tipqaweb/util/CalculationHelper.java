package com.tiptech.tipqaweb.util;

import java.math.BigDecimal;

public class CalculationHelper {

    public static BigDecimal getSamplingValues(String sampleMethod, long qtyOrPercent, long lotQty) {
        BigDecimal result = new BigDecimal(0L);
        if ("F".equals(sampleMethod)) {
            result = new BigDecimal(qtyOrPercent);
        } else {
            result = new BigDecimal(qtyOrPercent/100);
        }
        return result;
    }
}
