// LINT_TAG EFABBC80CEC3977F4A5E33588C8328391DD2297237601D3CBE7C7CAA0B006BCB
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.maven.shared.utils.StringUtils;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

public class LayoutObjectDTO {
    private String screenName;
    private String typeCode;
    private long typeRev;
    private String businessUnit;
    private List<LayoutViewDTO> views;

    public LayoutObjectDTO() {
        views = new ArrayList<>();
    }

    public LayoutViewDTO getLayoutViewByName(String name) {
        LayoutViewDTO result = null;
        if (StringUtils.isNotEmpty(name)) {
            for (LayoutViewDTO view : views) {
                if (name.equals(view.getName())) {
                    result = view;
                    break;
                }
            }
        }
        return result;
    }

    public void buildViews(String layoutString) throws IOException {
        views.clear();
        ObjectMapper mapper = new ObjectMapper();
        JsonNode layoutObj = mapper.readTree(layoutString);
        if (layoutObj.isObject()) {
            Iterator<String> fieldNames = layoutObj.fieldNames();
            while(fieldNames.hasNext()) {
                String fieldName = fieldNames.next();
                JsonNode fieldValue = layoutObj.get(fieldName);
                LayoutViewDTO newView = new LayoutViewDTO();
                newView.setName(fieldName);
                views.add(newView);
                if (fieldValue.isArray()) {
                    ArrayNode aNode = (ArrayNode)fieldValue;
                    for(int i = 0; i < aNode.size(); i++) {
                        JsonNode arrayElement = aNode.get(i);
                        if (arrayElement.isObject()) {
                            LayoutItemDTO layoutItem = new LayoutItemDTO();
                            newView.getItems().add(layoutItem);
                            Iterator<Map.Entry<String, JsonNode>> fields = arrayElement.fields();
                            while(fields.hasNext()) {
                                Map.Entry<String, JsonNode> field = fields.next();
                                String key = field.getKey();
                                JsonNode fValue = field.getValue();
                                Pair<String,String> pair = new Pair(key, fValue.asText());
                                layoutItem.getPairs().add(pair);
                            }
                        }
                    }
                }
            }
        }
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<LayoutViewDTO> getViews() {
        return views;
    }

    public void setViews(List<LayoutViewDTO> views) {
        this.views = views;
    }
}
