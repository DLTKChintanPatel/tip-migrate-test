// LINT_TAG AB2FD9A3060F32571B58631EAE0B6E9EA490119562A393CD3871E1D0CC278D6A
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RskVoidDataRequestDTO {

    private String rskNumber;
    private String rskPo;
    private Long rskLn;
    private List<String> rskStatus;
    private String partNumber;

    public RskVoidDataRequestDTO(){}

    public String getRskNumber() {
        return rskNumber;
    }

    public void setRskNumber(String rskNumber) {
        this.rskNumber = rskNumber;
    }

    public String getRskPo() {
        return rskPo;
    }

    public void setRskPo(String rskPo) {
        this.rskPo = rskPo;
    }

    public Long getRskLn() {
        return rskLn;
    }

    public void setRskLn(Long rskLn) {
        this.rskLn = rskLn;
    }

    public List<String> getRskStatus() {
        return rskStatus;
    }

    public void setRskStatus(List<String> rskStatus) {
        this.rskStatus = rskStatus;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
}
