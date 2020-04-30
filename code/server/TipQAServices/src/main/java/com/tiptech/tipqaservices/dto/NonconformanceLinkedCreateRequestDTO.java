// LINT_TAG C6AE068097A62BB3370A415579F9C1A9C53462D01D6C93F7AC955E4843499588
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author lgh
 */
public class NonconformanceLinkedCreateRequestDTO extends BaseNonconformanceDTO {

    private long parentSN;
    private List<TraceableElementDTO> traceableElements;
    private List<DefectDTO> defects;
    private boolean userAcceptedAllWarnings;

    public long getParentSN() {
        return parentSN;
    }

    public void setParentSN(long parentSN) {
        this.parentSN = parentSN;
    }

    public List<TraceableElementDTO> getTraceableElements() {
        return traceableElements;
    }

    public void setTraceableElements(List<TraceableElementDTO> traceableElements) {
        this.traceableElements = traceableElements;
    }

    public List<DefectDTO> getDefects() {
        return defects;
    }

    public void setDefects(List<DefectDTO> defects) {
        this.defects = defects;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null 
//                || this.getNcnumber() == null
                ) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNC Number : " + getNcnumber();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }
}
