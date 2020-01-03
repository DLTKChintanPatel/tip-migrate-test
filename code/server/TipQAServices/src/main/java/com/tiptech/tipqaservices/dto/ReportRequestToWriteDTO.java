// LINT_TAG 72650EE53D8C44390CD5A801AF249CBAF8A230FE2EEF69CFE437CD6E056C44EB

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import java.util.List;


public class ReportRequestToWriteDTO {
    private ReportResponseDTO reportResponse;
    private List <AttachmentRequestDTO> attachmentList;

    public ReportResponseDTO getReportResponse() {
        return reportResponse;
    }

    public void setReportResponse(ReportResponseDTO reportResponse) {
        this.reportResponse = reportResponse;
    }

    public List<AttachmentRequestDTO> getAttachmentList() {
        return attachmentList;
    }

    public void setAttachmentList(List<AttachmentRequestDTO> attachmentList) {
        this.attachmentList = attachmentList;
    }
}
