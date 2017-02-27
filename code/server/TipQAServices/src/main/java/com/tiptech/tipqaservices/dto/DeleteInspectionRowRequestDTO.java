package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class DeleteInspectionRowRequestDTO extends BaseDTO {
    private boolean deleteCriteria;
    private String businessUnit;
    private Long ipsn;
    private long numResultSn;
    private String critCode;
    private Long critRev;
    private Long critSn;
    private String critType;

    public boolean isDeleteCriteria() {
        return deleteCriteria;
    }

    public void setDeleteCriteria(boolean deleteCriteria) {
        this.deleteCriteria = deleteCriteria;
    }
    
    public long getNumResultSn() {
        return numResultSn;
    }

    public void setNumResultSn(long numResultSn) {
        this.numResultSn = numResultSn;
    }

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n deleteCriteria : ")
                .append(this.deleteCriteria)
                .append("/n businessUnit : ")
                .append(this.businessUnit)
                .append("/n ipsn : ")
                .append(this.ipsn)
                .append("/n numResultSn : ")
                .append(this.numResultSn)
                .append("/n critCode : ")
                .append(this.critCode)
                .append("/n critRev : ")
                .append(this.critRev)
                .append("/n critSn : ")
                .append(this.critSn)
                .append("/n critType : ")
                .append(this.critType);

            return strBu.toString(); 
    }
}
