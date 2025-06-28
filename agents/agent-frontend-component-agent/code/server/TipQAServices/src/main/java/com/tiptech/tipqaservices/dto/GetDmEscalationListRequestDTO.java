// LINT_TAG 43195C701CE9AAF9F1C2E376587C1549106FBC45D275EA614C88AD5911AA5D3D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.Date;
import java.util.List;

public class GetDmEscalationListRequestDTO extends BaseRequestDTO {

    private Long dmsn;
    private String dmTypeCode;
    private Date nextEscDateFrom;
    private Date nextEscDateTo;
    private List<String> dmStatusList;

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public Date getNextEscDateFrom() {
        return nextEscDateFrom;
    }

    public void setNextEscDateFrom(Date nextEscDateFrom) {
        this.nextEscDateFrom = nextEscDateFrom;
    }

    public Date getNextEscDateTo() {
        return nextEscDateTo;
    }

    public void setNextEscDateTo(Date nextEscDateTo) {
        this.nextEscDateTo = nextEscDateTo;
    }

    public List<String> getDmStatusList() {
        return dmStatusList;
    }

    public void setDmStatusList(List<String> dmStatusList) {
        this.dmStatusList = dmStatusList;
    }

}
