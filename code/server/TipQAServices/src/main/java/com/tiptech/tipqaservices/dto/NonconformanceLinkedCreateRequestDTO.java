// LINT_TAG 7E73F6F3EC83D216EFF21D6D099E9B30C5973819BD1517EE68C00BD703455921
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
