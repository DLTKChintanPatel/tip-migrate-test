// LINT_TAG 66BEA7865C2FCDF6381C83071C724E734013E25DDDED6C54328C94EF1EFB0154
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmDocument;

import java.util.List;
public class DmApprovalsListResponseDTO extends BaseDTO{

    private List<DmAppr> ApprovalsResponseDTO;
    private DmDocument dmDocument;

    public List<DmAppr> getApprovalsResponseDTO() {
        return ApprovalsResponseDTO;
    }

    public void setApprovalsResponseDTO(List<DmAppr> ApprovalsResponseDTO) {
        this.ApprovalsResponseDTO = ApprovalsResponseDTO;
    }

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }

    @Override
    public String toString() {
        return "DmApprovalsListResponseDTO{" + "ApprovalsResponseDTO=" + ApprovalsResponseDTO + ", dmDocument=" + dmDocument + '}';
    }
}
