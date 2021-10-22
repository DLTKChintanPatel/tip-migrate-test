// LINT_TAG E0E7365EFA9A1100C3E389087AE4EA2DA04E6962C581D1381DD9BD8721268EC9
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class NcCauseCodePortableParametersDTO {
    private long ncsn;
    private String allowPortableView;
    private String chargeV;
    private String tabCode;

    public NcCauseCodePortableParametersDTO(Object []item) {
        int index = 0;
        this.ncsn = ((BigDecimal) item[index++]).longValue();
        this.allowPortableView = (String) item[index++];
        this.chargeV = (String) item[index++];
        this.tabCode = (String) item[index++];
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getAllowPortableView() {
        return allowPortableView;
    }

    public void setAllowPortableView(String allowPortableView) {
        this.allowPortableView = allowPortableView;
    }

    public String getChargeV() {
        return chargeV;
    }

    public void setChargeV(String chargeV) {
        this.chargeV = chargeV;
    }

    public String getTabCode() {
        return tabCode;
    }

    public void setTabCode(String tabCode) {
        this.tabCode = tabCode;
    }
}
