// LINT_TAG B9F0A3C61245CBFFFDE1A94971471265DFFA52ED46D57D72B4536E9E875A1F89
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;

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
    
    public Date getValidDate(Date givenDate) {
        Date baseDate = DateUtils.getDateFromISOString("1970-01-01 00:00:00");
        if (givenDate != null && baseDate.after(givenDate)) {
            givenDate = null;
        }
        return givenDate;
    }
    
}
