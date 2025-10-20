package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.NcAssocWorkOrder;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author rjw
 */
public class NcAssocWorkOrdersListRequestDTO {    

    private Long ncsn;
    private String businessUnit;
    private String associatedWorkOrder;
    private String workOrder;
    private boolean isSerialized;
    private List<NcAssocWorkOrder> workOrderList;
    private List<String> traceabilityList;
    private List<String> selectedNcLetterLines;
    private BigDecimal ncQtyToAddOrRemove;

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAssociatedWorkOrder() {
        return associatedWorkOrder;
    }

    public void setAssociatedWorkOrder(String associateWorkOrder) {
        this.associatedWorkOrder = associateWorkOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public boolean isIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(boolean isSerialized) {
        this.isSerialized = isSerialized;
    }
    
    public List<NcAssocWorkOrder> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<NcAssocWorkOrder> workOrderList) {
        this.workOrderList = workOrderList;
    }

    public List<String> getTraceabilityList() {
        return traceabilityList;
    }

    public void setTraceabilityList(List<String> traceabilityList) {
        this.traceabilityList = traceabilityList;
    }

    public List<String> getSelectedNcLetterLines() {
        return selectedNcLetterLines;
    }

    public void setSelectedNcLetterLines(List<String> selectedNcLetterLines) {
        this.selectedNcLetterLines = selectedNcLetterLines;
    }

    public BigDecimal getNcQtyToAddOrRemove() {
        return ncQtyToAddOrRemove;
    }

    public void setNcQtyToAddOrRemove(BigDecimal ncQtyToAddOrRemove) {
        this.ncQtyToAddOrRemove = ncQtyToAddOrRemove;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNcsn() == null) {
            String message = "NcAssocWorkOrdersListRequestDTO expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNCSN : " + getNcsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
