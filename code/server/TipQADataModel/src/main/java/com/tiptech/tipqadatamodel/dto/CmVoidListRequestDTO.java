// LINT_TAG 236F15F017C5E29A0BD6355A711555CBC89196C27DD973F632D4A815194C5D00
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
