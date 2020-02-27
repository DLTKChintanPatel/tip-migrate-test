// LINT_TAG BF322A7293D185DF6B7C8267026A42A2ADAE63EF87EAF796F2CA60F97F0B1F34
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
