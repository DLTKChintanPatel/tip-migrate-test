// LINT_TAG C682E3B10755BB0EE864C15D2F4158DB3AB32E011493CF0D6DCF766E3E1C4F10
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
