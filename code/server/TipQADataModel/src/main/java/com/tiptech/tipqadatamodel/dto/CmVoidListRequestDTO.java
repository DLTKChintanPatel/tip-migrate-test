// LINT_TAG EB5EB6BD08E82143407C6FD3A87C4E41EDD795A33CE5F966EE32F052AB51041A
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
