// LINT_TAG A1651F98CC8D4E564C9E9A5EBB5D67CD116A03457CF5B3058E8BFF2059A0A765
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class DmItemDTO extends GDmItemMasterRel {
    private String partDesc;
    private String designAuthority;
    private String partCriticalityCode;
    private String partGroup;
    private String partBuyer;
    private String partPlanner;
    private String commRefNum;

    public DmItemDTO() {
    }
    
    public DmItemDTO(Object[] temp) {
        this.setDmsn(((BigDecimal)temp[0]).longValue());
        this.setPartNumber((String) temp[1]);
        this.setBusinessUnit((String) temp[2]);
        this.setWhoModified((String) temp[3]);
        this.setDateModified((Date) temp[4]);
        this.setDmsnBusinessUnit((String) temp[5]);
        this.setGDmItemMasterRelPk(((BigDecimal)temp[6]).longValue());
        this.setPartDesc((String) temp[7]);
        this.setDesignAuthority((String) temp[8]);
        this.setPartCriticalityCode((String) temp[9]);
        this.setPartGroup((String) temp[10]);
        this.setPartBuyer((String) temp[11]);
        this.setPartPlanner((String) temp[12]);
        this.setCommRefNum((String) temp[13]);
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getDesignAuthority() {
        return designAuthority;
    }

    public void setDesignAuthority(String designAuthority) {
        this.designAuthority = designAuthority;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
}
