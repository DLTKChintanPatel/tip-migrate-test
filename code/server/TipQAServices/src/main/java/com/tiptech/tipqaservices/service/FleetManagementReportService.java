// LINT_TAG F17C3FD1B8D47B72367EB835FFEE07788261FF7DD61424D4E243FF7716991F67
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SnEventDAO;
import com.tiptech.tipqadatamodel.dto.MtbfReportingRequestDTO;
import com.tiptech.tipqadatamodel.dto.MtbfReportingResultDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.InputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service(value = "FleetManagementReportService")
@Scope("singleton")
public class FleetManagementReportService {

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private SnEventDAO snEventDAO;

    @Autowired
    private ReportService reportService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ServletContext context;

    public ReportResponseDTO getMtbfReport(MtbfReportingRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath;
        if ("partNumber".equals(req.getDataSource())) {
            compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "mtbfReport" + File.separator + "mtbfPartNumberReport.jasper";
        } else {
            compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "mtbfReport" + File.separator + "mtbfDataSegmentReport.jasper";
        }
        response = fillMtbfReport(compiledReportFilePath, req);
        return response;
    }

    private ReportResponseDTO fillMtbfReport(String compiledReportFilePath, MtbfReportingRequestDTO req) throws Exception {

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        SimpleDateFormat sdfLong = new SimpleDateFormat("MMMM dd, yyyy hh:mm:ss a");

        Map parameters = new HashMap();
        parameters.put("reportTime", sdfLong.format(new Date()));
        parameters.put("businessUnit", req.getBusinessUnit());
        parameters.put("reportType", req.getReportType());
        parameters.put("dataSource", "partNumber".equals(req.getDataSource()) ? "Part Number" : "Data Segment");
        parameters.put("dateEvaluateFrom", req.getDateEvaluateFrom());
        parameters.put("dateEvaluateTo", req.getDateEvaluateTo());
        byte headerImageByteArray[] = userInfo.getReportHeaderImage();
        if (headerImageByteArray != null) {
            InputStream companyLogoStream = new ByteArrayInputStream(headerImageByteArray);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }

        List<MtbfReportingResultDTO> mtbfReportingList = snEventDAO.getRecordsForMtbfReporting(buList, req);
        JRBeanCollectionDataSource mtbfRecord = new JRBeanCollectionDataSource(mtbfReportingList);

        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, mtbfRecord);
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "MtbfReport.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
}
