package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.LinkedHashMap;

/**
 *
 * @author rjw
 */
public class InforDrilldownResponseDTO extends BaseDTO{
    private LinkedHashMap<String,String> items;

    public InforDrilldownResponseDTO() {
        this.items = new LinkedHashMap<>();
    }
    
    public LinkedHashMap<String, String> getItems() {
        return items;
    }
    
    public void setItems(LinkedHashMap<String, String> items) {
        this.items = items;
    }
}
