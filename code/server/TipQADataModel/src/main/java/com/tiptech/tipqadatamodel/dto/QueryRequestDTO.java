// LINT_TAG 7C9B303FF721C6437663608B9882CA26D2EF81B96B3A9108640F4CA3A275D579
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import org.apache.commons.lang.StringUtils;

/**
 *
 * @author Paul
 */
public class QueryRequestDTO extends RequestDTO {

    private String queryType;
    private String conditions;
    private String rStatus;
    private boolean showRouteOperations;
    private Boolean ignoreSupplierRestriction;
    private Boolean showLine;
    private Boolean showTrace;
    private String radioChoice;
    private Boolean waitingInspection;
    private Boolean startedInspection;
    private Boolean completedInspection;
    private Boolean waitingSourceInspection;
    private Boolean startedSourceInspection;
    private Boolean completedSourceInspection;
    private String skippable;

    public QueryRequestDTO() {
        this.ignoreSupplierRestriction = false;
    }

    public QueryRequestDTO(String queryType, String conditions) {
        this.queryType = queryType;
        this.conditions = conditions;
    }

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Boolean getIgnoreSupplierRestriction() {
        return ignoreSupplierRestriction;
    }

    public void setIgnoreSupplierRestriction(Boolean ignoreSupplierRestriction) {
        this.ignoreSupplierRestriction = ignoreSupplierRestriction;
    }

    public boolean isShowRouteOperations() {
        return showRouteOperations;
    }

    public void setShowRouteOperations(boolean showRouteOperations) {
        this.showRouteOperations = showRouteOperations;
    }

    public Boolean getShowLine() {
        return showLine;
    }

    public void setShowLine(Boolean showLine) {
        this.showLine = showLine;
    }

    public Boolean getShowTrace() {
        return showTrace;
    }

    public void setShowTrace(Boolean showTrace) {
        this.showTrace = showTrace;
    }

    public String getRadioChoice() {
        return radioChoice;
    }

    public void setRadioChoice(String radioChoice) {
        this.radioChoice = radioChoice;
    }

    public Boolean getWaitingInspection() {
        return waitingInspection;
    }

    public void setWaitingInspection(Boolean waitingInspection) {
        this.waitingInspection = waitingInspection;
    }

    public Boolean getStartedInspection() {
        return startedInspection;
    }

    public void setStartedInspection(Boolean startedInspection) {
        this.startedInspection = startedInspection;
    }

    public Boolean getCompletedInspection() {
        return completedInspection;
    }

    public void setCompletedInspection(Boolean completedInspection) {
        this.completedInspection = completedInspection;
    }

    public Boolean getWaitingSourceInspection() {
        return waitingSourceInspection;
    }

    public void setWaitingSourceInspection(Boolean waitingSourceInspection) {
        this.waitingSourceInspection = waitingSourceInspection;
    }

    public Boolean getStartedSourceInspection() {
        return startedSourceInspection;
    }

    public void setStartedSourceInspection(Boolean startedSourceInspection) {
        this.startedSourceInspection = startedSourceInspection;
    }

    public Boolean getCompletedSourceInspection() {
        return completedSourceInspection;
    }

    public void setCompletedSourceInspection(Boolean completedSourceInspection) {
        this.completedSourceInspection = completedSourceInspection;
    }

    public String getSkippable() {
        return skippable;
    }

    public void setSkippable(String skippable) {
        this.skippable = skippable;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getQueryType())) {
            message = addMessage(message, "\nQuery Type : ");
            message.append(getQueryType());
        }
        if(StringUtils.isEmpty(getQueryType())) {
            message = addMessage(message, "\nConditions : ");
            message.append(getConditions());
        }
        return message;
    }

}
