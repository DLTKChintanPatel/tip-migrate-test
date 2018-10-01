// LINT_TAG 6019C787E01A38434348B8F825E8B6C1546F793E46A55BBC1409E280454AA44
package com.tiptech.tipqaservices.dto;

public class SerialNumberSaveDTO {

    private String serialNum;
    private String mrpStatus;
    private long ipTransactSn;

    public SerialNumberSaveDTO(String serialNum, String mrpStatus, long ipTransactSn) {
        this.serialNum = serialNum;
        this.mrpStatus = mrpStatus;
        this.ipTransactSn = ipTransactSn;
    }

    public SerialNumberSaveDTO() {
    }
    
    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public long getIpTransactSn() {
        return ipTransactSn;
    }

    public void setIpTransactSn(long ipTransactSn) {
        this.ipTransactSn = ipTransactSn;
    }
    
}
