// LINT_TAG 9FF7AF00923CE58601BBDA877CE90365DAF63A1193377FCFE315007D2DE5D9FA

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
