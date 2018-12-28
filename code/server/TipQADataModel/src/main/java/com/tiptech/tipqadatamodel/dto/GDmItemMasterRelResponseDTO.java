/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author CSD5597
 */
public class GDmItemMasterRelResponseDTO {

    private BigDecimal GDmItemMasterRelPk;
    private BigDecimal dmsn;
    private String partNumber;
    private String businessUnit;
    private String whoModified;
    private Date dateModified;
    private String dmsnBusinessUnit;
    private String description;
    private String designAuthority;
    private String partGroup;
    private String partCriticalityCode;
    private String comodityCode;
    private String buyer;
    private String planner;

    public GDmItemMasterRelResponseDTO(Object[] element) {
        this.GDmItemMasterRelPk = (BigDecimal) element[0];
        this.dmsn = (BigDecimal) element[1];
        this.partNumber = (String) element[2];
        this.businessUnit = (String) element[3];
        this.whoModified = (String) element[4];
        this.dateModified = (element[5] != null) ? (Date) element[5] : null;
        this.dmsnBusinessUnit = (String) element[6];
        this.description = (String) element[7];
        this.partGroup = (String) element[8];
        this.partCriticalityCode = (String) element[9];
        this.comodityCode = (String) element[10];
        this.buyer = (String) element[11];
        this.planner = (String) element[12];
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
