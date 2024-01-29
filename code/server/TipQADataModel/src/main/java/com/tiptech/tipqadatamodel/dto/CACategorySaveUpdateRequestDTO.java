// LINT_TAG B9963F474632BBC079A986F571D22034256FC189D2A7A92162F06365D9F6AFD2

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Anand
 */
public class CACategorySaveUpdateRequestDTO extends BaseRequestDTO{
    
    private long caCategoryPk;
    private String caCategory;
    private String caCategoryDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;

    public long getCaCategoryPk() {
        return caCategoryPk;
    }

    public void setCaCategoryPk(long caCategoryPk) {
        this.caCategoryPk = caCategoryPk;
    }

    public String getCaCategory() {
        return caCategory;
    }

    public void setCaCategory(String caCategory) {
        this.caCategory = caCategory;
    }

    public String getCaCategoryDesc() {
        return caCategoryDesc;
    }

    public void setCaCategoryDesc(String caCategoryDesc) {
        this.caCategoryDesc = caCategoryDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
