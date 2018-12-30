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

    public long getDmDocumentPk() {
        return dmDocumentPk;
    }

    public void setDmDocumentPk(long dmDocumentPk) {
        this.dmDocumentPk = dmDocumentPk;
    }

    public List<GDmCustomerRel> getDmCustomerRelList() {
        return dmCustomerRelList;
    }

    public void setDmCustomerRelList(List<GDmCustomerRel> dmCustomerRelList) {
        this.dmCustomerRelList = dmCustomerRelList;
    }

}
