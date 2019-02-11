// LINT_TAG F234B2C0D2FE767BC04D9F0AC19EA6E46754A8BCF9D545371A3E0F7AC243E210

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CaLinkedDocumentDeleteRequestDTO extends BaseRequestDTO{
    
    private long casn;
    private String modLinkFrom;
    private long modLinkSn;
    private String businessUnit;

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
