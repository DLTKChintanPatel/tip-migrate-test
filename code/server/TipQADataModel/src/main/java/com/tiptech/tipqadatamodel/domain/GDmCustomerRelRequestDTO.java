/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.List;

/**
 *
 * @author CSD5597
 */
public class GDmCustomerRelRequestDTO {
    
    private long dmDocumentPk;
    private List<GDmCustomerRel> dmCustomerRelList;

    private String businessUnit;

    private long dmsn;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getDmDocumentPk() {
        return dmDocumentPk;
    }

    public void setDmDocumentPk(long dmDocumentPk) {
        this.dmDocumentPk = dmDocumentPk;
    }

    public List<GDmCustomerRel> getDmCustomerRelList() {
        return dmCustomerRelList;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public void setDmCustomerRelList(List<GDmCustomerRel> dmCustomerRelList) {
        this.dmCustomerRelList = dmCustomerRelList;
    }

}
