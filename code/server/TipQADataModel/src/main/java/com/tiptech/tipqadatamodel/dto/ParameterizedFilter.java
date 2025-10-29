package com.tiptech.tipqadatamodel.dto;

import java.util.HashMap;
import java.util.Map;

public class ParameterizedFilter extends BaseDTO {
    private final String filterString;
    private final Map<String, Object> parameters;

    public ParameterizedFilter(String filterString, Map<String, Object> parameters) {
        this.filterString = filterString != null ? filterString : "";
        this.parameters = parameters != null ? parameters : new HashMap<>();
    }

    public String getFilterString() {
        return filterString;
    }

    public Map<String, Object> getParameters() {
        return new HashMap<>(parameters);
    }
}
