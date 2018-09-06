// LINT_TAG BE9281E2376614629B0DB97B498111E457ADE0C06A90362450BC94EB5008F10D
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
