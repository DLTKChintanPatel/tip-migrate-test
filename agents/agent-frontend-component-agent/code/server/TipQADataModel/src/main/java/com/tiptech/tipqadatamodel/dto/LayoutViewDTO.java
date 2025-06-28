// LINT_TAG 5FF69EB29C4113E0641BBB13501903B408F51792CA643A0E7AFEBADE79C45FA6
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.maven.shared.utils.StringUtils;

import java.util.ArrayList;
import java.util.List;

public class LayoutViewDTO {
    private String name;
    private List<LayoutItemDTO> items;

    public LayoutViewDTO() {
        items = new ArrayList<>();
    }

    public LayoutItemDTO getLayoutItemByKeyVal(String key, String val) {
        LayoutItemDTO result = null;
        if (StringUtils.isNotEmpty(key) && StringUtils.isNotEmpty(val)) {
            outer:
            for (LayoutItemDTO item : items) {
                List<Pair<String,String>> pairs = item.getPairs();
                for (Pair pair : pairs) {
                    if (key.equals(pair.getLeft()) && val.equals(pair.getRight())) {
                        result = item;
                        break outer;
                    }
                }
            }
        }
        return result;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public List<LayoutItemDTO> getItems() {
        return items;
    }

    public void setItems(List<LayoutItemDTO> items) {
        this.items = items;
    }
}
