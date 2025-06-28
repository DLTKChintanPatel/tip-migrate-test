// LINT_TAG 2322ADB08AFC08A3EA622C1003E007853C210256C09CFA54F01F507B445523C3
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class CmVoidListRequestDTO extends BaseRequestDTO {

    private String cmnumber;
    private String cmPn;
    private String cmPo;
    private List<String> cmStatus;


    public CmVoidListRequestDTO() {
    }

    public String getCmnumber() {
        return cmnumber;
    }

    public void setCmnumber(String cmnumber) {
        this.cmnumber = cmnumber;
    }

    public String getCmPn() {
        return cmPn;
    }

    public void setCmPn(String cmPn) {
        this.cmPn = cmPn;
    }

    public String getCmPo() {
        return cmPo;
    }

    public void setCmPo(String cmPo) {
        this.cmPo = cmPo;
    }

    public List<String> getCmStatus() {
        return cmStatus;
    }

    public void setCmStatus(List<String> cmStatus) {
        this.cmStatus = cmStatus;
    }

}
