
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class DefectFactoryRelDeleteRequestDTO {
    private long GFctryDfctRelPk;
    private String defectCode;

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
}
