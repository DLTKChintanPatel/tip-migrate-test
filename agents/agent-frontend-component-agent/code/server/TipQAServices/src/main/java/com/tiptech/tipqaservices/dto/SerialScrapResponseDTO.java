//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class SerialScrapResponseDTO extends BaseDTO{
    
    private Boolean scrapped;
    private List<String> serialNums;

    public Boolean getScrapped() {
        return scrapped;
    }

    public void setScrapped(Boolean rework) {
        this.scrapped = rework;
    }

    public List<String> getSerialNums() {
        return serialNums;
    }

    public void setSerialNums(List<String> serialNums) {
        this.serialNums = serialNums;
    }
}
