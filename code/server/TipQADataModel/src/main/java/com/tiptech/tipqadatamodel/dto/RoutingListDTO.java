// LINT_TAG 18E6E077AA7BB9D39E6982FE931838512548A043EF54057C7CCF22163BA58158
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class RoutingListDTO {
    
     private long GRouteCodePk;
     private String routeCode;
     private String routeDesc;
     private long routeRev;
     private String RStatus;
     private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateModified;
     private String businessUnit;
     private Long ncsn;
     private String ncnumber;
     private String ncLetter;
     private Long lineNumber;
     private String origRouteCode;
     private String workOrder;
     private String mrpRouteRev;
     private String supersedePrev;
     private String hostMrpType;
     private String hostOrganization;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date hostLastImportDate;
     private String routeType;
     private String routeReleased;
     private long routeNumber;
     private long routingSequenceId;
     private String alternate;
     private String workCenter;
     private String workCenterDesc;
    
     public RoutingListDTO(Object[] queryResult){
        this.routeCode = (String)queryResult[0];
        this.routeDesc = (String)queryResult[1];
        if(queryResult[2] != null){
            this.routeRev = ((BigDecimal)queryResult[2]).longValue();
        }
        this.RStatus = (String)queryResult[3];
        this.whoModified = (String)queryResult[4];
        this.dateModified = (Date)queryResult[5];
        this.businessUnit = (String)queryResult[6];
        if(queryResult[7] != null){
          this.ncsn = ((BigDecimal)queryResult[7]).longValue();  
        }
        this.ncnumber = (String)queryResult[8];
        this.ncLetter = (String)queryResult[9];
        if(queryResult[10] != null){
            this.lineNumber = ((BigDecimal)queryResult[10]).longValue();
        }
        this.origRouteCode = (String)queryResult[11];
        this.workOrder = (String)queryResult[12];
        this.mrpRouteRev = (String)queryResult[13];
        this.supersedePrev = (String)queryResult[14];
        this.hostMrpType = (String)queryResult[15];
        this.hostOrganization = (String)queryResult[16];
        this.hostLastImportDate = (Date)queryResult[17];
        this.routeType = (String)queryResult[18];
        this.routeReleased = (String)queryResult[19];
        if(queryResult[20] != null){
            this.routeNumber = ((BigDecimal)queryResult[20]).longValue();
        }
        if(queryResult[21] != null){
            this.routingSequenceId = ((BigDecimal)queryResult[21]).longValue();
        }
        this.alternate = (String)queryResult[22];
        if(queryResult[23] != null){
            this.GRouteCodePk = ((BigDecimal)queryResult[23]).longValue();
        }
        this.workCenter = (String)queryResult[29];
        this.workCenterDesc = (String)queryResult[30];
     }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getWorkCenterDesc() {
        return workCenterDesc;
    }

    public void setWorkCenterDesc(String workCenterDesc) {
        this.workCenterDesc = workCenterDesc;
    }

    public long getGRouteCodePk() {
        return GRouteCodePk;
    }

    public void setGRouteCodePk(long GRouteCodePk) {
        this.GRouteCodePk = GRouteCodePk;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getRouteDesc() {
        return routeDesc;
    }

    public void setRouteDesc(String routeDesc) {
        this.routeDesc = routeDesc;
    }

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getOrigRouteCode() {
        return origRouteCode;
    }

    public void setOrigRouteCode(String origRouteCode) {
        this.origRouteCode = origRouteCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getMrpRouteRev() {
        return mrpRouteRev;
    }

    public void setMrpRouteRev(String mrpRouteRev) {
        this.mrpRouteRev = mrpRouteRev;
    }

    public String getSupersedePrev() {
        return supersedePrev;
    }

    public void setSupersedePrev(String supersedePrev) {
        this.supersedePrev = supersedePrev;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getRouteType() {
        return routeType;
    }

    public void setRouteType(String routeType) {
        this.routeType = routeType;
    }

    public String getRouteReleased() {
        return routeReleased;
    }

    public void setRouteReleased(String routeReleased) {
        this.routeReleased = routeReleased;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }
     
     
}
