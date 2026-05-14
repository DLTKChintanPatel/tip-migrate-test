// LINT_TAG 232BF477DE38C77AEB9C1CA1C57D1CF07F61ED763054794A47AC7F11CB5BA941
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;
import jakarta.xml.bind.annotation.XmlRootElement;
import java.util.Date;

/**
 *
 * @author mob
 */
@MappedSuperclass
@XmlRootElement(name = "CommodityHost")
public class StgMasterBase extends StgBase {


    @Column(name = "HOST_LAST_MODIFIED_DATE", length = 8)
    private Date hostLastModifiedDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
    private Date hostLastImportDate;
    @Column(name = "HOST_MRP_TYPE", nullable = false, length = 20)
    private String hostMrpType;
    @Column(name = "HOST_ORGANIZATION", length = 10)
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

    @Override
    public String toString() {
        return "StgMasterBase{" +
                "hostLastModifiedDate=" + hostLastModifiedDate +
                ", hostLastImportDate=" + hostLastImportDate +
                ", hostMrpType='" + hostMrpType + '\'' +
                ", hostOrganization='" + hostOrganization + '\'' +
                '}';
    }
}
