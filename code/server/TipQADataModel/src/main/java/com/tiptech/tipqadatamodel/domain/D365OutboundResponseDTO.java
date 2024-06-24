// LINT_TAG 4099C7A6DE0110364D063D9D777237026B31A30AC7CD08026115E79AE2EFB877
package com.tiptech.tipqadatamodel.domain;

/**
 * Created by Enosis
 */
public class D365OutboundResponseDTO  extends DomainBase {
    String responseStatus;
    String errorMessage;
    String AcceptedQualityOrder;
    String RejectedQualityOrder;
    String ScrappedQualityOrder;
    String mrbQualityOrder;
    String hasConnectionError;
    String qualityOrder;
    
    public String getResponseStatus() {
        return responseStatus;
    }
    
    public void setResponseStatus(String responseStatus) {
        this.responseStatus = responseStatus;
    }
    
    public String getErrorMessage() {
        return errorMessage;
    }
    
    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }
    
    public String getAcceptedQualityOrder() {
        return AcceptedQualityOrder;
    }
    
    public void setAcceptedQualityOrder(String acceptedQualityOrder) {
        this.AcceptedQualityOrder = acceptedQualityOrder;
    }
    
    public String getRejectedQualityOrder() {
        return RejectedQualityOrder;
    }
    
    public void setRejectedQualityOrder(String rejectedQualityOrder) {
        this.RejectedQualityOrder = rejectedQualityOrder;
    }
    
    public String getScrappedQualityOrder() {
        return ScrappedQualityOrder;
    }
    
    public void setScrappedQualityOrder(String scrappedQualityOrder) {
        this.ScrappedQualityOrder = scrappedQualityOrder;
    }
    
    public String getMrbQualityOrder() {
        return mrbQualityOrder;
    }
    
    public void setMrbQualityOrder(String mrbQualityOrder) {
        this.mrbQualityOrder = mrbQualityOrder;
    }

    public String getHasConnectionError() {
        return hasConnectionError;
    }

    public void setHasConnectionError(String hasConnectionError) {
        this.hasConnectionError = hasConnectionError;
    }

    public String getQualityOrder() {
        return qualityOrder;
    }

    public void setQualityOrder(String qualityOrder) {
        this.qualityOrder = qualityOrder;
    }
}
