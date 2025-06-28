// LINT_TAG 15D9267243DFAF89A11AA700A3E9E2A4963C7D274FE9CE876D5E0920B322BFC9
package com.tiptech.tipqadatamodel.dto;

public class GetWarehouseItemRelationListRequestDTO {
    private String warehouse;
    private String businessUnit;

    public GetWarehouseItemRelationListRequestDTO() {
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
