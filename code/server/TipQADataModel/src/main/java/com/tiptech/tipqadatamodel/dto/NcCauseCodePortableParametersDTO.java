// LINT_TAG 89B1234354CE03C04998A8E0E4E19B80F7252592762196017AF905A8A427E05F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;


public class NcCauseCodePortableParametersDTO {
    private long ncsn;
    private String allowPortableView;
    private String chargeV;
    private String tabCode;

    public NcCauseCodePortableParametersDTO(Object []item) {
        int index = 0;
        this.ncsn = ((BigDecimal) item[index++]).longValue();
        this.allowPortableView = StringHelper.getStringValueFromQueryResult(item[index++]);
        this.chargeV = StringHelper.getStringValueFromQueryResult(item[index++]);
        this.tabCode = StringHelper.getStringValueFromQueryResult(item[index++]);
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
