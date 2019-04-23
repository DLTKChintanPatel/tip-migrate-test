// LINT_TAG 2718E6AC8A6B98253A29683C9ACD0F33201164C393D5E1DA564B29099D1441F7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author aef
 */
public class GOperationExt extends DomainBase{
    private String operationCode;
    private String businessUnit;
    private long revision; //links to gOperation or gOperationHist
    private String reqSfeWitness;
    private Long planNumber;

    public GOperationExt() {
        super();
    }

    public GOperationExt(String operationCode, String businessUnit, long revision, String reqSfeWitness) {
        this.operationCode = operationCode;
        this.businessUnit = businessUnit;
        this.revision = revision;
        this.reqSfeWitness = reqSfeWitness;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getReqSfeWitness() {
        return reqSfeWitness;
    }

    public void setReqSfeWitness(String reqSfeWitness) {
        this.reqSfeWitness = reqSfeWitness;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }
    
    
}
