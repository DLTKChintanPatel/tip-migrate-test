// LINT_TAG 4EFD448B70865733D7CEEC4A3995E3D4F46F7AAC9558D61F905654F9D31094F1

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CACategorySaveUpdateRequestDTO extends BaseRequestDTO{
    
    private long caCategoryPk;
    private String caCategory;
    private String caCategoryDesc;
    private String RStatus;
    private String businessUnit;
    private boolean isDeleted;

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

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }
    
    
}
