// LINT_TAG E16610D529948F9E533731DB39AABB20D6F9AF13A3DA5AA02BD063C9E3DBEE15
package com.tiptech.tipqadatamodel.domain;


import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;

import java.util.Date;

/**
 * @author touhid
 */
public class StgCommon extends StgBase {
    private long id;
    private String transactionType;

    private Date hostImportedAt;
    private Date hostModifiedAt;
    private String hostMrpType;
    private String hostOrganization;

    public StgCommon() {
    }

    public void generateDefaultValues(AgentInfoDTO agentInfo) {
        super.generateDefaultValues(agentInfo);
        this.setHostImportedAt(new Date());
        this.setHostMrpType(agentInfo.getMrpType());
        this.setTransactionType("A");
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public Date getHostImportedAt() {
        return hostImportedAt;
    }

    public void setHostImportedAt(Date hostImportedAt) {
        this.hostImportedAt = hostImportedAt;
    }

    public Date getHostModifiedAt() {
        return hostModifiedAt;
    }

    public void setHostModifiedAt(Date hostModifiedAt) {
        this.hostModifiedAt = hostModifiedAt;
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

    @Override
    public String toString() {
        return "StgCommon{" +
                "id=" + id +
                ", transactionType='" + transactionType + '\'' +
                ", hostImportedAt=" + hostImportedAt +
                ", hostModifiedAt=" + hostModifiedAt +
                ", hostMrpType='" + hostMrpType + '\'' +
                ", hostOrganization='" + hostOrganization + '\'' +
                '}';
    }
}
