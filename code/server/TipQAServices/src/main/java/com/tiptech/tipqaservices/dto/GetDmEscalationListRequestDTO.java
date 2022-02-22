// LINT_TAG F088815D85D81A100354424779DD199387800613A3A4184D294A75D7F82FCC05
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
