// LINT_TAG 1EFB5B9A5BCC5FF55984C03E1463D20D8B2CA1C3828DFEF2D84C69AED0791C50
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
 * @author CSD5597
 */
public class GDmItemMasterRelResponseDTO {

    private BigDecimal dmsn;
    private String partNumber;
    private String whoModified;
    private String businessUnit;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String dmsnBusinessUnit;
    private BigDecimal GDmItemMasterRelPk;
    private String description;
    private String designAuthority;
    private String partCriticalityCode;
    private String partGroup;
    private String buyer;
    private String planner;
    private String comodityCode;

    public GDmItemMasterRelResponseDTO(Object[] element) {

        this.dmsn = (BigDecimal) element[0];
        this.partNumber = (String) element[1];
        this.businessUnit = (String) element[2];
        this.whoModified = (String) element[3];
       
        this.dateModified = (element[4] != null) ? (Date) element[4] : null;
        this.dmsnBusinessUnit = (String) element[5];
        this.GDmItemMasterRelPk = (BigDecimal) element[6];
        this.description = (String) element[7];
        this.designAuthority = (String) element[8];
        this.partCriticalityCode = (String) element[9];
        this.partGroup = (String) element[10];
        this.buyer = (String) element[11];
        this.planner = (String) element[12];
        this.comodityCode = (String) element[13];

    }

    public BigDecimal getGDmItemMasterRelPk() {
        return GDmItemMasterRelPk;
    }

    public void setGDmItemMasterRelPk(BigDecimal GDmItemMasterRelPk) {
        this.GDmItemMasterRelPk = GDmItemMasterRelPk;
    }

    public BigDecimal getDmsn() {
        return dmsn;
    }

    public void setDmsn(BigDecimal dmsn) {
        this.dmsn = dmsn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getDmsnBusinessUnit() {
        return dmsnBusinessUnit;
    }

    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDesignAuthority() {
        return designAuthority;
    }

    public void setDesignAuthority(String designAuthority) {
        this.designAuthority = designAuthority;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getComodityCode() {
        return comodityCode;
    }

    public void setComodityCode(String comodityCode) {
        this.comodityCode = comodityCode;
    }

    public String getBuyer() {
        return buyer;
    }

    public void setBuyer(String buyer) {
        this.buyer = buyer;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

}
