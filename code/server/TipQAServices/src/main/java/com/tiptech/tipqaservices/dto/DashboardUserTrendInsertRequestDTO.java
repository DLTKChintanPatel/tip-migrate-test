// LINT_TAG F574808B4B6D392C086FD08E248B13CE0B677DA2A78CA2B9EF61776E377E7A93
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class DashboardUserTrendInsertRequestDTO extends BaseRequestDTO {
    private String loginid;
    private Long displayOrder;
    private Long itemId;

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public Long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }
}
