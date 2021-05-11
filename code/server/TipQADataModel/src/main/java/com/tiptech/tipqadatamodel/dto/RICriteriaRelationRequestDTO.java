// LINT_TAG F93BAE84AA00F4EBDF357D448EBE231E1F3342D3A2EBD289C4285BF5A5502D24
package com.tiptech.tipqadatamodel.dto;

public class RICriteriaRelationRequestDTO extends BaseRequestDTO {
    private String criteriaCode;
    private String clauseCode;
    private String commodityCode;
    private String partGroup;
    private String warehouse;
    private Long critCodeOrder = 0L;

    //private String businessUnit;
    //private String rStatus;     //I for Deletion, A - For Active


    public String getCriteriaCode() {
        return criteriaCode;
    }

    public void setCriteriaCode(String criteriaCode) {
        this.criteriaCode = criteriaCode;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate();
        if (this.getCriteriaCode() == null || this.getBusinessUnit() == null || this.getrStatus() == null
        || (this.getClauseCode() == null && this.getCommodityCode() == null && this.getPartGroup() == null)) {
            String message = "RI criteria relation request expects a value for the following : \nReceived the values :" +
                        "\nCriteria Code : " + getCriteriaCode()
                    +   "\nBusiness Unit : " + getBusinessUnit()
                    +   "\nRecord Status : " + getrStatus()
                    +   "\nBusiness Unit : " + getClauseCode()
                    +   "\nBusiness Unit : " + getCommodityCode()
                    +   "\nRecord Status : " + getPartGroup();
            result = false;
            throw new IllegalArgumentException(message);
        } else {
            result = true;
        }
        return result;
    }
}
