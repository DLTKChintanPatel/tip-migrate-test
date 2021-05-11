// LINT_TAG F93BAE84AA00F4EBDF357D448EBE231E1F3342D3A2EBD289C4285BF5A5502D24
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.List;

public class RICriteriaRelationRequestDTO extends BaseRequestDTO {
    private List<String> criteriaCodesList;
    private String clauseCode;
    private String commodityCode;
    private String partGroup;
    private String warehouse;
    private Long critCodeOrder = 0L;

    //private String businessUnit;
    //private String rStatus;     //I for Deletion, A - For Active


    public List<String> getCriteriaCodesList() {
        return criteriaCodesList;
    }

    public void setCriteriaCodesList(List<String> criteriaCodesList) {
        this.criteriaCodesList = criteriaCodesList;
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
        if (this.getCriteriaCodesList() == null || this.getCriteriaCodesList().isEmpty() || this.getBusinessUnit() == null || this.getrStatus() == null
        || (StringHelper.isNullorEmpty(this.getClauseCode()) && StringHelper.isNullorEmpty(this.getCommodityCode()) && StringHelper.isNullorEmpty(this.getPartGroup()))) {
            String message = "RI criteria relation request expects a value for the following : \nReceived the values :" +
                        "\nCriteria Codes List : " + getCriteriaCodesList()
                    +   ", \nBusiness Unit : " + getBusinessUnit()
                    +   ", \nRecord Status : " + getrStatus()
                    +   ", \nClause Code : " + getClauseCode()
                    +   ", \nCommodity Code : " + getCommodityCode()
                    +   ", \nPart Group : " + getPartGroup();
            result = false;
            throw new IllegalArgumentException(message);
        } else {
            result = true;
        }
        return result;
    }
}
