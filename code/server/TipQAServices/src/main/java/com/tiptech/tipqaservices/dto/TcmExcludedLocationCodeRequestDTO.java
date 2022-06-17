// LINT_TAG B7E31F9AC1FAF947270CD9728027084863DE2C2DBD71F840F3BC6033722BF516
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TcmExcludedLocationCodeRequestDTO extends BaseRequestDTO {
    private String locateCode;
    private long revision;

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }
}
