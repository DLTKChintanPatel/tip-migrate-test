/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.NCLabel;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.NcBaseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.io.File;
import java.io.IOException;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "NonconformanceReportService")
@Scope("singleton")
public class NonconformanceReportService {
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    MemoService memoService;

    public ReportResponseDTO generateNcLabel(NcBaseDTO request) throws Exception {
        
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "ncLabelReport" + File.separator + "NCLabelReport.jasper";
        response = this.fillNcLabel(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillNcLabel(String compiledReportFilePath, NcBaseDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcsn(), request.getBusinessUnit());
        List<Ncline> ncLines = nonconformanceDAO.getNclines(request.getNcsn(), request.getBusinessUnit());
        AcIds acIds = businessUnitDAO.getAcIds(ncRecord.getNcInspector());
        
        List<NCLabel> labelContents = new ArrayList<>();
        NCLabel ncLabel = new NCLabel();
        ncLabel.setNcNumber(ncRecord.getNcnumber());
        
        String author = (!Objects.isNull(acIds) ? acIds.getFirstname()+ ' ' + acIds.getLastname() : "");
        ncLabel.setAuthor(author);

        DateFormat df = new SimpleDateFormat("dd-MMM-yyyy");
        String dateCreate = df.format(ncRecord.getNcDateCreat());
        ncLabel.setDate(dateCreate);

        ncLabel.setNcQty(ncRecord.getNcQtyNc().toString());
        ncLabel.setWoNumber(ncRecord.getWorkOrder());
        ncLabel.setPartNumber(ncRecord.getNcPn());
        ncLabel.setRevision(ncRecord.getNcPnRev());

        List<JasperPrint> reportList = new ArrayList();
        long start = System.currentTimeMillis();
        
        //Defect Location and NC Description are fetched from NCLINE
        for (Ncline ncLine : ncLines) {
            String defectLocation = ncLine.getDefectLocation();
            if (defectLocation == null) {
                defectLocation = "";
            }
            ncLabel.setDefectLocation(defectLocation);

            //NC Description memo text
            MemoRequestDTO memoReq = new MemoRequestDTO();
            memoReq.setModuleType("NC");
            memoReq.setMtsn(ncLine.getNclineMtsn());
            memoReq.setrStatus("A");
            memoReq.setBusinessUnit(request.getBusinessUnit());
            MemoResponseDTO memo = memoService.getMemoTextAuditData(memoReq, request.getBusinessUnit());
            ncLabel.setDescription(memo.getText());
            
            labelContents.add(ncLabel);
            JRBeanCollectionDataSource ncLabelDataSource = new JRBeanCollectionDataSource(labelContents);

            Map parameters = new HashMap();
            parameters.put("labelData", ncLabelDataSource);

            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, ncLabelDataSource);
            if (!Objects.isNull(jasperPrint)) {
                reportList.add(jasperPrint);
            }
        }

        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(reportList, response, ncRecord.getNcnumber() + "_" + "NC Label.pdf");

        return response;
    }
    
}
