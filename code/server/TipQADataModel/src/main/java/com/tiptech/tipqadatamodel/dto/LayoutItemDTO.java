// LINT_TAG 6FF87D35DADC106804A297BFC397059F515266B70415C95DC6C48D21B4079B7
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.Pair;

import java.util.ArrayList;
import java.util.List;

public class LayoutItemDTO {
    private List<Pair<String, String>> pairs;

    public LayoutItemDTO() {
        pairs = new ArrayList<>();
    }

    public String getValueByKey(String key) {
        String result = null;
        for (Pair<String,String> pair : pairs) {
            if (key.equals(pair.getLeft())) {
                result = pair.getRight();
                break;
            }
        }
        return result;
    }

    public List<Pair<String, String>> getPairs() {
        return pairs;
    }

    public void setPairs(List<Pair<String, String>> pairs) {
        this.pairs = pairs;
    }
}
