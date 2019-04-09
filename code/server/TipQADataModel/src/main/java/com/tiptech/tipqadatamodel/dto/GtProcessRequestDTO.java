// LINT_TAG EAEBA0E3E8F2A47E17029893E916BCB041540DBC852C9993AC63F1A9A480D0D3

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author CSD5601
 */
public class GtProcessRequestDTO extends BaseRequestDTO{
    private Long gtsn;
    private String gtype;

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
}
