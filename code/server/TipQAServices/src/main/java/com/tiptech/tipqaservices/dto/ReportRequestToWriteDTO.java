// LINT_TAG D29693CEF07D7F47436C0D6769701F235C0AA34916B2CEFCCD80F4FD3270BF81

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;

import java.util.List;


public class ReportRequestToWriteDTO {
    private ReportResponseDTO reportResponse;
    private List <AttachmentRequestDTO> attachmentList;
    private List <AttachmentResponseDTO> attachmentResponseList;
    private boolean attachResponseListAvailable;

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

    public ReportRequestToWriteDTO(){}

    public ReportRequestToWriteDTO(ReportResponseDTO reportResponse, List <AttachmentRequestDTO> attachmentList){
        this.reportResponse = reportResponse;
        this.attachmentList = attachmentList;
    }

    public List<AttachmentResponseDTO> getAttachmentResponseList() {
        return attachmentResponseList;
    }

    public void setAttachmentResponseList(List<AttachmentResponseDTO> attachmentResponseList) {
        this.attachmentResponseList = attachmentResponseList;
    }

    public boolean isAttachResponseListAvailable() {
        return attachResponseListAvailable;
    }

    public void setAttachResponseListAvailable(boolean attachResponseListAvailable) {
        this.attachResponseListAvailable = attachResponseListAvailable;
    }
}
