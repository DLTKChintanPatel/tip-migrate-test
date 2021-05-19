// LINT_TAG 6F53B9032881A42AABB15C230238D183608920964D33828AEAFCC39C358A2630
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class FmeVoidDataRequestDTO {

    private String fmeNumber;
    private String fmePn;
    private String fmePo;
    private Long fmeLn;
    private List<String> fmeStatus;

    public FmeVoidDataRequestDTO(){}

    public String getFmeNumber() {
        return fmeNumber;
    }

    public void setFmeNumber(String fmeNumber) {
        this.fmeNumber = fmeNumber;
    }

    public String getFmePn() {
        return fmePn;
    }

    public void setFmePn(String fmePn) {
        this.fmePn = fmePn;
    }

    public String getFmePo() {
        return fmePo;
    }

    public void setFmePo(String fmePo) {
        this.fmePo = fmePo;
    }

    public Long getFmeLn() {
        return fmeLn;
    }

    public void setFmeLn(Long fmeLn) {
        this.fmeLn = fmeLn;
    }

    public List<String> getFmeStatus() {
        return fmeStatus;
    }

    public void setFmeStatus(List<String> fmeStatus) {
        this.fmeStatus = fmeStatus;
    }
}
