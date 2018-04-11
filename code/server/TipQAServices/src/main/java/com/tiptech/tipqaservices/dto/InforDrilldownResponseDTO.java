package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.LinkedHashMap;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rjw
 */
public class InforDrilldownResponseDTO extends BaseDTO{
    private List<KeyValueDTO> items;

    public InforDrilldownResponseDTO() {
        this.items = new ArrayList();
    }
    
    public List<KeyValueDTO> getItems() {
        return items;
    }

    public void setItems(List<KeyValueDTO> items) {        
        this.items = items;
    }
    
    public void setItems(LinkedHashMap<String, String> items) {
        items.forEach((key,value) -> {
//            KeyValueDTO temp = new KeyValueDTO(key, value);
//            temp.setKey(key);
//            temp.setValue(value);
            this.items.add(new KeyValueDTO(key, value));
        });
    }
}
