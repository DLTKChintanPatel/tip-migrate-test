/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmChildDocs;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmChildDocsRequestDTO {
    
     private long dmsn;
     private String businessUnit;
     
     private List<DmChildDocs> DmChildDocsList;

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

    public List<DmChildDocs> getDmChildDocsList() {
        return DmChildDocsList;
    }

    public void setDmChildDocsList(List<DmChildDocs> DmChildDocsList) {
        this.DmChildDocsList = DmChildDocsList;
    }
     
}
