// LINT_TAG E5A96A71D2CD69D7D87F613072E1C39B9DBF06D6D5E472DCD953201BBF14D5AD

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
