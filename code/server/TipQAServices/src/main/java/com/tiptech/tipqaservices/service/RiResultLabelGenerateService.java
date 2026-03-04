// LINT_TAG B8FA45E47B007FF3128AD315E97D27881FC6260475CD224E7219C7EFCFC0E64A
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
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import jakarta.servlet.ServletContext;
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
        ReportResponseDTO response = new ReportResponseDTO();
        GVendor vendor = null;

        if(!StringHelper.isNullorEmpty(request.getSupplier())) {
            vendor = gVendorDAO.getGVendor(request.getSupplier(), userInfo.getBusinessUnit());
        }

        if(!isNull(vendor)) {
            request.setSupplierName(vendor.getVName());
        }
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath;
        compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "riLabelVersion" + request.getRiLabelOption() + File.separator + "riLabelVersion" + request.getRiLabelOption() + ".jasper";
        List<RiResultLabelGenerateRequestDTO> requestDTOList = request.convertToLabelGenerateRequestList();

        if( request.getSerialList() != null && request.getSerialList().size() > 1 && "M".equals(request.getPdfType())){
            List<JasperPrint> jasperList = new ArrayList<>();
            JRFileVirtualizer virtualizer = reportService.createVirtualizer();
            try {
                for(RiResultLabelGenerateRequestDTO requestDTO : requestDTOList){
                    JasperPrint responsePdf = this.fillLabelJasperPrint(compiledReportFilePath, requestDTO, virtualizer);
                    jasperList.add(responsePdf);
                    reportService.exportToPdf(jasperList, response, "RiLabel.pdf");
                }
            } finally {
                virtualizer.cleanup();
            }
        } else {
            List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
            for(RiResultLabelGenerateRequestDTO requestDTO : requestDTOList){
                ReportResponseDTO responsePdf = this.fillLabel(compiledReportFilePath, requestDTO);
                reportToWriteList.add(new ReportRequestToWriteDTO(responsePdf,null));
                response = reportService.generateZipReport(reportToWriteList, "RiLabel", this.userInfo.getBusinessUnit(), false);
            }
        }


        return response;
    }

    public ReportResponseDTO fillLabel(String compiledReportFilePath, RiResultLabelGenerateRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {

        Map parameters = new HashMap();
        parameters.put("reportHeader", "Sample Report");
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            JasperPrint jasperPrint = fillLabelJasperPrint(compiledReportFilePath, request, virtualizer);
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            String reportNameExtension = !StringHelper.isNullorEmpty(request.getSerialNumber()) ? "_" + request.getSerialNumber() : "";
            reportService.exportToPdf(jasperPrint, response, "RiLabel" + reportNameExtension + ".pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
 
    }

    public JasperPrint fillLabelJasperPrint(String compiledReportFilePath, RiResultLabelGenerateRequestDTO request, JRFileVirtualizer virtualizer) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {

        List<RiResultLabelGenerateRequestDTO> test = new ArrayList<>();
        test.add(request);

        JRBeanCollectionDataSource riLabelDataSource = new JRBeanCollectionDataSource(test);

        Map parameters = new HashMap();
        parameters.put("reportHeader", "Sample Report");
        parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
        return JasperFillManager.fillReport(compiledReportFilePath, parameters, riLabelDataSource);

    }

}

