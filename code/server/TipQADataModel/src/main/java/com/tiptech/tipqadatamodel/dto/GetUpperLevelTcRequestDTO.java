package com.tiptech.tipqadatamodel.dto;

public class GetUpperLevelTcRequestDTO extends BaseRequestDTO {
    private long ulsn;

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }
}
