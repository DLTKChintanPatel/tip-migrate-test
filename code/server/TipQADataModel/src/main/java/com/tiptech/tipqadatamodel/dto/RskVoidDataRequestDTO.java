// LINT_TAG DE31EBFE09AF0F3128267E696A4CCE1F29FE61FD723D687CAB6419A031EF6FAA
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RskVoidDataRequestDTO {

    private String rskNumber;
    private String rskPo;
    private Long rskLn;
    private List<String> rskStatus;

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
}
