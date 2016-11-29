//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

public class ComponentPartFromBOMDTO {

    private String partNumber;
    private String partRev;

    public ComponentPartFromBOMDTO(Object[] record) {
        this.partNumber = (String)record[0];
        this.partRev = (String)record[1];
    }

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
