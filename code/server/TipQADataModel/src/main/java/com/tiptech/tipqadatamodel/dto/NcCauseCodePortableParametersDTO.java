// LINT_TAG 89B1234354CE03C04998A8E0E4E19B80F7252592762196017AF905A8A427E05F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;


public class NcCauseCodePortableParametersDTO {
    private long ncsn;
    private String tabCode;
    private String causeCode;
    private String businessUnit;
    private String allowPortableView;
    private String chargeV;

    public NcCauseCodePortableParametersDTO(Object []item) {
        super();
        int index = 0;
        this.businessUnit = StringHelper.getStringValueFromQueryResult(item[index++]);
        this.ncsn = ((BigDecimal) item[index++]).longValue();
        this.tabCode = StringHelper.getStringValueFromQueryResult(item[index++]);
        this.causeCode = StringHelper.getStringValueFromQueryResult(item[index++]);
        this.allowPortableView = StringHelper.getStringValueFromQueryResult(item[index++]);
        this.chargeV = StringHelper.getStringValueFromQueryResult(item[index++]);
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

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
