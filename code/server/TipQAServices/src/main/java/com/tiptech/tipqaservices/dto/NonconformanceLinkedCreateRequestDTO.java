// LINT_TAG 1649F96A43E91BBBEFD57A163883C04C7ABFD27343A77401558FB4CDC9FC2505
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
    private List<NcCustomElementDataDTO> customElementsData;
    private String fromModuleName;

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

    public List<NcCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<NcCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getFromModuleName() {
        return fromModuleName;
    }

    public void setFromModuleName(String fromModuleName) {
        this.fromModuleName = fromModuleName;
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
