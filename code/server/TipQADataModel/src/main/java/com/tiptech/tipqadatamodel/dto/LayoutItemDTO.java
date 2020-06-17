// LINT_TAG 98481550CDADDCC42D2E6E89B696A394C47D2D651D28F1AC5FB05F2553B9F531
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
