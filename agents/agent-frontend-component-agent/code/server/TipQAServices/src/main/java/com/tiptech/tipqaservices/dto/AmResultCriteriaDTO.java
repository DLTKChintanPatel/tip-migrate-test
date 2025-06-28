// LINT_TAG A33BC3E1A37AAA41936F042EECA466D712A09D60F0229150A76ECC06A684168B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmCommCrit;

import java.util.List;

public class AmResultCriteriaDTO {
    List<AmCommCrit> auditTypeToCommonCritList;
    List<AmCommCrit> pgrpToCommonCritList;
    List<AmCommCrit> commodityToCommonCritList;
    List<AmCommCrit> processToCommonCritList;

    public List<AmCommCrit> getAuditTypeToCommonCritList() {
        return auditTypeToCommonCritList;
    }

    public void setAuditTypeToCommonCritList(List<AmCommCrit> auditTypeToCommonCritList) {
        this.auditTypeToCommonCritList = auditTypeToCommonCritList;
    }

    public List<AmCommCrit> getPgrpToCommonCritList() {
        return pgrpToCommonCritList;
    }

    public void setPgrpToCommonCritList(List<AmCommCrit> pgrpToCommonCritList) {
        this.pgrpToCommonCritList = pgrpToCommonCritList;
    }

    public List<AmCommCrit> getCommodityToCommonCritList() {
        return commodityToCommonCritList;
    }

    public void setCommodityToCommonCritList(List<AmCommCrit> commodityToCommonCritList) {
        this.commodityToCommonCritList = commodityToCommonCritList;
    }

    public List<AmCommCrit> getProcessToCommonCritList() {
        return processToCommonCritList;
    }

    public void setProcessToCommonCritList(List<AmCommCrit> processToCommonCritList) {
        this.processToCommonCritList = processToCommonCritList;
    }





}
