// LINT_TAG B22C25E4919358B5061560DE34A7DE968DBB7C7614AA900E7476E3BAB6AB8955

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class TmPersonnelJobListDTO extends BaseRequestDTO{
    
    List<TmpersonnelJobDTO> tmpersonnelJobDTO;
    private long pisn;
    private boolean isDeleting;
    private String jobCodeValidationType;
    private String failedJobCode;
    private String loginId;
    private boolean acceptWarning;
    private boolean acceptInsertSkillRelationWarning;
    private boolean acceptDeleteWarning;

    public List<TmpersonnelJobDTO> getTmpersonnelJobDTO() {
        return tmpersonnelJobDTO;
    }

    public void setTmpersonnelJobDTO(List<TmpersonnelJobDTO> tmpersonnelJobDTO) {
        this.tmpersonnelJobDTO = tmpersonnelJobDTO;
    }

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public String getJobCodeValidationType() {
        return jobCodeValidationType;
    }

    public void setJobCodeValidationType(String jobCodeValidationType) {
        this.jobCodeValidationType = jobCodeValidationType;
    }

    public String getFailedJobCode() {
        return failedJobCode;
    }

    public void setFailedJobCode(String failedJobCode) {
        this.failedJobCode = failedJobCode;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isAcceptWarning() {
        return acceptWarning;
    }

    public void setAcceptWarning(boolean acceptWarning) {
        this.acceptWarning = acceptWarning;
    }

    public boolean isAcceptInsertSkillRelationWarning() {
        return acceptInsertSkillRelationWarning;
    }

    public void setAcceptInsertSkillRelationWarning(boolean acceptInsertSkillRelationWarning) {
        this.acceptInsertSkillRelationWarning = acceptInsertSkillRelationWarning;
    }

    public boolean isAcceptDeleteWarning() {
        return acceptDeleteWarning;
    }

    public void setAcceptDeleteWarning(boolean acceptDeleteWarning) {
        this.acceptDeleteWarning = acceptDeleteWarning;
    }
}
