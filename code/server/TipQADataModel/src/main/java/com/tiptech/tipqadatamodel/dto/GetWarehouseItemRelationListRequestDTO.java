// LINT_TAG F66D06E64804734790C9AFF68E2601F8C0A2EA628088D65940ABD38EA1320E7C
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
