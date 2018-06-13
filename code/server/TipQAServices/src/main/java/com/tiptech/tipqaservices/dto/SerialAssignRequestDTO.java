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
    private List<GSerialAssignDTO> serialAssignments;

//    public SerialAssignRequestDTO () {
//    }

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
    
    @Override
    protected StringBuffer validateMsg () {
        StringBuffer message = null;
        if ( serialAssignments == null || serialAssignments.isEmpty() ) {
            message = addMessage( message, "\nSerial Number List : " );
            message.append( serialAssignments );
        }
        return message;
    }

}
