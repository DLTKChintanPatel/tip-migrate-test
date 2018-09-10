// LINT_TAG E8E1A08188C16444147712EAE0890D13DEF4FFDB381994053422BA04FF2C454C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class QueryRequestDTO {
    private String queryType;
    private String conditions;
    private String rStatus;
    private boolean showRouteOperations;
    private Boolean ignoreSupplierRestriction;
    private Boolean showLine;
    private Boolean showTrace;
    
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

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getConditions() == null || this.getQueryType() == null) {//if (this.getBusinessUnit() == null) {
            String message = "Query request expects a value for the following : \nReceived the values :\nConditions : " + getConditions()
                    + ":\nQuery Type : " + getQueryType();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
