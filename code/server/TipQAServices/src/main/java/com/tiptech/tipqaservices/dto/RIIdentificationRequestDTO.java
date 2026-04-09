// LINT_TAG ED91D2A85D5443A18831DD99D85DCA153FF51CEF404BB4D0551BF492B091BC9E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RIIdentificationRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;
    private String reversalComment;

    public String getReversalComment() {
        return reversalComment;
    }

    public void setReversalComment(String reversalComment) {
        this.reversalComment = reversalComment;
    }

    public RIIdentificationRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    private boolean deleteSpcSession;

    public boolean isDeleteSpcSession() {
        return deleteSpcSession;
    }

    public void setDeleteSpcSession(boolean deleteSpcSession) {
        this.deleteSpcSession = deleteSpcSession;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if(risn == null || risn == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(risn);
        }
        return message;
    }


    @Override
    public String toString() {
        return "RIIdentificationRequestDTO{" + "businessUnit=" + businessUnit + ", risn=" + risn + '}';
    }
    
}
