// LINT_TAG E2455AF3E534835F649D310A932C18CA6884F8FEF22647E175AEA1D2064A6FB3
/*
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class NonconformSplitTraceRequestDTO extends RequestDTO {
    private long ncsn;
    private String businessUnit;
    private String splitToSingle;
    private List<TraceableElementDTO> splitList;
    private boolean splitFromDisposition;
    private Boolean copyNcTaskPlan;
    
    public NonconformSplitTraceRequestDTO() {
    }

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

    public String getSplitToSingle() {
        return splitToSingle;
    }

    public void setSplitToSingle(String splitToSingle) {
        this.splitToSingle = splitToSingle;
    }

    public List<TraceableElementDTO> getSplitList() {
        return splitList;
    }

    public void setSplitList(List<TraceableElementDTO> splitList) {
        this.splitList = splitList;
    }

    public boolean isSplitFromDisposition() {
        return splitFromDisposition;
    }

    public void setSplitFromDisposition(boolean splitFromDisposition) {
        this.splitFromDisposition = splitFromDisposition;
    }

    public Boolean isCopyNcTaskPlan() {
        return copyNcTaskPlan;
    }

    public void setCopyNcTaskPlan(Boolean copyNcTaskPlan) {
        this.copyNcTaskPlan = copyNcTaskPlan;
    }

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
        if(!"T".equals(getSplitToSingle()) && !"F".equals(getSplitToSingle())) {
            message = addMessage(message, "\nSplit to Single : ");
            message.append(getSplitToSingle());
        }
        if(splitList == null || splitList.isEmpty()) {
            message = addMessage(message, "\nSplit List size : ");
            message.append("0");
        }
        
        return message;
    }
}
