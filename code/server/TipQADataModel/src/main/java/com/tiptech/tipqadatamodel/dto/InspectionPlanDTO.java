/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
public class InspectionPlanDTO extends BaseDTO {
    private String critCode;
    private String critDesc;
    private String critType;
    private long critRev;
    private String skillLevel;
    private String planCode;  //method
    private BigDecimal aql;
    private long sampleSize;
    private String measurementReq;
    private String manufacturer;
    private long instMtsn;
    private String receiverNum;

    public InspectionPlanDTO(Object[] item) {
        this.critCode = (String)item[0];
        this.critDesc = (String)item[1];
        this.critType = Character.toString((char) item[2]);
        if (!isNull(item[3])) {
            long cr = ((BigDecimal)item[3]).longValue();
            this.critRev = cr;
        }
        this.skillLevel = (String)item[4];
        this.planCode = (String)item[5];
        this.aql = (BigDecimal)item[6];
        if (!isNull(item[7])) {
            long sz = ((BigDecimal)item[7]).longValue();
            this.sampleSize = sz;
        }
        this.measurementReq = (String)item[8];
        if (!isNull(item[9])) {
            this.manufacturer = (String)item[9];
        }
        if (!isNull(item[10])) {
            long mtsn = ((BigDecimal)item[10]).longValue();
            this.instMtsn = mtsn;
        }
        if (!isNull(item[11])) {
            this.receiverNum = (String)item[11];
        }
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }

    public long getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(long sampleSize) {
        this.sampleSize = sampleSize;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }
    
    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

}
