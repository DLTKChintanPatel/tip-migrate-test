// LINT_TAG B57384E781109A2E941685BFD9D9E31AA16B12604D926BD34F6ECC96B0B7E631
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.domain.CaType;

public class CaTypeDTO  extends CaType {

    private String caTypeCommentsText;
    private boolean caTypeCommentsUpdated;

    public String getCaTypeCommentsText() {
        return caTypeCommentsText;
    }

    public void setCaTypeCommentsText(String caTypeCommentsText) {
        this.caTypeCommentsText = caTypeCommentsText;
    }

    public boolean isCaTypeCommentsUpdated() {
        return caTypeCommentsUpdated;
    }

    public void setCaTypeCommentsUpdated(boolean caTypeCommentsUpdated) {
        this.caTypeCommentsUpdated = caTypeCommentsUpdated;
    }
}
