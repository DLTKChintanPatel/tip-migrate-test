// LINT_TAG BE21232FE382721675801C365046DA97A6CBAD82B86FEBD3D10B5B5024C0AEDF
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ApqVoidDataRequestDTO {

    private String apqNumber;
    private String apqPo;
    private String apqLn;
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

    public String getApqLn() {
        return apqLn;
    }

    public void setApqLn(String apqLn) {
        this.apqLn = apqLn;
    }

    public List<String> getApqStatus() {
        return apqStatus;
    }

    public void setApqStatus(List<String> apqStatus) {
        this.apqStatus = apqStatus;
    }
}
