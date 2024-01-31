//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

public class SnTransSnDTO extends BaseDTO{

    private Long snTransCurrSn;
    private Long revision;
    private Long snTransHistSn;
    private Boolean isSuccess;

    public Long getSnTransCurrSn() {
        return snTransCurrSn;
    }

    public void setSnTransCurrSn(Long snTransCurrSn) {
        this.snTransCurrSn = snTransCurrSn;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public Long getSnTransHistSn() {
        return snTransHistSn;
    }

    public void setSnTransHistSn(Long snTransHistSn) {
        this.snTransHistSn = snTransHistSn;
    }

    public Boolean getIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(Boolean isSuccess) {
        this.isSuccess = isSuccess;
    }
    
}
