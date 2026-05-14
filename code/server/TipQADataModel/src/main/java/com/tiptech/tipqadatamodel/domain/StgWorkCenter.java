// LINT_TAG 1E47D7CDDE5CABC3DF6C57A2E31857685D1D6CE91812D35B9FF6C07700BC89FB
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@AllArgsConstructor
@Entity
@Table(name = "STG_WORK_CENTER")
public class StgWorkCenter extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "WORK_CENTER_ID")
    private long workCenterId;
    @Column(name = "WORK_CENTER", nullable = false, length = 30)
    private String workCenter;
    @Column(name = "WC_DESC", length = 40)
    private String wcDesc;

    public StgWorkCenter () {
    }

    public long getWorkCenterId() {
        return workCenterId;
    }

    public void setWorkCenterId(long workCenterId) {
        this.workCenterId = workCenterId;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getWcDesc() {
        return wcDesc;
    }

    public void setWcDesc(String wcDesc) {
        this.wcDesc = wcDesc;
    }

    @Override
    public String toString() {
        return "StgWorkCenter{" +
                "workCenterId=" + workCenterId +
                ", workCenter='" + workCenter + '\'' +
                ", wcDesc='" + wcDesc + '\'' +
                '}';
    }
}