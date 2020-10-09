// LINT_TAG 70A3BEAA92696FEDCC15DDFA28F62949D22B73F845B1C2DFE795252C4B821DBE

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

    public ReportRequestToWriteDTO(){}

    public ReportRequestToWriteDTO(ReportResponseDTO reportResponse, List <AttachmentRequestDTO> attachmentList){
        this.reportResponse = reportResponse;
        this.attachmentList = attachmentList;
    }
}
