// LINT_TAG 80663F45B62E91C6F03E0B77339DA269D2B914B57129994382A80A416242F5DC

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
