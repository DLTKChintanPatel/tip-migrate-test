// LINT_TAG D98D64117559940572DDB858316598FD8357DBB6DA63DF7FE5EB51B8C28EBCC5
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
