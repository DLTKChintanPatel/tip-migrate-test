// LINT_TAG 8932F094CFAE4E81A5107C59E8ABE1312DB15A7F6FB816EEC5A343DD25B9D366
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;


public class CurrentBusinessUnitDTO extends AcIdsBum {
    private String supervisorFirstName;
    private String supervisroLastName;
    private String personnelTitleDescription;
    private String deptNumDescription;
    private String workShiftDescription;
    private String restrictCustomerName;
    private String commentText;
    private boolean commentTextUpdated;

    public void setSupervisorFirstName(String supervisorFirstName) {
        this.supervisorFirstName = supervisorFirstName;
    }

    public void setSupervisroLastName(String supervisroLastName) {
        this.supervisroLastName = supervisroLastName;
    }

    public void setPersonnelTitleDescription(String personnelTitleDescription) {
        this.personnelTitleDescription = personnelTitleDescription;
    }

    public void setDeptNumDescription(String deptNumDescription) {
        this.deptNumDescription = deptNumDescription;
    }

    public void setWorkShiftDescription(String workShiftDescription) {
        this.workShiftDescription = workShiftDescription;
    }

    public void setRestrictCustomerName(String restrictCustomerName) {
        this.restrictCustomerName = restrictCustomerName;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public void setCommentTextUpdated(boolean commentTextUpdated) {
        this.commentTextUpdated = commentTextUpdated;
    }

    public String getSupervisorFirstName() {
        return supervisorFirstName;
    }

    public String getSupervisroLastName() {
        return supervisroLastName;
    }

    public String getPersonnelTitleDescription() {
        return personnelTitleDescription;
    }

    public String getDeptNumDescription() {
        return deptNumDescription;
    }

    public String getWorkShiftDescription() {
        return workShiftDescription;
    }

    public String getRestrictCustomerName() {
        return restrictCustomerName;
    }

    public String getCommentText() {
        return commentText;
    }

    public boolean isCommentTextUpdated() {
        return commentTextUpdated;
    }
}
