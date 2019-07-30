// LINT_TAG 49C3CD71C015935350C0FCCA0E5580F6CC68846153A0F2D1DD1D2DAEFC3F252E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;

import java.util.Date;
import javax.xml.bind.annotation.XmlRootElement;

/**
 *
 * @author mob
 */
@XmlRootElement(name = "CommodityHost")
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



    public void generateDefaultValues(AgentInfoDTO agentInfo) {
        super.generateDefaultValues(agentInfo);
        this.setHostLastImportDate(new Date());
        this.setHostMrpType(agentInfo.getMrpType());
    }
    
}
