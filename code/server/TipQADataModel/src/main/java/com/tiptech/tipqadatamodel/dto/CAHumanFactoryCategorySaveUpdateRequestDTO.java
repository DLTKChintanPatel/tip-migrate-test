// LINT_TAG 105F206007AD0C5E9749E90B25A48329D3327F19B560B880F8E50A5F5B073D23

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
    private boolean newRecord;
    private boolean reactivating;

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

    public boolean isNewRecord() {
        return newRecord;
    }

    public void setNewRecord(boolean newRecord) {
        this.newRecord = newRecord;
    }

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}
