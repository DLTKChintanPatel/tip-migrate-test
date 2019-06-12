// LINT_TAG 53E1D600B9E3B6FDF53D9920D1D93DB822F092D51506373FEF6865E7F1B356F1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

/**
 *
 * @author mob
 */
public class StgMasterBase extends StgBase {

    private Date hostLastModifiedDate;
    private Date hostLastImportDate;
    private String hostMrpType;
    private String hostOrganization;

    public StgMasterBase() {
        super();
    }

    public Date getHostLastModifiedDate() {
        return hostLastModifiedDate;
    }

    public void setHostLastModifiedDate(Date hostLastModifiedDate) {
        this.hostLastModifiedDate = hostLastModifiedDate;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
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
    
}
