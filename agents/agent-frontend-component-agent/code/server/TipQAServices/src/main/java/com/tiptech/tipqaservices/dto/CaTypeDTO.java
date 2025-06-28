// LINT_TAG 552FD42519CA5DEE994967D7C446E58CBF3667F9C6F60397AE005B062A9419B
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
