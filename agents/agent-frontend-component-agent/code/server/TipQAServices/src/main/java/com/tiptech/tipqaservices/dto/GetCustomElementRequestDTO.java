package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class GetCustomElementRequestDTO extends BaseRequestDTO {
    private List<Long> customElementPkList;

    public List<Long> getCustomElementPkList() {
        return customElementPkList;
    }

    public void setCustomElementPkList(List<Long> customElementPkList) {
        this.customElementPkList = customElementPkList;
    }
    
    
}
