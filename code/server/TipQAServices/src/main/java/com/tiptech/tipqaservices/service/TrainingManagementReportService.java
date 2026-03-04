// LINT_TAG AC566C5BDD175795D35392AE8056A4CB6C870B8CB01D42C8E7ECB1924AE9E078
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TrainingManagementDAO;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillLevelByPersonnelReportDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsExoirationReportDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsExpirationReportSubGroupDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsReportRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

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
    private TrainingManagementDAO trainingManagementDAO;

    @Autowired
    private TrainingManagementService trainingManagementService;

    public ReportResponseDTO generateSkillsExpirationReport(TmSkillsReportRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        Long personnelAccessType = getTmPersonnelAccessType(request);
        if(personnelAccessType == 0) {
            request.setLoginId(userInfo.getLoginId());
        }
        if(personnelAccessType ==  1) {
            request.setDepartmentNumber(userInfo.getDeptResp());
        }
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"tmSkillsExpirationReport" + File.separator + "tmSkillsExpirationReport.jasper";
        response = this.fillJasperReportForSkillsExpiration(compiledReportFilePath, request);
        return response;
    }

    private ReportResponseDTO fillJasperReportForSkillsExpiration(String compiledReportFilePath, TmSkillsReportRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        List<TmSkillsExpirationReportSubGroupDTO> skillsExpirationRecords = trainingManagementDAO.getSkillsExpirationRecords(request);
        if(skillsExpirationRecords.isEmpty()) {
            response.setMessage("NOT_RESULT_EXIST_FOR_VALUE_SPECIFIED");
            return response;
        }

        List<TmSkillsExoirationReportDTO> skillsExpirationReportData = this.prepareSkillExpirationDataForJasperReport(skillsExpirationRecords);
        JRBeanCollectionDataSource skillExpirationDataSource = new JRBeanCollectionDataSource(skillsExpirationReportData);
        Map parameters = new HashMap();

        parameters.put("reportHeader", "Skill Expiration Report");
        parameters.put("dateExpiresRange", formatDateRangeForReport(request.getDateSkillExpiresFrom(), request.getDateSkillExpiresTo()));
        parameters.put("dateExtendedRange", formatDateRangeForReport(request.getDateExtendedFrom(), request.getDateExtendedTo()));
        parameters.put("groupByName", trainingManagementDAO.getGroupByMapForSkillExpirationReport(request.getGroupBy()).get("header"));
        parameters.put("skillExpirationDataSource", skillExpirationDataSource);

        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            reportService.exportToPdf(jasperPrint, response, "Skills Expiration.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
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
        Long personnelAccessType = getTmPersonnelAccessType(request);
        if(personnelAccessType == 0) {
            request.setLoginId(userInfo.getLoginId());
        }
        if(personnelAccessType ==  1) {
            request.setDepartmentNumber(userInfo.getDeptResp());
        }
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"tmSkillLevelByPersonnelReport" + File.separator + "tmSkillLevelByPersonnelReport.jasper";
        response = this.fillJasperReportForSkillLevelByPersonnel(compiledReportFilePath, request);
        return response;
    }

    private ReportResponseDTO fillJasperReportForSkillLevelByPersonnel(String compiledReportFilePath, TmSkillsReportRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        List<TmSkillLevelByPersonnelReportDTO> skillLevelByPersonnelReportData = trainingManagementDAO.getSkillLevelByPersonnelReportData(request);
        if(skillLevelByPersonnelReportData.isEmpty()) {
            response.setMessage("NOT_RESULT_EXIST_FOR_VALUE_SPECIFIED");
            return response;
        }
        JRBeanCollectionDataSource skillLevelByPersonnelDataSource = new JRBeanCollectionDataSource(skillLevelByPersonnelReportData);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "Skill Level by Personnel");

        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, skillLevelByPersonnelDataSource);
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            reportService.exportToPdf(jasperPrint, response, "Skill Level by Personnel.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }


    private String formatDateRangeForReport(Date fromDate, Date toDate) {
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("MM/dd/yyyy");
        if(fromDate == null && toDate == null) {
            return "\tTO\t";
        }
        return  simpleDateFormat.format(fromDate) + " TO " + simpleDateFormat.format(toDate);
    }

    private Long getTmPersonnelAccessType(BaseRequestDTO request) throws Exception {
        TmPwadmin tmPwadmin = trainingManagementService.getTmPwadmin(request).getTmPwadmin();
        return isNull(tmPwadmin) ? 2L : tmPwadmin.getPersonnelAccess();
    }

}
