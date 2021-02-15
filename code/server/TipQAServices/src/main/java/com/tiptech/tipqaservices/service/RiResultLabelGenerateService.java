// LINT_TAG EE296165068BF8D44FA9CBEB90362271252D46CBAE1FF1A749E3C5DE72B1D60F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.RiLabelReportDTO;
import com.tiptech.tipqadatamodel.dto.RiResultLabelGenerateRequestDTO;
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

    public ReportResponseDTO generateLabel(RiResultLabelGenerateRequestDTO request) throws Throwable {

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
        compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "riLabelVersion" + request.getRiLabelOption() + File.separator + "riLabelMainVersion" + request.getRiLabelOption() + ".jasper";

        List<RiLabelReportDTO> reportRequest = new ArrayList<>();
        reportRequest.add(new RiLabelReportDTO(request.getRiLabelOption(), request.convertToLabelGenerateRequestList()));

        ReportResponseDTO responsePdf = this.fillLabel(compiledReportFilePath, reportRequest);
        reportToWriteList.add(new ReportRequestToWriteDTO(responsePdf,null));
        response = reportService.generateZipReport(reportToWriteList, "RiLabel", this.userInfo.getBusinessUnit(), false);

        return response;
    }

    public ReportResponseDTO fillLabel(String compiledReportFilePath, List<RiLabelReportDTO> request) throws JRException, IllegalArgumentException {

        JRBeanCollectionDataSource riLabelDataSource = new JRBeanCollectionDataSource(request);

        Map parameters = new HashMap();
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, riLabelDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "RiLabel.pdf");

        return response;
 
    }
    

}

