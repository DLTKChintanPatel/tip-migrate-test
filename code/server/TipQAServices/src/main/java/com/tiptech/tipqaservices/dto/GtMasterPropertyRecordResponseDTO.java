// LINT_TAG 9014C847DBA09A6783139A74714DA10C5BE6B40DBA120EF75C75E3106B904444
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtMasterPropertyRecordResponseDTO extends BaseDTO {

    private String toolNum;
    private String businessUnit;
    private String owningContract;
    private String contractAuthDoc;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date contractAuthDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date contractPostDate;
    private String owningOrganization;
    private String owningDepartment;
    private String unitOfMeasure;
    private String weight;
    private String toolClass;
    private String natoStockroomNumber;
    private String loantype;
    private String industrialSecClass;
    private String custodian;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invDate;
    private String invRefDoc;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invRefDocDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date invPostDate;
    private Long toolQuantity;
    private BigDecimal cost;
    private BigDecimal extendedCost;
    private String fedSupplyCode;
    private String fedSupplyClass;

    /**
     * @return the toolNum
     */
    public String getToolNum() {
        return toolNum;
    }

    /**
     * @param toolNum the toolNum to set
     */
    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the owningContract
     */
    public String getOwningContract() {
        return owningContract;
    }

    /**
     * @param owningContract the owningContract to set
     */
    public void setOwningContract(String owningContract) {
        this.owningContract = owningContract;
    }

    /**
     * @return the contractAuthDoc
     */
    public String getContractAuthDoc() {
        return contractAuthDoc;
    }

    /**
     * @param contractAuthDoc the contractAuthDoc to set
     */
    public void setContractAuthDoc(String contractAuthDoc) {
        this.contractAuthDoc = contractAuthDoc;
    }

    /**
     * @return the contractAuthDate
     */
    public Date getContractAuthDate() {
        return contractAuthDate;
    }

    /**
     * @param contractAuthDate the contractAuthDate to set
     */
    public void setContractAuthDate(Date contractAuthDate) {
        this.contractAuthDate = contractAuthDate;
    }

    /**
     * @return the contractPostDate
     */
    public Date getContractPostDate() {
        return contractPostDate;
    }

    /**
     * @param contractPostDate the contractPostDate to set
     */
    public void setContractPostDate(Date contractPostDate) {
        this.contractPostDate = contractPostDate;
    }

    /**
     * @return the owningOrganization
     */
    public String getOwningOrganization() {
        return owningOrganization;
    }

    /**
     * @param owningOrganization the owningOrganization to set
     */
    public void setOwningOrganization(String owningOrganization) {
        this.owningOrganization = owningOrganization;
    }

    /**
     * @return the owningDepartment
     */
    public String getOwningDepartment() {
        return owningDepartment;
    }

    /**
     * @param owningDepartment the owningDepartment to set
     */
    public void setOwningDepartment(String owningDepartment) {
        this.owningDepartment = owningDepartment;
    }

    /**
     * @return the unitOfMeasure
     */
    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    /**
     * @param unitOfMeasure the unitOfMeasure to set
     */
    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    /**
     * @return the weight
     */
    public String getWeight() {
        return weight;
    }

    /**
     * @param weight the weight to set
     */
    public void setWeight(String weight) {
        this.weight = weight;
    }

    /**
     * @return the toolClass
     */
    public String getToolClass() {
        return toolClass;
    }

    /**
     * @param toolClass the toolClass to set
     */
    public void setToolClass(String toolClass) {
        this.toolClass = toolClass;
    }

    /**
     * @return the natoStockroomNumber
     */
    public String getNatoStockroomNumber() {
        return natoStockroomNumber;
    }

    /**
     * @param natoStockroomNumber the natoStockroomNumber to set
     */
    public void setNatoStockroomNumber(String natoStockroomNumber) {
        this.natoStockroomNumber = natoStockroomNumber;
    }

    /**
     * @return the loantype
     */
    public String getLoantype() {
        return loantype;
    }

    /**
     * @param loantype the loantype to set
     */
    public void setLoantype(String loantype) {
        this.loantype = loantype;
    }

    /**
     * @return the industrialSecClass
     */
    public String getIndustrialSecClass() {
        return industrialSecClass;
    }

    /**
     * @param industrialSecClass the industrialSecClass to set
     */
    public void setIndustrialSecClass(String industrialSecClass) {
        this.industrialSecClass = industrialSecClass;
    }

    /**
     * @return the custodian
     */
    public String getCustodian() {
        return custodian;
    }

    /**
     * @param custodian the custodian to set
     */
    public void setCustodian(String custodian) {
        this.custodian = custodian;
    }

    /**
     * @return the invDate
     */
    public Date getInvDate() {
        return invDate;
    }

    /**
     * @param invDate the invDate to set
     */
    public void setInvDate(Date invDate) {
        this.invDate = invDate;
    }

    /**
     * @return the invRefDoc
     */
    public String getInvRefDoc() {
        return invRefDoc;
    }

    /**
     * @param invRefDoc the invRefDoc to set
     */
    public void setInvRefDoc(String invRefDoc) {
        this.invRefDoc = invRefDoc;
    }

    /**
     * @return the invRefDocDate
     */
    public Date getInvRefDocDate() {
        return invRefDocDate;
    }

    /**
     * @param invRefDocDate the invRefDocDate to set
     */
    public void setInvRefDocDate(Date invRefDocDate) {
        this.invRefDocDate = invRefDocDate;
    }

    /**
     * @return the invPostDate
     */
    public Date getInvPostDate() {
        return invPostDate;
    }

    /**
     * @param invPostDate the invPostDate to set
     */
    public void setInvPostDate(Date invPostDate) {
        this.invPostDate = invPostDate;
    }

    /**
     * @return the toolQuantity
     */
    public Long getToolQuantity() {
        return toolQuantity;
    }

    /**
     * @param toolQuantity the toolQuantity to set
     */
    public void setToolQuantity(Long toolQuantity) {
        this.toolQuantity = toolQuantity;
    }

    /**
     * @return the cost
     */
    public BigDecimal getCost() {
        return cost;
    }

    /**
     * @param cost the cost to set
     */
    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    /**
     * @return the extendedCost
     */
    public BigDecimal getExtendedCost() {
        return extendedCost;
    }

    /**
     * @param extendedCost the extendedCost to set
     */
    public void setExtendedCost(BigDecimal extendedCost) {
        this.extendedCost = extendedCost;
    }

    /**
     * @return the fedSupplyCode
     */
    public String getFedSupplyCode() {
        return fedSupplyCode;
    }

    /**
     * @param fedSupplyCode the fedSupplyCode to set
     */
    public void setFedSupplyCode(String fedSupplyCode) {
        this.fedSupplyCode = fedSupplyCode;
    }

    /**
     * @return the fedSupplyClass
     */
    public String getFedSupplyClass() {
        return fedSupplyClass;
    }

    /**
     * @param fedSupplyClass the fedSupplyClass to set
     */
    public void setFedSupplyClass(String fedSupplyClass) {
        this.fedSupplyClass = fedSupplyClass;
    }

}
