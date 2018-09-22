// LINT_TAG 327C9A46581C97847C8B1A344EA7C530F33C31594B86A87902871E6571D5723C

package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class DefectFactoryRelDeleteRequestDTO {
    private long GFctryDfctRelPk;
    private String defectCode;
    private String factoryCode;

    public long getGFctryDfctRelPk() {
        return GFctryDfctRelPk;
    }

    public void setGFctryDfctRelPk(long GFctryDfctRelPk) {
        this.GFctryDfctRelPk = GFctryDfctRelPk;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }
    
}
