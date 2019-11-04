// LINT_TAG F460160F50BF6A76A58B0E5B2522DF399C60EC823ED008B678E777A22D3FBC7D
/*
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author tab
 */
public class ExportItemDTO<T> {
    private String partNumber;
    private String proprietary;
    private String countryCode;
    private T data;
    
    public ExportItemDTO() {
    }
    
    public ExportItemDTO(String partNumber, String proprietary, String countryCode, T data) {
        this.partNumber = partNumber;
        this.proprietary = proprietary;
        this.countryCode = countryCode;
        this.data = data;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }
    
}
