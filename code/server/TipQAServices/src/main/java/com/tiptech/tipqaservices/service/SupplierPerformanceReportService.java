/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SupplierCommunicationDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceBlendDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformancePoDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceReportDAO;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.PoDetailsDTO;
import com.tiptech.tipqadatamodel.dto.RatingFilterDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAddressDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSearchDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierPerformanceReportDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JRExporterParameter;
import net.sf.jasperreports.engine.JasperExportManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.export.JRPdfExporter;
import net.sf.jasperreports.export.OutputStreamExporterOutput;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.export.SimplePdfExporterConfiguration;
import org.apache.commons.codec.binary.Base64;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "SupplierPerformanceReportService")
@Scope("singleton")
public class SupplierPerformanceReportService {
    
    @Autowired
    private ServletContext context;
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceReportService.class);
    
    @Autowired
    SupplierPerformanceReportDAO supplierPerformanceReportDAO;
    
    @Autowired
    SupplierCommunicationDAO supplierCommunicationDAO;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    SupplierPerformanceBlendDAO supplierPerformanceBlendDAO;
    
    @Autowired
    SupplierPerformancePoDAO supplierPerformancePoDAO;
    
    @Autowired
    SupplierRatingService supplierRatingService;
    
    @Autowired
    UserInfo userInfo;
    
    @Autowired
    MemoService memoService;
    
    @Autowired
    EmailService emailService;
    
    public JasperPrint fillJasperReport(String compiledReportFilePath, SupplierLetterDistributionRequestDTO req, SupplierSearchDTO supplierInfo,SupplierPerformanceReportDTO reportDto ,int startYear, int startMonth, int endYear, int endMonth, boolean bySiteCode, List<String> businessUnits) throws IOException{
        JasperPrint jasperPrint = null;
        List<SupplierRatingDTO> subReport1Data =  getLetterDistributionData(req, supplierInfo, startYear, startMonth, endYear, endMonth, bySiteCode);   
        JRBeanCollectionDataSource dataSource1 = new JRBeanCollectionDataSource(subReport1Data);
        JRBeanCollectionDataSource dataSource2 = new JRBeanCollectionDataSource(subReport1Data);
        JRBeanCollectionDataSource dataSource3 = new JRBeanCollectionDataSource(subReport1Data);
        JRBeanCollectionDataSource dataSource4 = new JRBeanCollectionDataSource(subReport1Data);
        JRBeanCollectionDataSource dataSource5 = new JRBeanCollectionDataSource(subReport1Data);
        
        Calendar cal = Calendar.getInstance();
        cal.clear();
        cal.set(startYear, startMonth-1, 1); //Year, month and day of month
        Date toDate = cal.getTime();
        //endYear is in past
        cal.clear();
        cal.set(endYear, endMonth-1, 1); //Year, month and day of month
        Date fromDate = cal.getTime();
        List<PoDetailsDTO> poDetailsData =  supplierPerformancePoDAO.getPoDetailsForReport(supplierInfo.getSupplier(), supplierInfo.getSiteCode(), businessUnits, bySiteCode, fromDate, toDate);
        JRBeanCollectionDataSource dataSource6 = new JRBeanCollectionDataSource(poDetailsData);
        
        Map parameters = new HashMap();
        byte dearr[] = reportDto.getCompanyLogo();
        InputStream companyLogoStream = new ByteArrayInputStream(dearr);
        BufferedImage image = ImageIO.read(companyLogoStream);
        parameters.put("companyLogo", image);
        parameters.put("companyDetails", reportDto.getCompanyDetails());
        parameters.put("supplierDetails", reportDto.getSupplierDetails());
        parameters.put("attentionTo", reportDto.getAttentionTo());
        parameters.put("subjectLine", reportDto.getSubjectLine());
        parameters.put("salutation", reportDto.getSalutation());
        parameters.put("reportTitle", reportDto.getReportTitle());
        parameters.put("introduction", reportDto.getIntroduction());
        parameters.put("closingComment", reportDto.getClosingComment());
        parameters.put("complimentaryclose", reportDto.getComplimentaryclose());
        parameters.put("author", reportDto.getAuthor());
        parameters.put("authorTitle", reportDto.getAuthorTitle());
        parameters.put("trendsText", reportDto.getTrendsText());
        parameters.put("qualityPerformaceChartLabel", reportDto.getQualityPerformanceChartlabel());
        parameters.put("blendedRatingDataSubreport1", dataSource1);
        parameters.put("monthlyRatingHistoryDataSubreport4", dataSource4);
        parameters.put("yearMonthRangeDataSubreport5", dataSource5);
        parameters.put("deliveryPerformanceDataSubreport2", dataSource2);
        parameters.put("qualityPerformanceDataSubreport3", dataSource3);
        parameters.put("poDetailsDataSubreport6", dataSource6);
        try {
            long start = System.currentTimeMillis();
            jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            logger.info("Report filling time : "+ (System.currentTimeMillis() - start));
        } catch (JRException e) {
            e.printStackTrace();
        }
        return jasperPrint;
    }
    
    /**
     * Convert only one report to pdf stream
     */
    public boolean exportToPdf(JasperPrint jasperPrint, ReportResponseDTO response, String outPutFileName) throws JRException{
        boolean success = false;
        long start = System.currentTimeMillis();
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        JasperExportManager.exportReportToPdfStream(jasperPrint, outputStream);         
        System.err.println("PDF creation time : " + (System.currentTimeMillis() - start));
        byte[] report = outputStream.toByteArray();
        response.setAttachment(report);
        response.setFilename(outPutFileName);
        logger.info("PDF creation time : "+ (System.currentTimeMillis() - start));
        return success;
    }
    
    /**
     * Convert multiple report to pdf stream
     */
    public boolean exportToPdf(List<JasperPrint> jasperPrintList, ReportResponseDTO response, String outPutFileName) throws JRException{
        boolean success = false;
        long start = System.currentTimeMillis();
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        JRPdfExporter exporter = new JRPdfExporter();	
        exporter.setExporterInput(SimpleExporterInput.getInstance(jasperPrintList));
        exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(outputStream));
        SimplePdfExporterConfiguration configuration = new SimplePdfExporterConfiguration();
        configuration.setCreatingBatchModeBookmarks(true);
        exporter.setConfiguration(configuration);
        exporter.exportReport();
        System.err.println("PDF creation time : " + (System.currentTimeMillis() - start));
        byte[] report = outputStream.toByteArray();
        response.setAttachment(report);
        response.setFilename(outPutFileName);
        logger.info("PDF creation time : "+ (System.currentTimeMillis() - start));
        return success;
    }
    
    public BaseDTO prepareLetterToSend(SupplierLetterDistributionRequestDTO request) throws JRException, IOException, Exception{
        ReportResponseDTO reportResponse = getLetterDistribution(request, true);
        
        BaseDTO response = new BaseDTO();
        response.setMessage(reportResponse.getMessage());
        response.setMessageType(reportResponse.getMessageType());
        return null;
    }

    public ReportResponseDTO getLetterDistribution(SupplierLetterDistributionRequestDTO request, boolean doSend) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"supplierPerformance"+File.separator+"compiled" + File.separator + "supplierPerformanceReport.jasper";
        logger.info("Compiled report path: "+compiledReportFilePath);
        
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        SrVendorLetter SrVendorLetter = supplierCommunicationDAO.getLetterSetup(request.getSetupType(), businessUnitList);
        
        //Todo: get ACTIVATE_SUPPLIER_BY_SITE_CODE and DEFAULT_SITE_CODE from G_BUSINESS_UNIT and pass into getLetterDistributionData
        String defaultSiteCode = userInfo.getDefaultSiteCode();
        //Todo: get a list of sr-categories
        
        //Prepare data for getting rating data from db
        int startYear = Integer.parseInt(request.getYear());
        int startMonth = Integer.parseInt(request.getMonth());
        long targetMonths = 24; // Todo: value come from report setup parameter "Period to show"
        if(request.isLimitRating()){
            targetMonths = 12;
        }
        Date activityDateLimit = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonths));
        //endYear and endMonth are in the past
        int endYear = DateUtils.getYearFromDate(activityDateLimit);
        int endMonth = DateUtils.getMonthFromDate(activityDateLimit);
        boolean bySiteCode = "supplier".equals(request.getReportOption())? false : true;
        
        //Build list of vendor and sites from query data.
        List<SupplierSearchDTO> vendorList = supplierPerformanceReportDAO.getSupplierSiteList(request);
        List<SupplierPerformanceReportDTO> reportDtoList = new ArrayList<>();
        this.fillCommonReportProperties(vendorList, reportDtoList, SrVendorLetter, request.getBusinessUnit());
        this.fillUncommonReportProperties(vendorList, reportDtoList, SrVendorLetter, request.getBusinessUnit());
        Map<String, SupplierPerformanceReportDTO> reportDtoMap = new HashMap<>();
        for(SupplierPerformanceReportDTO reportDto : reportDtoList){
            String key = reportDto.getSupplier() + reportDto.getSiteCode();
            reportDtoMap.put(key, reportDto);
        }
        
        List<JasperPrint> reportList = new ArrayList();
        for(SupplierSearchDTO vendorOrSite : vendorList){
            if(vendorOrSite.isUseForPrinting()){
                if(!(bySiteCode && defaultSiteCode.equals(vendorOrSite.getSiteCode()))){
                    SupplierPerformanceReportDTO reportDto = reportDtoMap.get(vendorOrSite.getSupplier()+vendorOrSite.getSiteCode());
                    JasperPrint jasperPrint = this.fillJasperReport(compiledReportFilePath, request, vendorOrSite, reportDto, startYear , startMonth, endYear, endMonth, bySiteCode, businessUnitList);
                    if(jasperPrint != null){
                        reportList.add(jasperPrint);
                    }
                    //Email report to SupplierAddressDTO.destinationEmail
                    if(doSend && jasperPrint != null){
                        exportToPdf(jasperPrint, response, vendorOrSite.getSupplier() + " Supplier Performance Report.pdf");
                        String messageText = "Attached is your monthly supplier performance report.";
                        String siteCode = bySiteCode? vendorOrSite.getSiteCode() : null;
                        emailService.writeEmailRecord(vendorOrSite.getSupplier(), "S", "SR", messageText, vendorOrSite.getSupplier(), "", request.getBusinessUnit(), "", 0, 0, false, siteCode,vendorOrSite.getDestinationEmail() ,true, response.getAttachment(), response.getFilename());
                    }
                }
            }
        }
        if(reportList.isEmpty()){
            logger.info("Can not find any supplier based on your inputs.");
        }else{
            if(!doSend){
                //Download
                exportToPdf(reportList, response, "Supplier Performance Report.pdf");
            }
        } 
        return response;
    }
    
    public List<SupplierRatingDTO> getLetterDistributionData(SupplierLetterDistributionRequestDTO request, SupplierSearchDTO supplierInfo, int startYear, int startMonth, int endYear, int endMonth, boolean bySiteCode){

        //Todo: create a domain object VendorData and return the List<VendorData> from supplierPerformanceReportDAO        
        RatingFilterDTO filterDto = this.createFilterDTO(request);
        List<SupplierRating> blendRateList = supplierPerformanceBlendDAO.getSupplierRatesForBlendRating(
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, 
            request.getBusinessUnit(), 
            supplierInfo.getSupplier(), //Todo 
            supplierInfo.getSiteCode(), //sitecode
            startYear, 
            startMonth,
            endYear, 
            endMonth, 
            null, //part number not needed  
            null, //commodity not needed
            bySiteCode,
            filterDto);
        List<SupplierRatingDTO> ratingList = new ArrayList<>();
        for(SupplierRating rating : blendRateList){
            if(request.isIncludeMonth() || (!request.isIncludeMonth() && StringHelper.isNullorEmpty(rating.getRiActivity()) && !EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE.equals(rating.getRiActivity()))){
                SupplierRatingDTO ratingDTO = new SupplierRatingDTO();
                PropertyHelper.copyProperties(rating, ratingDTO);
                supplierRatingService.updateRiPercentages(ratingDTO);
                ratingList.add(ratingDTO);
            }
        }
        
        return ratingList;
    }
    
    private void fillCommonReportProperties(List<SupplierSearchDTO> vendorList, List<SupplierPerformanceReportDTO> reportDtoList, SrVendorLetter reportSetup, String businessUnit){
        byte[] companyLogo = userInfo.getReportHeaderImage();
        String companyDetails = memoService.getMemoText(new MemoRequestDTO("SR", "A", reportSetup.getAddressMtsn()), businessUnit).getText();
        String introduction = memoService.getMemoText(new MemoRequestDTO("SR", "A", reportSetup.getIntroMtsn()), businessUnit).getText();
        String closingComment = memoService.getMemoText(new MemoRequestDTO("SR", "A", reportSetup.getCloseMtsn()), businessUnit).getText();
        String trendsText = memoService.getMemoText(new MemoRequestDTO("SR", "A", reportSetup.getTrendsMtsn()), businessUnit).getText();
        for(SupplierSearchDTO vendor : vendorList) {
            SupplierPerformanceReportDTO reportDto = new SupplierPerformanceReportDTO();
            reportDto.setCompanyLogo(companyLogo);
            reportDto.setCompanyDetails(companyDetails);
            reportDto.setIntroduction(introduction);
            reportDto.setAttentionTo(reportSetup.getAttention());
            reportDto.setSubjectLine(reportSetup.getSubjectLine());
            reportDto.setSalutation(reportSetup.getSalutation());
            reportDto.setReportTitle(reportSetup.getReportTitle());
            reportDto.setClosingComment(closingComment);
            reportDto.setComplimentaryclose(reportSetup.getCompClose());
            reportDto.setAuthor(reportSetup.getAuthor());
            reportDto.setAuthorTitle(reportSetup.getAuthTitle());
            reportDto.setQualityPerformanceChartlabel(reportSetup.getPrfmChartAvgLbl());
            reportDto.setTrendsText(trendsText);
            reportDtoList.add(reportDto);
        }
    }
    
    private void fillUncommonReportProperties(List<SupplierSearchDTO> vendorList, List<SupplierPerformanceReportDTO> reportDtoList, SrVendorLetter reportSetup, String businessUnit){
        //Todo set Supplier, sitecode and Address
        for(int i=0; i<vendorList.size(); i++){
            SupplierAddressDTO supplierAddress = supplierPerformanceReportDAO.getSupplierAddressForReport(vendorList.get(i));
            if(supplierAddress == null){
                vendorList.get(i).setUseForPrinting(false);
            }else{
                vendorList.get(i).setUseForPrinting(true);
                vendorList.get(i).setDestinationEmail(supplierAddress.getDestinationEmail());
                supplierAddress.setSiteCode(vendorList.get(i).getSiteCode());
                reportDtoList.get(i).setSupplierDetails(supplierAddress.toString());
            }
            reportDtoList.get(i).setSupplier(vendorList.get(i).getSupplier());
            reportDtoList.get(i).setSiteCode(vendorList.get(i).getSiteCode());
        }
    }
    
    private RatingFilterDTO createFilterDTO(SupplierLetterDistributionRequestDTO request){
        RatingFilterDTO filterDto = new RatingFilterDTO();
        if(validateRatingFilter(request.getQualOneMonth())){
            filterDto.setQualOneMonth(request.getQualOneMonth());
        }
        if(validateRatingFilter(request.getDelOneMonth())){
            filterDto.setDelOneMonth(request.getDelOneMonth());
        }
        if(validateRatingFilter(request.getOverallOneMonth())){
            filterDto.setOverallOneMonth(request.getOverallOneMonth());
        }
        if(validateRatingFilter(request.getQualThreeMonth())){
            filterDto.setQualThreeMonth(request.getQualThreeMonth());
        }
        if(validateRatingFilter(request.getDelThreeMonth())){
            filterDto.setDelThreeMonth(request.getDelThreeMonth());
        }
        if(validateRatingFilter(request.getOverallThreeMonth())){
            filterDto.setOverallThreeMonth(request.getOverallThreeMonth());
        }
        if(validateRatingFilter(request.getQualSixMonth())){
            filterDto.setQualSixMonth(request.getQualSixMonth());
        }
        if(validateRatingFilter(request.getDelSixMonth())){
            filterDto.setDelSixMonth(request.getDelSixMonth());
        }
        if(validateRatingFilter(request.getOverallSixMonth())){
            filterDto.setOverallSixMonth(request.getOverallSixMonth());
        }
        if(validateRatingFilter(request.getQualTwelveMonth())){
            filterDto.setQualTwelveMonth(request.getQualTwelveMonth());
        }
        if(validateRatingFilter(request.getDelTwelveMonth())){
            filterDto.setDelTwelveMonth(request.getDelTwelveMonth());
        }
        if(validateRatingFilter(request.getOverallTwelveMonth())){
            filterDto.setOverallTwelveMonth(request.getOverallTwelveMonth());
        }        
        return filterDto;
    }
    
    private boolean validateRatingFilter(String filterCriteria){
        boolean isValid = false;
        if(StringHelper.isNullorEmpty(filterCriteria)){
            return false;
        }
        Character c = filterCriteria.charAt(0);
        if(c == '>' || c == '<' || c == '='){
            isValid = true;
        }
        return isValid;
    }
    
}
