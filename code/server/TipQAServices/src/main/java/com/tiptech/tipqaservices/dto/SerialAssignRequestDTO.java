package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.GSerialAssignDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Rich
 */
public class SerialAssignRequestDTO extends RequestDTO {

    private String workOrder;
    private String businessUnit;
    private String operator;
    private String partNumber;
    private String partRevision;
    private Boolean isAutoAssign;
    private Boolean isReassign;
    private Long lotQuantity;
    private boolean userAcceptedAllWarnings;
    private List<GSerialAssignDTO> serialAssignments;

    public List<GSerialAssignDTO> getSerialAssignments () {
        return serialAssignments;
    }

    public void setGSerialAssign ( List<GSerialAssignDTO> serialAssignments ) {
        this.serialAssignments = serialAssignments;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }
    
    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = null;
//        if ( serialAssignments == null || serialAssignments.isEmpty() ) {
//            message = addMessage( message, "\nSerial Number List : " );
//            message.append( serialAssignments );
//        }
        return message;
    }

    public Boolean getIsAutoAssign() {
        return isAutoAssign;
    }

    public void setIsAutoAssign(Boolean isAutoAssign) {
        this.isAutoAssign = isAutoAssign;
    }

    public Long getLotQuantity() {
        return lotQuantity;
    }

    public void setLotQuantity(Long lotQuantity) {
        this.lotQuantity = lotQuantity;
    }

    public boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public Boolean getIsReassign() {
        return isReassign;
    }

    public void setIsReassign(Boolean isReassign) {
        this.isReassign = isReassign;
    }

}