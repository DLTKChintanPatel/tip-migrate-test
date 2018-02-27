//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class SerialScrapRequestDTO extends BaseDTO{
    
    private List<String> serialNums;
    private String partNumber;
    private String businessUnit;

    public List<String> getSerialNums() {
        return serialNums;
    }

    public void setSerialNums(List<String> serialNums) {
        this.serialNums = serialNums;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
