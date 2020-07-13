// LINT_TAG FD3DCCDEE7C9EE88C54074D114F13163CB22089D3E7F9D1681869FB1C117AC8A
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
