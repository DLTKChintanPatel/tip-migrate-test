package com.tiptech.tipqaservices.service;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class DmNotificationListRequestDTO extends BaseDTO {

    private String docRev;
    private String businessUnit;
    private long dmsn;

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }
}
