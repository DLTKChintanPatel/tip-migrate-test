// LINT_TAG C3FBE608C54FDF0988CBF473EB95554FE57D5D0C3C239E5754736A63517AC491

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
    private boolean acceptWarning;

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

    public boolean isAcceptWarning() {
        return acceptWarning;
    }

    public void setAcceptWarning(boolean acceptWarning) {
        this.acceptWarning = acceptWarning;
    }
}
