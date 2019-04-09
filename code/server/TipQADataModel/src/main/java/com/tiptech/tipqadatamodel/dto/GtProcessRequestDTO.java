// LINT_TAG BD754C45A54A3C78584FBE1CA8372FFA631A8D4E8D1FBCF97A3BA802E278174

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
