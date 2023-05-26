// LINT_TAG 533D52254655C822C15C88E483ACF41EA9547D87718CB177522A4B7DB588F97F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
public class IPWorkOrderSerialListRequestDTO {

    private String workOrder;
    private String businessUnit;
    private String partNumber;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String reinspect;
    private boolean isFromSFE;
    
    public IPWorkOrderSerialListRequestDTO () {
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder () {
        return stepOrder;
    }

    public void setStepOrder ( Long stepOrder ) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub () {
        return stepOrderSub;
    }

    public void setStepOrderSub ( Long stepOrderSub ) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getReinspect () {
        return reinspect;
    }

    public void setReinspect ( String reinspect ) {
        this.reinspect = reinspect;
    }

    public boolean isIsFromSFE() {
        return isFromSFE;
    }

    public void setIsFromSFE(boolean isFromSFE) {
        this.isFromSFE = isFromSFE;
    }
    

    public boolean validate() {
        boolean result = true;
        StringBuilder sb = new StringBuilder(2048);
        
        if ( getBusinessUnit() == null ) {
            if ( sb.length() == 0 ) {
                sb.append( "Work Order Serial List request expects a value for the following : \n" );
                sb.append( "Received the values : \n" );
            }
            sb.append("Business Unit : ");
            sb.append(getBusinessUnit());
            sb.append("\n");
        } 
        if ( getReinspect() == null ) {
            if ( sb.length() == 0 ) {
                sb.append( "Work Order Serial List request expects a value for the following : \n" );
                sb.append( "Received the values : \n" );
            }
            sb.append("Reinspect : ");
            sb.append(getReinspect());
            sb.append("\n");
        } 
        if ( getWorkOrder() == null ) {
            if ( sb.length() == 0 ) {
                sb.append( "Work Order Serial List request expects a value for the following : \n" );
                sb.append( "Received the values : \n" );
            }
            sb.append("WorkOrder : ");
            sb.append(getWorkOrder());
            sb.append("\n");
        }
        if(isIsFromSFE() && getPartNumber() == null ){
            if ( sb.length() == 0 ) {
                sb.append( "Work Order Serial List request expects a value for the following : \n" );
                sb.append( "Received the values : \n" );
            }
            sb.append("PartNumber : ");
            sb.append(getPartNumber());
            sb.append("\n");
        }
        
        
        if ( sb.length() > 0 ) {
            throw new IllegalArgumentException( sb.toString() );
        }
        
        return result;
    }

    public boolean hasStepInfo() {
        return !isNull(this.operationCode) && !isNull(this.stepOrder) && this.stepOrder > 0L
                && !isNull(this.stepOrderSub) && this.stepOrderSub > 0L;
    }
}
