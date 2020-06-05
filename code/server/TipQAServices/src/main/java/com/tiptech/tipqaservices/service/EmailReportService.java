// LINT_TAG 90A238378A97FF90B11B2229EA758AB7420D5655D4F6DF0CD66A34409DD8EAB
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseReportDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "EmailReportService")
@Scope("singleton")
public class EmailReportService {

    @Autowired
    private EmailService emailService;

    @Autowired
    private AuditProcessReportService auditProcessReportService;

    @Autowired
    private CorrectiveActionReportService correctiveActionReportService;

    @Autowired
    private IpInspectionReportService ipInspectionReportService;

    @Autowired
    private GtReportService gtReportService;

    @Autowired
    private NonconformanceReportService nonconformanceReportService;

    @Autowired
    private ReceivingInspectionCodeMaintenanceService riCodeMaintenanceService;

    final static Logger logger = LogManager.getLogger(EmailReportService.class);

    public BaseDTO generateAuditProcessReport(BaseReportDTO request) throws Throwable {
        BaseDTO response = new BaseDTO();
        ReportResponseDTO reportResponse = new ReportResponseDTO();
        switch(request.getEmailClass()){
            case "AmProcessReportDTO":
                reportResponse = auditProcessReportService.generateAuditProcessReport(request.getAmProcessReport());
                request.setMessageType("AM");
                break;
            case "CaReportRequestDTO":
                reportResponse = correctiveActionReportService.generateCorrectiveActionReport(request.getCaReportRequestDTO());
                request.setMessageType("CA");
                break;
            case "GtProcessReportRequestDTO":
                reportResponse = gtReportService.generateGtProcessReport(request.getGtProcessReportRequestDTO());
                request.setMessageType("GT");
                break;
            case "IpReportRequestDTO":
                reportResponse = ipInspectionReportService.generateIpReportFormUI(request.getIpReportRequestDTO());
                request.setMessageType("IP");
                break;
            case "NcReportRequestDTO":
                reportResponse = nonconformanceReportService.generateNcReportFromUI(request.getNcReportRequestDTO());
                request.setMessageType("NC");
                break;
            case "ReceivingInspectionRecordRequestDTO":
                reportResponse = riCodeMaintenanceService.generateRiReport(request.getReceivingInspectionRecordRequestDTO());
                request.setMessageType("RI");
                break;
            default:
                break;
        }

        if(StringHelper.isNullorEmpty(reportResponse.getFilename())){
            return response;
        }
        emailService.writeEmailRecordForReports(reportResponse, request);

        return response;
    }
}
