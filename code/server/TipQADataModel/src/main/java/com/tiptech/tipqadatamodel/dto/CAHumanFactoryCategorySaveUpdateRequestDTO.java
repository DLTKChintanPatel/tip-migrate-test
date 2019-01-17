
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Anand
 */
public class CAHumanFactoryCategorySaveUpdateRequestDTO extends BaseRequestDTO{
    
    private long caHumanFactorCategoryPk;
    private String humanFactorCategory;
    private String humanFactorCategoryDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private boolean isDeleted;

    public long getCaHumanFactorCategoryPk() {
        return caHumanFactorCategoryPk;
    }

    public void setCaHumanFactorCategoryPk(long caHumanFactorCategoryPk) {
        this.caHumanFactorCategoryPk = caHumanFactorCategoryPk;
    }

    public String getHumanFactorCategory() {
        return humanFactorCategory;
    }

    public void setHumanFactorCategory(String humanFactorCategory) {
        this.humanFactorCategory = humanFactorCategory;
    }

    public String getHumanFactorCategoryDesc() {
        return humanFactorCategoryDesc;
    }

    public void setHumanFactorCategoryDesc(String humanFactorCategoryDesc) {
        this.humanFactorCategoryDesc = humanFactorCategoryDesc;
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

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }
    
    
}
