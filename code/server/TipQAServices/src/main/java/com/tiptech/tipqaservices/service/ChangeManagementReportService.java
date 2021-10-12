// LINT_TAG CE26A521701C540C438DDA5634B9956AA9F7FD8EFDDD1888A19862C3C63AA49A
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.CmReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.ServletContext;
import java.io.File;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service(value = "ChangeManagementReportService")
public class ChangeManagementReportService extends BaseDAO {
    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;

    public ReportResponseDTO generateCmReportFromUI(CmReportRequestDTO request) throws Throwable {
        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
        ReportResponseDTO response = new ReportResponseDTO();

        if ("listOfAllCm".equals(request.getReportOption())) {
            response = fillJasperReportForAllCm(request.getCmsnList(), request.getBusinessUnit(), request.isHeaderImage());
            reportToWriteList.add(new ReportRequestToWriteDTO(response, null));
        }
//        else {
//            String webAppContextPath = context.getRealPath("");
//            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"apqProcessReport" + File.separator + "apqProcessReport.jasper";
//            List<Long> apqsnList = request.getApqsnList();
//            for(Long apqsn : apqsnList) {
//                List <Long> attachmentList = new ArrayList<>();
//                ApqReportRequestDTO req = new ApqReportRequestDTO();
//                PropertyHelper.copyProperties(request, req);
//                req.setApqsn(apqsn);
//                ReportResponseDTO responsePdf =  this.fillJasperReportFromUI(compiledReportFilePath, req, attachmentList);
//                List<AttachmentRequestDTO> attachmentRequestDTOList = new ArrayList<>();
//                for (Long attachmentGroup : attachmentList) {
//                    AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
//                    attachmentRequest.setAttachmentGrp(attachmentGroup);
//                    attachmentRequest.setBusinessUnit(request.getBusinessUnit());
//                    attachmentRequest.setrStatus("A");
//                    attachmentRequest.setModuleType("CM");
//                    attachmentRequestDTOList.add(attachmentRequest);
//                }
//                reportToWriteList.add(new ReportRequestToWriteDTO(responsePdf, request.isPrintRelatedAttachments() && attachmentRequestDTOList.size() > 0 ? attachmentRequestDTOList : null));
//            }
//        }
        response = reportService.generateZipReport(reportToWriteList, "CmProcessReport", request.getBusinessUnit(), request.isPrintRelatedAttachments());
        return response;
    }

    public ReportResponseDTO fillJasperReportForAllCm(List<Long> cmsnList, String businessUnit, boolean showHeaderImage) throws JRException, IllegalArgumentException, Exception {
        List<CmListResultDTO> cmDataList = new ArrayList<>();

        if(!cmsnList.isEmpty()) {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
            cmDataList = changeManagementDAO.getCmList(null, null, null,
                    businessUnit, businessUnitList, null, new QueryOptionsDTO(), 0, 0L, cmsnList, false);
            for (CmListResultDTO item : cmDataList) {
                timeZoneConvertService.convertTimeZoneForCmListResultDTO(item);
            }
        }

        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(cmDataList);
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ItemDataSource", itemsJRBean);
        parameters.put("companyLogo", reportService.getCompanyLogo());
        parameters.put("showGraphicHeader", showHeaderImage);

        /* Using compiled version(.jasper) of Jasper to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "cmProcessReport" + File.separator + "cmProcessReportForAllCm.jasper";
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "CM Process Report For CM LIST.pdf");

        return response;
    }
}
