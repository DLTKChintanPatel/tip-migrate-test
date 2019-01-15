// LINT_TAG C2EBFBCBC6054DCA7C9DBF82BB1CECF839D05E137DF9A65852F59F207BEA0663
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmSubscriptionRelation;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmSubscriptionRelationRequestDTO {

    private long dmsn;
    private String businessUnit;
    private List<DmSubscriptionRelation> dmSubscriptionRelationList;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<DmSubscriptionRelation> getDmSubscriptionRelationList() {
        return dmSubscriptionRelationList;
    }

    public void setDmSubscriptionRelationList(List<DmSubscriptionRelation> dmSubscriptionRelationList) {
        this.dmSubscriptionRelationList = dmSubscriptionRelationList;
    }

    
}
