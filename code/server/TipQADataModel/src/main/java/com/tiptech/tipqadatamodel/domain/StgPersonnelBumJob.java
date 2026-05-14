// LINT_TAG 3D7380BF23E24823A3D5A521AD83490CE736B2CE1075A577856D878657CDEFFC

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_PERSONNEL_BUM_JOB")
public class StgPersonnelBumJob extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "PERSONNEL_BUM_JOB_ID")
    private long personnelBumJobId;
    @Column(name = "PERSONNEL_ID", nullable = false, length = 50)
    private String personnelId;
    @Column(name = "JOB_CODE", nullable = false, length = 20)
    private String jobCode;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
    private Date hostLastImportDate;


    public long getPersonnelBumJobId() {
      return personnelBumJobId;
    }

    public void setPersonnelBumJobId(long personnelBumJobId) {
      this.personnelBumJobId = personnelBumJobId;
    }

    public String getPersonnelId() {
      return personnelId;
    }

    public void setPersonnelId(String personnelId) {
      this.personnelId = personnelId;
    }

    public String getJobCode() {
      return jobCode;
    }

    public void setJobCode(String jobCode) {
      this.jobCode = jobCode;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    @Override
    public String toString() {
        return "StgPersonnelBumJob{" +
                "personnelBumJobId=" + personnelBumJobId +
                ", personnelId='" + personnelId + '\'' +
                ", jobCode='" + jobCode + '\'' +
                '}';
    }
}