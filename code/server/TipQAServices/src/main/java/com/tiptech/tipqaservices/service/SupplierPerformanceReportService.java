// LINT_TAG AFFAF6AD68D4266BCE34550ED6C76CD720ACA0F12C379D0AADD1C58778B37CE2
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
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceCaDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceRatingDAO;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.Nonconform;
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
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierPerformanceReportDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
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
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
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
    SupplierPerformanceCaDAO supplierPerformanceCaDAO;

    @Autowired
    NonconformanceRatingDAO nonconformanceRatingDAO;
    
    @Autowired
    SupplierRatingService supplierRatingService;
    
    @Autowired
    UserInfo userInfo;
    
    @Autowired
    MemoService memoService;
    
    @Autowired
    EmailService emailService;
    
    @Autowired
    ReportService reportService;
    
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
        List<Correct> caDetailsData = supplierPerformanceCaDAO.getSupplierCaRecordsForReport(supplierInfo.getSupplier(), supplierInfo.getSiteCode(), businessUnits, bySiteCode, fromDate, toDate);
        JRBeanCollectionDataSource dataSource7 = new JRBeanCollectionDataSource(caDetailsData);
        List<Nonconform> ncDetailsData = nonconformanceRatingDAO.getSupplierNcRecordsForReport(supplierInfo.getSupplier(), supplierInfo.getSiteCode(), businessUnits, bySiteCode, fromDate, toDate, supplierInfo.getSrCategory());
        JRBeanCollectionDataSource dataSource8 = new JRBeanCollectionDataSource(ncDetailsData);

        Map parameters = new HashMap();
        byte dearr[] = reportDto.getCompanyLogo();
        if(dearr != null){
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        parameters.put("companyDetails", reportDto.getCompanyDetails());
        parameters.put("supplierDetails", reportDto.getSupplierDetails());
        parameters.put("attentionTo", reportDto.getAttentionTo());
        parameters.put("subjectLine", reportDto.getSubjectLine());
        parameters.put("salutation", reportDto.getSalutation());
        parameters.put("reportTitle", reportDto.getReportTitle());
        parameters.put("introduction", reportDto.getIntroduction());
        parameters.put("closingComment", reportDto.getClosingComment());
        parameters.put("complimentaryclose", (reportDto.getComplimentaryclose() != null ? reportDto.getComplimentaryclose() : ""));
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
        parameters.put("caDetailsDataSubreport7", dataSource7);
        parameters.put("ncDetailsDataSubreport8", dataSource8);
        parameters.put("showDeliveryDetail", reportDto.getShowDeliveryDetail());
        parameters.put("showCaSummary", reportDto.getShowCaSummary());
        parameters.put("showNcSummary", reportDto.getShowNcSummary());
        try {
            long start = System.currentTimeMillis();
            jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            logger.info("Report filling time : "+ (System.currentTimeMillis() - start));
        } catch (JRException e) {
            e.printStackTrace();
        }
        return jasperPrint;
    }
    
    public BaseDTO prepareLetterToSend(SupplierLetterDistributionRequestDTO request) throws JRException, IOException, Exception{
        ReportResponseDTO reportResponse = getLetterDistribution(request, true); 
        BaseDTO response = new BaseDTO();
        response.setMessage(reportResponse.getMessage());
        response.setMessageType(reportResponse.getMessageType());
        return reportResponse;
    }

    public ReportResponseDTO getLetterDistribution(SupplierLetterDistributionRequestDTO request, boolean doSend) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"supplierPerformance"+File.separator+"compiled" + File.separator + "supplierPerformanceReport.jasper";
        logger.info("Compiled report path: "+compiledReportFilePath);
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        SrVendorLetter SrVendorLetter = supplierCommunicationDAO.getLetterSetup(request.getSetupType(), businessUnitList);        
        String defaultSiteCode = userInfo.getDefaultSiteCode();
        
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
        this.fillUncommonReportProperties(vendorList, reportDtoList);
        Map<String, SupplierPerformanceReportDTO> reportDtoMap = new HashMap<>();
        for(SupplierPerformanceReportDTO reportDto : reportDtoList){
            String key = reportDto.getSupplier() + reportDto.getSiteCode();
            reportDtoMap.put(key, reportDto);
        }
        
        List<JasperPrint> reportList = new ArrayList();
        boolean emailSent = false;
        for(SupplierSearchDTO vendorOrSite : vendorList){
            if(vendorOrSite.isUseForPrinting() && !(bySiteCode && defaultSiteCode.equals(vendorOrSite.getSiteCode()))){
                SupplierPerformanceReportDTO reportDto = reportDtoMap.get(vendorOrSite.getSupplier()+vendorOrSite.getSiteCode());
                JasperPrint jasperPrint = this.fillJasperReport(compiledReportFilePath, request, vendorOrSite, reportDto, startYear , startMonth, endYear, endMonth, bySiteCode, businessUnitList);
                if(jasperPrint != null){
                    reportList.add(jasperPrint);
                }
                //Email report to vendorOrSite.destinationEmail
                if(doSend && jasperPrint != null){
                    reportService.exportToPdf(jasperPrint, response, vendorOrSite.getSupplier() + " Supplier Performance Report.pdf");
                    String messageText = "Attached is your monthly supplier performance report.";
                    String siteCode = bySiteCode? vendorOrSite.getSiteCode() : null;
                    emailSent |= emailService.writeEmailRecord(null, vendorOrSite.getSupplier(), "S", "SR", messageText,
                            vendorOrSite.getSupplier(), "", request.getBusinessUnit(), "", 0, 0,
                            false, siteCode, vendorOrSite.getDestinationEmail() ,true,
                            response.getAttachment(), response.getFilename(), "", true);
                }
            }
        }
        if(!emailSent && doSend && !reportList.isEmpty()) {
            response.setMessage("NO_EMAIL_ADDRESS_PRESENT");
        }

        if(reportList.isEmpty()){
            logger.info("Can not find any supplier based on your inputs.");
            response.setMessage("SUPPLIER_NOT_FOUND_TO_SEND_REPORT");
            JasperPrint jasperPrint = this.fillJasperReport(compiledReportFilePath, request, new SupplierSearchDTO(),
                    new SupplierPerformanceReportDTO(), startYear , startMonth, endYear, endMonth, bySiteCode, businessUnitList);
            reportList.add(jasperPrint);
        }
            if(!doSend){
                //Download
                reportService.exportToPdf(reportList, response, "Supplier Performance Report.pdf");
            }
        return response;
    }
    
    public List<SupplierRatingDTO> getLetterDistributionData(SupplierLetterDistributionRequestDTO request, SupplierSearchDTO supplierInfo, int startYear, int startMonth, int endYear, int endMonth, boolean bySiteCode){

        RatingFilterDTO filterDto = this.createFilterDTO(request);
        List<SupplierRating> blendRateList = supplierPerformanceBlendDAO.getSupplierRatesForBlendRating(
            EnumTypes.SUPPLIER_PERFORMANCE_BY_CALC_TYPE.SUPPLIER, 
            request.getBusinessUnit(), 
            supplierInfo.getSupplier(), 
            supplierInfo.getSiteCode(),
            startYear, 
            startMonth + 1, //Query doesn't return result if startMonth = rating month, so add 1.
            endYear, 
            endMonth, 
            null, //part number not needed  
            null, //commodity not needed
            bySiteCode,
            filterDto);
        List<SupplierRatingDTO> ratingList = new ArrayList<>();
        for(SupplierRating rating : blendRateList){
            if(request.isIncludeMonth() || (!StringHelper.isNullorEmpty(rating.getRiActivity()) && !EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE.equals(rating.getRiActivity()))){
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
        String companyDetails = "";
        if (reportSetup.getAddressMtsn() != null) {
            companyDetails = memoService.getMemoText(new MemoRequestDTO("SR", "A", reportSetup.getAddressMtsn()), businessUnit).getText();
            companyDetails = StringHelper.filterMemoTextForPdf(companyDetails);
        }
        String introduction = "";
        if (reportSetup.getIntroMtsn() != null) {
            introduction = memoService.getMemoText(new MemoRequestDTO("SR", "A", reportSetup.getIntroMtsn()), businessUnit).getText();
            introduction = StringHelper.filterMemoTextForPdf(introduction);
        }
        String closingComment = "";
        if (reportSetup.getCloseMtsn() != null) {
            closingComment = memoService.getMemoText(new MemoRequestDTO("SR", "A", reportSetup.getCloseMtsn()), businessUnit).getText();
            closingComment = StringHelper.filterMemoTextForPdf(closingComment);
        }
        String trendsText = "";
        if (reportSetup.getTrendsMtsn() != null) {
            trendsText = memoService.getMemoText(new MemoRequestDTO("SR", "A", reportSetup.getTrendsMtsn()), businessUnit).getText();
            trendsText = StringHelper.filterMemoTextForPdf(trendsText);
        }
        
//        for(SupplierSearchDTO vendor : vendorList) {
        for (int i = 0; i < vendorList.size(); i++) {
            SupplierPerformanceReportDTO reportDto = new SupplierPerformanceReportDTO();
            reportDto.setCompanyLogo(companyLogo);
            reportDto.setCompanyDetails(companyDetails != null ? companyDetails : "");
            reportDto.setIntroduction(introduction != null ? introduction : "");
            reportDto.setAttentionTo(reportSetup.getAttention());
            reportDto.setSubjectLine(reportSetup.getSubjectLine());
            reportDto.setSalutation(reportSetup.getSalutation());
            reportDto.setReportTitle(reportSetup.getReportTitle());
            reportDto.setClosingComment(closingComment != null ? closingComment : "");
            reportDto.setComplimentaryclose(reportSetup.getCompClose() != null ? reportSetup.getCompClose() : "");
            reportDto.setAuthor(reportSetup.getAuthor());
            reportDto.setAuthorTitle(reportSetup.getAuthTitle());
            reportDto.setQualityPerformanceChartlabel(reportSetup.getPrfmChartAvgLbl());
            reportDto.setTrendsText(trendsText != null ? trendsText : "");
            reportDto.setShowCaSummary(reportSetup.getShowCaSummary());
            reportDto.setShowNcSummary(reportSetup.getShowNcSummary());
            reportDto.setShowDeliveryDetail(reportSetup.getShowDeliveryDtl());
            reportDtoList.add(reportDto);
        }
    }
    
    private void fillUncommonReportProperties(List<SupplierSearchDTO> vendorList, List<SupplierPerformanceReportDTO> reportDtoList){
        //set Supplier, sitecode and Address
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
