// LINT_TAG CCF79E401EDE3F418926D1F97DC89C8F0A4B8611A4AC0E22DD537E7D276D1223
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
