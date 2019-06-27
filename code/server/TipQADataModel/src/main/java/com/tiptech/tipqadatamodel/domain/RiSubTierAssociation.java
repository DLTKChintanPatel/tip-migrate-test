// LINT_TAG D39538D55B75A63814E9E91D67EE6A2E868A8A515270DCB99CF7DCE0EE34E21B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;


public class RiSubTierAssociation extends DomainBase {
    private long riRecordPk;
    private String businessUnit;
    private String subTierName;
    private String subTierNumber;
    
    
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
