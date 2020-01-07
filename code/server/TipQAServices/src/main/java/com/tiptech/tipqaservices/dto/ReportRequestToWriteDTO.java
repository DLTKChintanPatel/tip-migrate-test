// LINT_TAG E108878DA96B84ECC0DA39B1D404C624A6CE9CF25671041A4CACB977C478FD89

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
