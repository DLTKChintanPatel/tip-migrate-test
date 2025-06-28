// LINT_TAG D9148FC45F76CE0BDD2758107E5C161DAD8E5AE0F184468FFDE9F1074BC50B37
/*
 */
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class NonconformSplitLetterRequestDTO extends RequestDTO {
    private long ncsn;
    private String businessUnit;
    private List<Ncline> splitList;
    private boolean splitFromDisposition;
    private BigDecimal newNcQuantity;
    private boolean copyNcTaskPlan;
    
    public NonconformSplitLetterRequestDTO() {}

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<Ncline> getSplitList() {
        return splitList;
    }

    public void setSplitList(List<Ncline> splitList) {
        this.splitList = splitList;
    }

    public boolean isSplitFromDisposition() {
        return splitFromDisposition;
    }

    public void setSplitFromDisposition(boolean splitFromDisposition) {
        this.splitFromDisposition = splitFromDisposition;
    }

    public BigDecimal getNewNcQuantity() {
        return newNcQuantity;
    }

    public void setNewNcQuantity(BigDecimal newNcQuantity) {
        this.newNcQuantity = newNcQuantity;
    }

    public boolean isCopyNcTaskPlan() { return copyNcTaskPlan; }

    public void setCopyNcTaskPlan(boolean copyNcTaskPlan) { this.copyNcTaskPlan = copyNcTaskPlan; }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getNcsn() < 1) {
            message = addMessage(message, "\nNCSN : ");
            message.append(getNcsn());
        }
        if(splitList == null || splitList.isEmpty()) {
            message = addMessage(message, "\nSplit List size : ");
            message.append("0");
        }
        
        return message;
    }
}
