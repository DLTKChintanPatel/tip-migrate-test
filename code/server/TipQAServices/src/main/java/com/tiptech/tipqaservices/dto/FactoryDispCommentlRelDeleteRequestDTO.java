// LINT_TAG EB8F2F19BC21FEAB1CC78B336E3E46DE62F51066DCE74174E3650DF3616D9EF1

package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class FactoryDispCommentlRelDeleteRequestDTO {
    private long ncStdDspToFctPk;
    private String factoryCode;

    public long getNcStdDspToFctPk() {
        return ncStdDspToFctPk;
    }

    public void setNcStdDspToFctPk(long ncStdDspToFctPk) {
        this.ncStdDspToFctPk = ncStdDspToFctPk;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

}
