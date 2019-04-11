// LINT_TAG 324BCCF4E954D26A991EE3389EBD9066B34EA19A4395FA23419BE33FE36E84CC

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author CSD5601
 */
public class GtProcessRequestDTO extends BaseRequestDTO{
    private Long gtsn;
    private String gtype;
    private String status;

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }
    
    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
