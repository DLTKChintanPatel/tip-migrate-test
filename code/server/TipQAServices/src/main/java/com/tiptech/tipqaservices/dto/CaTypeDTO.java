// LINT_TAG BFB76B227879C3F7ED915012D905A726B1A7EEA96EBED2B7E906BABD8AF67C04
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
