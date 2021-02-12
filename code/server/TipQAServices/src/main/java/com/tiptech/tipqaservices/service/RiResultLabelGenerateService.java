// LINT_TAG CF352CF20A8ABFA4C1283804A2678A598E3B983F7B49839A304FD55A6FFAABF1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.RiResultLabelGenerateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiResultSerialLabelGenerateRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.servlet.ServletContext;
import java.io.File;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

/**
 *
 * @author CSD5595
 */
@Service(value = "RiResultLabelGenerateService")
@Scope("singleton")
public class RiResultLabelGenerateService {

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private UserInfo userInfo;

    public ReportResponseDTO generateLabel(RiResultSerialLabelGenerateRequestDTO request) throws Throwable {

        GVendor vendor = null;

        if(!StringHelper.isNullorEmpty(request.getSupplier())) {
            vendor = gVendorDAO.getGVendor(request.getSupplier(), userInfo.getBusinessUnit());
        }

        if(!isNull(vendor)) {
            request.setSupplierName(vendor.getVName());
        }

        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
        ReportResponseDTO response;
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath;
        compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "riLabelVersion" + request.getRiLabelOption() + File.separator + "riLabelVersion" + request.getRiLabelOption() + ".jasper";

        List<RiResultLabelGenerateRequestDTO> requestDTOList = request.convertToLabelGenerateRequestList();

        for(RiResultLabelGenerateRequestDTO requestDTO : requestDTOList){
            ReportResponseDTO responsePdf = this.fillLabel(compiledReportFilePath, requestDTO);
            reportToWriteList.add(new ReportRequestToWriteDTO(responsePdf,null));
        }
        response = reportService.generateZipReport(reportToWriteList, "RiLabel", this.userInfo.getBusinessUnit(), false);

        return response;
    }

    public ReportResponseDTO fillLabel(String compiledReportFilePath, RiResultLabelGenerateRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {

        List<RiResultLabelGenerateRequestDTO> test = new ArrayList<>();
        test.add(request);

        JRBeanCollectionDataSource riLabelDataSource = new JRBeanCollectionDataSource(test);

        Map parameters = new HashMap();
        parameters.put("reportHeader", "Sample Report");
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, riLabelDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        String reportNameExtension = !StringHelper.isNullorEmpty(request.getSerialNumber()) ? "_" + request.getSerialNumber() : "";
        reportService.exportToPdf(jasperPrint, response, "RiLabel" + reportNameExtension + ".pdf");

        return response;
 
    }
    

}

