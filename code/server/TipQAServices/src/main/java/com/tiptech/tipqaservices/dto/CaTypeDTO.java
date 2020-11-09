// LINT_TAG DD445F09FA08C1243780226C5BA239EE44E2E5F4CA7A50EFDEE13A4155C898CF
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.domain.CaType;

public class CaTypeDTO  extends CaType {

    private String caTypeCommentsText;
    private boolean caTypeCommentsUpdated;
    private String discrepancyDesc;
    private String discrepancyDescTable;
    private String followUpDesc;
    private String followUpDescTable;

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

    public String getDiscrepancyDesc() {
        return discrepancyDesc;
    }

    public void setDiscrepancyDesc(String discrepancyDesc) {
        this.discrepancyDesc = discrepancyDesc;
    }

    public String getDiscrepancyDescTable() {
        return discrepancyDescTable;
    }

    public void setDiscrepancyDescTable(String discrepancyDescTable) {
        this.discrepancyDescTable = discrepancyDescTable;
    }

    public String getFollowUpDesc() {
        return followUpDesc;
    }

    public void setFollowUpDesc(String followUpDesc) {
        this.followUpDesc = followUpDesc;
    }

    public String getFollowUpDescTable() {
        return followUpDescTable;
    }

    public void setFollowUpDescTable(String followUpDescTable) {
        this.followUpDescTable = followUpDescTable;
    }
}
