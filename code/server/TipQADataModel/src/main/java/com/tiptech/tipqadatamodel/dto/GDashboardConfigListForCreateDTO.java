// LINT_TAG 65DB9E43B1936B686B07813D9EBBC3C14F92026E9857BA44D4D75A7584201589
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class GDashboardConfigListForCreateDTO {
    private Long itemId;
    private String description;

    public GDashboardConfigListForCreateDTO ( Object[] element ) {
        int index = 0;
        this.itemId = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.description = (String) element[index++];
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
