// LINT_TAG E16610D529948F9E533731DB39AABB20D6F9AF13A3DA5AA02BD063C9E3DBEE15
package com.tiptech.tipqadatamodel.domain;


import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.MappedSuperclass;
import jakarta.persistence.Transient;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;

import java.util.Date;

/**
 * @author touhid
 */
@MappedSuperclass
public class StgCommon extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;
    @Transient
    private String transactionType;

    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false)
    private Date hostImportedAt;
    @Column(name = "HOST_LAST_MODIFIED_DATE")
    private Date hostModifiedAt;
    @Column(name = "HOST_MRP_TYPE", nullable = false, length = 20)
    private String hostMrpType;
    @Column(name = "HOST_ORGANIZATION", length = 10)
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
