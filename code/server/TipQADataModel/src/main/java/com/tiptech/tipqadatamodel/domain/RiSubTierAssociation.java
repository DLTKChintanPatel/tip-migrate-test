// LINT_TAG AB76CE9B9924DC4CD75D075B8BBDEB13228EE1782B6D855F1627DE9FE1E03125
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;


public class RiSubTierAssociation extends DomainBase {
    private long riSubTierAssociationPk;
    private long riRecordPk;
    private String businessUnit;
    private String subTierName;
    private String subTierNumber;

    public long getRiSubTierAssociationPk() {
        return riSubTierAssociationPk;
    }

    public void setRiSubTierAssociationPk(long riSubTierAssociationPk) {
        this.riSubTierAssociationPk = riSubTierAssociationPk;
    }
    
    public RiSubTierAssociation() {
    }

    public RiSubTierAssociation(long riRecordPk, String businessUnit) {
        this.riRecordPk = riRecordPk;
        this.businessUnit = businessUnit;
    }

    public long getRiRecordPk() {
        return riRecordPk;
    }

    public void setRiRecordPk(long riRecordPk) {
        this.riRecordPk = riRecordPk;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public String getSubTierName() {
        return subTierName;
    }

    public void setSubTierName(String subTierName) {
        this.subTierName = subTierName;
    }

    public String getSubTierNumber() {
        return subTierNumber;
    }

    public void setSubTierNumber(String subTierNumber) {
        this.subTierNumber = subTierNumber;
    }
}
