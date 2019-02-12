// LINT_TAG 9E9C076E52068552D44DF9563F5D8B6FB2F41D4184A3AEB625F3888179D84775

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CaLinkedDocumentListRequestDTO extends BaseRequestDTO{
    
    private long casn;
    private String modLinkFrom;
    private Long modLinkSn;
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

    public Long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(Long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
