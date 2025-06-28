// LINT_TAG 1E47D7CDDE5CABC3DF6C57A2E31857685D1D6CE91812D35B9FF6C07700BC89FB
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

@AllArgsConstructor
public class StgWorkCenter extends StgMasterBase {
    private long workCenterId;
    private String workCenter;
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