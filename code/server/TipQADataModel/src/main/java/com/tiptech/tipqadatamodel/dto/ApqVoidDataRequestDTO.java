// LINT_TAG DE31EBFE09AF0F3128267E696A4CCE1F29FE61FD723D687CAB6419A031EF6FAA
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ApqVoidDataRequestDTO {

    private String apqNumber;
    private String apqPo;
    private Long apqLn;
    private List<String> apqStatus;

    public ApqVoidDataRequestDTO(){}

    public String getApqNumber() {
        return apqNumber;
    }

    public void setApqNumber(String apqNumber) {
        this.apqNumber = apqNumber;
    }

    public String getApqPo() {
        return apqPo;
    }

    public void setApqPo(String apqPo) {
        this.apqPo = apqPo;
    }

    public Long getApqLn() {
        return apqLn;
    }

    public void setApqLn(Long apqLn) {
        this.apqLn = apqLn;
    }

    public List<String> getApqStatus() {
        return apqStatus;
    }

    public void setApqStatus(List<String> apqStatus) {
        this.apqStatus = apqStatus;
    }
}
