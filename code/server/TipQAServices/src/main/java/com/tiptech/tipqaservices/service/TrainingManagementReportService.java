// LINT_TAG 2514A51A62185D15B59D7C4FD9C9B3AAC853C02F9984BA2C3D16D339B14A53E8
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TrainingManagementDAO;
import com.tiptech.tipqadatamodel.dto.TmSkillLevelByPersonnelReportDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsExoirationReportDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsExpirationReportSubGroupDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsReportRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.servlet.ServletContext;
import java.io.File;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Service(value = "TrainingManagementReportService")
@Scope("singleton")
public class TrainingManagementReportService {
    final static Logger logger = LogManager.getLogger(NonconformanceReportService.class);

    @Autowired
    private ServletContext context;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ReportService reportService;

    @Autowired
    TrainingManagementDAO trainingManagementDAO;

    public ReportResponseDTO generateSkillsExpirationReport(TmSkillsReportRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"tmSkillsExpirationReport" + File.separator + "tmSkillsExpirationReport.jasper";
        response = this.fillJasperReportForSkillsExpiration(compiledReportFilePath, request);
        return response;
    }

    private ReportResponseDTO fillJasperReportForSkillsExpiration(String compiledReportFilePath, TmSkillsReportRequestDTO request) throws Exception {
        List<TmSkillsExpirationReportSubGroupDTO> skillsExpirationRecords = trainingManagementDAO.getSkillsExpirationRecords(request);
        List<TmSkillsExoirationReportDTO> skillsExpirationReportData = this.prepareSkillExpirationDataForJasperReport(skillsExpirationRecords);
        JRBeanCollectionDataSource skillExpirationDataSource = new JRBeanCollectionDataSource(skillsExpirationReportData);
        Map parameters = new HashMap();

        parameters.put("reportHeader", "Skill Expiration Report");
        parameters.put("dateExpiresRange", formatDateforReport(request.getDateSkillExpiresFrom(), request.getDateSkillExpiresTo()));
        parameters.put("dateExtendedRange", formatDateforReport(request.getDateExtendedFrom(), request.getDateExtendedTo()));
        parameters.put("groupByName", trainingManagementDAO.getGroupByMapForSkillExpirationReport(request.getGroupBy()).get("header"));
        parameters.put("skillExpirationDataSource", skillExpirationDataSource);
        parameters.put("sqlString", "");
        parameters.put("hasSqlString", false);

        long start = System.currentTimeMillis();
        ReportResponseDTO response = new ReportResponseDTO();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        reportService.exportToPdf(jasperPrint, response, "Skills Expiration.pdf");
        return response;
    }

    private List<TmSkillsExoirationReportDTO> prepareSkillExpirationDataForJasperReport(List<TmSkillsExpirationReportSubGroupDTO> skillsExpirationReportData) {
        Map<String, List<TmSkillsExpirationReportSubGroupDTO> > groupByMap = new HashMap<>();
        for(TmSkillsExpirationReportSubGroupDTO reportData : skillsExpirationReportData) {
            groupByMap.computeIfAbsent(reportData.getGroupByValue(), k-> new ArrayList<>()).add(reportData);
        }
        List<TmSkillsExoirationReportDTO> reportDataReponse = new ArrayList<>();
        for(String groupByValues : groupByMap.keySet()) {
            TmSkillsExoirationReportDTO dto = new TmSkillsExoirationReportDTO();
            dto.setGroupBy(groupByValues);
            dto.setSkillsExpirationGroup(groupByMap.get(groupByValues));
            reportDataReponse.add(dto);
        }
        return reportDataReponse;
    }

    public ReportResponseDTO generateSkillLevelByPersonnelReport(TmSkillsReportRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        if(isNullorEmpty(request.getLoginId())) {
            request.setLoginId(userInfo.getLoginId());
        }
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"tmSkillLevelByPersonnelReport" + File.separator + "tmSkillLevelByPersonnelReport.jasper";
        response = this.fillJasperReportForSkillLevelByPersonnel(compiledReportFilePath, request);
        return response;
    }

    private ReportResponseDTO fillJasperReportForSkillLevelByPersonnel(String compiledReportFilePath, TmSkillsReportRequestDTO request) throws Exception {
        List<TmSkillLevelByPersonnelReportDTO> skillLevelByPersonnelReportData = trainingManagementDAO.getSkillLevelByPersonnelReportData(request);
        JRBeanCollectionDataSource skillLevelByPersonnelDataSource = new JRBeanCollectionDataSource(skillLevelByPersonnelReportData);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "Skill Level by Personnel");
        parameters.put("loginId", userInfo.getLoginId() + "\t" + userInfo.getFirstName() + "\t "+ userInfo.getLastName());
        parameters.put("skillLevelByPersonnelDataSource", skillLevelByPersonnelDataSource);

        long start = System.currentTimeMillis();
        ReportResponseDTO response = new ReportResponseDTO();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        reportService.exportToPdf(jasperPrint, response, "Skill Level by Personnel.pdf");
        return response;
    }


    private String formatDateforReport(Date fromDate, Date toDate) {
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("MM/dd/yyyy");
        if(fromDate == null && toDate == null) {
            return "\tTo\t";
        }
        return  simpleDateFormat.format(fromDate) + " TO " + simpleDateFormat.format(toDate);
    }

}
