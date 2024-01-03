// LINT_TAG 1D166DFFF1D3A0673D389378AC3E41833C39A6B119E15A4643BEF2B5726A2FB6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.math.BigDecimal;
import java.util.List;

public class TraceableConfigurationUpdateLowerLevelRequestDTO extends BaseRequestDTO {

    private String businessUnit;
    private String loginId;
    private long ulsn;
    private BigDecimal ulRev;
    private List<LowerConfigurationDTO> lowerConfigurationList;
    private String allocationStatus;
    private boolean fromTransactMaterial;
    private String gLotLocatorId;
    private BigDecimal issuedQuantity;
    private String reasonCode;
    private long gLotTransactionsPk;
    private long gSnTransactionsPk;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public List<LowerConfigurationDTO> getLowerConfigurationList() {
        return lowerConfigurationList;
    }

    public void setLowerConfigurationList(List<LowerConfigurationDTO> lowerConfigurationDTOList) {
        this.lowerConfigurationList = lowerConfigurationDTOList;
    }

    public String getAllocationStatus() {
        return allocationStatus;
    }

    public void setAllocationStatus(String allocationStatus) {
        this.allocationStatus = allocationStatus;
    }

    public boolean isFromTransactMaterial() {
        return fromTransactMaterial;
    }

    public void setFromTransactMaterial(boolean fromTransactMaterial) {
        this.fromTransactMaterial = fromTransactMaterial;
    }

    public String getgLotLocatorId() {return gLotLocatorId;}

    public void setgLotLocatorId(String gLotLocatorId) {this.gLotLocatorId = gLotLocatorId;}

    public BigDecimal getIssuedQuantity() {return issuedQuantity;}

    public void setIssuedQuantity(BigDecimal issuedQuantity) {this.issuedQuantity = issuedQuantity;}

    public String getReasonCode() {
        return reasonCode;
    }

    public void setReasonCode(String reasonCode) {
        this.reasonCode = reasonCode;
    }
    
    public long getgLotTransactionsPk() {
        return gLotTransactionsPk;
    }
    
    public void setgLotTransactionsPk(long gLotTransactionsPk) {
        this.gLotTransactionsPk = gLotTransactionsPk;
    }
    
    public long getgSnTransactionsPk() {
        return gSnTransactionsPk;
    }
    
    public void setgSnTransactionsPk(long gSnTransactionsPk) {
        this.gSnTransactionsPk = gSnTransactionsPk;
    }
}
