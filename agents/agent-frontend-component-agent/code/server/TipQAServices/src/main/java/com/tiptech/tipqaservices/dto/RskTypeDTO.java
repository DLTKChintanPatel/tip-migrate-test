// LINT_TAG 552FD42519CA5DEE994967D7C446E58CBF3667F9C6F60397AE005B062A9419B
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.domain.RskType;

public class RskTypeDTO  extends RskType {

    private String rskTypeCommentsText;
    private boolean rskTypeCommentsUpdated;
    private String discrepancyDesc;
    private String discrepancyDescTable;
    private String followUpDesc;
    private String followUpDescTable;

    public String getRskTypeCommentsText() {
        return rskTypeCommentsText;
    }

    public void setRskTypeCommentsText(String rskTypeCommentsText) {
        this.rskTypeCommentsText = rskTypeCommentsText;
    }

    public boolean isRskTypeCommentsUpdated() {
        return rskTypeCommentsUpdated;
    }

    public void setRskTypeCommentsUpdated(boolean rskTypeCommentsUpdated) {
        this.rskTypeCommentsUpdated = rskTypeCommentsUpdated;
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
