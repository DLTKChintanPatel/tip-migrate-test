// LINT_TAG BA25FA75DD2FF64831561369DDEA94AF8E7EA12A7DF4BCFA6D8837CBE0BDA6C3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;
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
    
    public void setItems(Map<String, String> items) {
        items.forEach((key,value) -> {
//            KeyValueDTO temp = new KeyValueDTO(key, value);
//            temp.setKey(key);
//            temp.setValue(value);
            this.items.add(new KeyValueDTO(key, value));
        });
    }
}
