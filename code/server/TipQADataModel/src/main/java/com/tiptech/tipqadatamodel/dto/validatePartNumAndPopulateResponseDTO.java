// LINT_TAG A7DFD65EAD5AAB3D59B487C1BEE4E3615C35453B00ED9BB6A5D73E767BB2C24B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Anand
 */
public class validatePartNumAndPopulateResponseDTO extends BaseDTO {
    
    private String partRevision;
    private String snPattern;
    private BigDecimal partStdCost;
    private String partPlanner;
    private String prodGroup;
    private String productSubgroup;
    private String routeCodeSn;
    private String fracasIdentifier;
    private boolean isValid;

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getSnPattern() {
        return snPattern;
    }

    public void setSnPattern(String snPattern) {
        this.snPattern = snPattern;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getProdGroup() {
        return prodGroup;
    }

    public void setProdGroup(String prodGroup) {
        this.prodGroup = prodGroup;
    }

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public String getRouteCodeSn() {
        return routeCodeSn;
    }

    public void setRouteCodeSn(String routeCodeSn) {
        this.routeCodeSn = routeCodeSn;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public boolean isIsValid() {
        return isValid;
    }

    public void setIsValid(boolean isValid) {
        this.isValid = isValid;
    }

    @Override
    public String toString() {
        return "validatePartNumAndPopulateResponseDTO{" + "partRevision=" + partRevision + ", snPattern=" + snPattern + ", partStdCost=" + partStdCost + ", partPlanner=" + partPlanner + ", prodGroup=" + prodGroup + ", productSubgroup=" + productSubgroup + ", routeCodeSn=" + routeCodeSn + ", fracasIdentifier=" + fracasIdentifier + ", isValid=" + isValid + '}';
    }
    
}
