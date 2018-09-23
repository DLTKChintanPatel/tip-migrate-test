// LINT_TAG 130AC18714CB898346F4CB1E80F9A6EF888C3FFD0092EB1B446907480C1C9974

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
