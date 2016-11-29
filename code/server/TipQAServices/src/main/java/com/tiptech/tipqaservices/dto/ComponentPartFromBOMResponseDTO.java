//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

public class ComponentPartFromBOMResponseDTO {

    private String partNumber;
    private String partRev;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRev() {
        return partRev;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }
}
