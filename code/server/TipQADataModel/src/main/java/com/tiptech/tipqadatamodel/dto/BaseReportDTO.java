// LINT_TAG 496E931D6AD9B54BC8A75152E24D615B750622A573651B49602CCA2959059D77
package com.tiptech.tipqadatamodel.dto;

public class BaseReportDTO {
    private String emailTo;
    private String emailCc;
    private String emailSubject;
    private String emailBody;
    private String emailClass;
    private String businessUnit;
    private String messageType;

    // until we get a way to dynamically create objects import all dtos used by this method
    private AmProcessReportDTO amProcessReport;
    private CaReportRequestDTO caReportRequestDTO;
    private GtProcessReportRequestDTO gtProcessReportRequestDTO;
    private IpReportRequestDTO ipReportRequestDTO;
    private NcReportRequestDTO ncReportRequestDTO;
    private ReceivingInspectionRecordRequestDTO receivingInspectionRecordRequestDTO;

    public ReceivingInspectionRecordRequestDTO getReceivingInspectionRecordRequestDTO() {
        return receivingInspectionRecordRequestDTO;
    }

    public void setReceivingInspectionRecordRequestDTO(ReceivingInspectionRecordRequestDTO receivingInspectionRecordRequestDTO) {
        this.receivingInspectionRecordRequestDTO = receivingInspectionRecordRequestDTO;
    }

    public NcReportRequestDTO getNcReportRequestDTO() {
        return ncReportRequestDTO;
    }

    public void setNcReportRequestDTO(NcReportRequestDTO ncReportRequestDTO) {
        this.ncReportRequestDTO = ncReportRequestDTO;
    }

    public IpReportRequestDTO getIpReportRequestDTO() {
        return ipReportRequestDTO;
    }

    public void setIpReportRequestDTO(IpReportRequestDTO ipReportRequestDTO) {
        this.ipReportRequestDTO = ipReportRequestDTO;
    }

    public GtProcessReportRequestDTO getGtProcessReportRequestDTO() {
        return gtProcessReportRequestDTO;
    }

    public void setGtProcessReportRequestDTO(GtProcessReportRequestDTO gtProcessReportRequestDTO) {
        this.gtProcessReportRequestDTO = gtProcessReportRequestDTO;
    }

    public CaReportRequestDTO getCaReportRequestDTO() {
        return caReportRequestDTO;
    }

    public void setCaReportRequestDTO(CaReportRequestDTO caReportRequestDTO) {
        this.caReportRequestDTO = caReportRequestDTO;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getEmailClass() {
        return emailClass;
    }

    public void setEmailClass(String emailClass) {
        this.emailClass = emailClass;
    }

    public String getEmailTo() {
        return emailTo;
    }

    public void setEmailTo(String emailTo) {
        this.emailTo = emailTo;
    }

    public String getEmailCc() {
        return emailCc;
    }

    public void setEmailCc(String emailCc) {
        this.emailCc = emailCc;
    }

    public String getEmailSubject() {
        return emailSubject;
    }

    public void setEmailSubject(String emailSubject) {
        this.emailSubject = emailSubject;
    }

    public String getEmailBody() {
        return emailBody;
    }

    public void setEmailBody(String emailBody) {
        this.emailBody = emailBody;
    }

    public AmProcessReportDTO getAmProcessReport() {
        return amProcessReport;
    }

    public void setAmProcessReport(AmProcessReportDTO amProcessReport) {
        this.amProcessReport = amProcessReport;
    }

    public String getMessageType() {
        return messageType;
    }

    public void setMessageType(String messageType) {
        this.messageType = messageType;
    }
}
