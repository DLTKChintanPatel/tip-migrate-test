// LINT_TAG E7BB9C83B0FB5CE1E428848E1E5725A64DA1D359DD1611C57399E6ACA9FFD7DD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceRatingDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierCommunicationDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceBlendDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceCaDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformancePoDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPerformanceReportDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SrVendorLetterQm;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.domain.SrLetterDistribution;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.PoDetailsDTO;
import com.tiptech.tipqadatamodel.dto.RatingFilterDTO;
import com.tiptech.tipqadatamodel.dto.SaveOrUpdateSrLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SaveOrUpdateSrLetterDistributionResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAddressDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAddressResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrLetterDistributionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrLetterDistributionListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSearchDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierPerformanceReportDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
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

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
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

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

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

    @Autowired
    DateUtils dateUtils;

    @Autowired
    SrSetupDAO srSetupDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    AccessControlDAO accessControlDAO;

    @Autowired
    private UtilService utilService;

    public JasperPrint fillJasperReport(String compiledReportFilePath, SupplierLetterDistributionRequestDTO req, SrVendorLetter reportSetup, SrVendorLetterQm letterSetupQm, SupplierSearchDTO supplierInfo,SupplierPerformanceReportDTO reportDto, boolean bySiteCode, List<String> businessUnits, List<String> businessUnitsForNCs) throws Exception {

        //Prepare data for getting rating data from db
        int startYear = Integer.parseInt(req.getYear());
        int startMonth = Integer.parseInt(req.getMonth());

        long targetMonths = 24; // Todo: value come from report setup parameter "Period to show"
        Date activityDateLimit = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonths));
        //endYear and endMonth are in the past
        int endYear = DateUtils.getYearFromDate(activityDateLimit);
        int endMonth = DateUtils.getMonthFromDate(activityDateLimit);
        endMonth = endMonth; //to fix lint error: avoid unused variables
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYear = startYear;
            if (limitedRatingEndYear != endYear) {
                endMonth = 1;
                endYear = startYear;
            }
        }

        //calculate targetMonths for PO Details based On report setup parameter "Period to show"
        long targetMonthsPoDetails = letterSetupQm.getPeriodsPoDelivery() - 1;
        Date activityDateLimitPoDetails = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsPoDetails));
        //endYear and endMonth are in the past
        int endYearPoDetails = DateUtils.getYearFromDate(activityDateLimitPoDetails);
        int endMonthPoDetails = DateUtils.getMonthFromDate(activityDateLimitPoDetails);
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYearPoDetails = startYear;
            if (limitedRatingEndYearPoDetails != endYearPoDetails) {
                endMonthPoDetails = 1;
                endYearPoDetails = startYear;
            }
        }

        //calculate targetMonths for CA Details based On report setup parameter "Period to show"
        long targetMonthsCaDetails = reportSetup.getPeriodsCaSummary() - 1;
        Date activityDateLimitCaDetails = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsCaDetails));
        //endYear and endMonth are in the past
        int endYearCaDetails = DateUtils.getYearFromDate(activityDateLimitCaDetails);
        int endMonthCaDetails = DateUtils.getMonthFromDate(activityDateLimitCaDetails);
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYearCaDetails = startYear;
            if (limitedRatingEndYearCaDetails != endYearCaDetails) {
                endMonthCaDetails = 1;
                endYearCaDetails = startYear;
            }
        }

        //calculate targetMonths for NC Details based On report setup parameter "Period to show"
        long targetMonthsNcDetails = reportSetup.getPeriodsNcSummary() - 1;
        Date activityDateLimitNcDetails = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsNcDetails));
        //endYear and endMonth are in the past
        int endYearNcDetails = DateUtils.getYearFromDate(activityDateLimitNcDetails);
        int endMonthNcDetails = DateUtils.getMonthFromDate(activityDateLimitNcDetails);
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYearNcDetails = startYear;
            if (limitedRatingEndYearNcDetails != endYearNcDetails) {
                endMonthNcDetails = 1;
                endYearNcDetails = startYear;
            }
        }

        //calculate targetMonths for Blended Rating based On report setup parameter "Period to show"
        long targetMonthsBlendedRating = reportSetup.getPeriodsBlendedRating() - 1;
        Date activityDateBlendedRating = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsBlendedRating));
        //endYear and endMonth are in the past
        int endYearBlendedRating = DateUtils.getYearFromDate(activityDateBlendedRating);
        int endMonthBlendedRating = DateUtils.getMonthFromDate(activityDateBlendedRating);
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYearBlendedRating = startYear;
            if (limitedRatingEndYearBlendedRating != endYearBlendedRating) {
                endMonthBlendedRating = 1;
                endYearBlendedRating = startYear;
            }
        }

        //calculate targetMonths for One Month Rating based On report setup parameter "Period to show"
        long targetMonthsMonthlyRating = reportSetup.getPeriods6MonthTrend() - 1;
        Date activityDateMonthlyRating = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsMonthlyRating));
        //endYear and endMonth are in the past
        int endYearMonthlyRating = DateUtils.getYearFromDate(activityDateMonthlyRating);
        int endMonthMonthlyRating = DateUtils.getMonthFromDate(activityDateMonthlyRating);
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYearMonthlyRating = startYear;
            if (limitedRatingEndYearMonthlyRating != endYearMonthlyRating) {
                endMonthMonthlyRating = 1;
                endYearMonthlyRating = startYear;
            }
        }

        //calculate targetMonths for Year Month Range based On report setup parameter "Period to show"
        long targetMonthsYearMonthRange = reportSetup.getPeriodsYearMonth() - 1;
        Date activityDateYearMonthRange = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsYearMonthRange));
        //endYear and endMonth are in the past
        int endYearYearMonthRange = DateUtils.getYearFromDate(activityDateYearMonthRange);
        int endMonthYearMonthRange = DateUtils.getMonthFromDate(activityDateYearMonthRange);
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYearYearMonthRange = startYear;
            if (limitedRatingEndYearYearMonthRange != endYearYearMonthRange) {
                endMonthYearMonthRange = 1;
                endYearYearMonthRange = startYear;
            }
        }

        //calculate targetMonths for Delivery Performance Chart based On report setup parameter "Period to show"
        long targetMonthsDeliveryPerformance = reportSetup.getPeriodsDelvryChart() - 1;
        Date activityDateDeliveryPerformance = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsDeliveryPerformance));
        //endYear and endMonth are in the past
        int endYearDeliveryPerformance = DateUtils.getYearFromDate(activityDateDeliveryPerformance);
        int endMonthDeliveryPerformance = DateUtils.getMonthFromDate(activityDateDeliveryPerformance);
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYearDeliveryPerformance = startYear;
            if (limitedRatingEndYearDeliveryPerformance != endYearDeliveryPerformance) {
                endMonthDeliveryPerformance = 1;
                endYearDeliveryPerformance = startYear;
            }
        }

        //calculate targetMonths for Quality  Performance Chart based On report setup parameter "Period to show"
        long targetMonthsQualityPerformance = reportSetup.getPeriodsQualityChart() - 1;
        Date activityDateQualityPerformance = DateUtils.truncate(DateUtils.addOrSubtractMonths(DateUtils.getFirstDateOfMonth(startYear, startMonth), -1 * (int)targetMonthsQualityPerformance));
        //endYear and endMonth are in the past
        int endYearQualityPerformance = DateUtils.getYearFromDate(activityDateQualityPerformance);
        int endMonthQualityPerformance = DateUtils.getMonthFromDate(activityDateQualityPerformance);
        if("T".equals(req.getLimitRating())){
            int limitedRatingEndYearQualityPerformance = startYear;
            if (limitedRatingEndYearQualityPerformance != endYearQualityPerformance) {
                endMonthQualityPerformance = 1;
                endYearQualityPerformance = startYear;
            }
        }


        JasperPrint jasperPrint = null;
        List<SupplierRatingDTO> subReport1DataBlendedRating =  getLetterDistributionData(req, supplierInfo, startYear, startMonth, endYearBlendedRating, endMonthBlendedRating, bySiteCode);
        JRBeanCollectionDataSource dataSource1 = new JRBeanCollectionDataSource(subReport1DataBlendedRating);

        List<SupplierRatingDTO> subReport1DataDeliveryPerformance =  getLetterDistributionData(req, supplierInfo, startYear, startMonth, endYearDeliveryPerformance, endMonthDeliveryPerformance, bySiteCode);
        JRBeanCollectionDataSource dataSource2 = new JRBeanCollectionDataSource(subReport1DataDeliveryPerformance);

        List<SupplierRatingDTO> subReport1DataQualityPerformance =  getLetterDistributionData(req, supplierInfo, startYear, startMonth, endYearQualityPerformance, endMonthQualityPerformance, bySiteCode);
        JRBeanCollectionDataSource dataSource3 = new JRBeanCollectionDataSource(subReport1DataQualityPerformance);

        List<SupplierRatingDTO> subReport1DataMonthlyRating =  getLetterDistributionData(req, supplierInfo, startYear, startMonth, endYearMonthlyRating, endMonthMonthlyRating, bySiteCode);
        JRBeanCollectionDataSource dataSource4 = new JRBeanCollectionDataSource(subReport1DataMonthlyRating);

        List<SupplierRatingDTO> subReport1DataYearMonthRange =  getLetterDistributionData(req, supplierInfo, startYear, startMonth, endYearYearMonthRange, endMonthYearMonthRange, bySiteCode);
        JRBeanCollectionDataSource dataSource5 = new JRBeanCollectionDataSource(subReport1DataYearMonthRange);

        Calendar cal = Calendar.getInstance();
        cal.clear();
        cal.set(startYear, startMonth, 1); //Year, month and day of month
        Date toDate = cal.getTime();

        //calculcate fromDate for PO Details
        cal.clear();
        cal.set(endYearPoDetails, endMonthPoDetails-1, 1); //Year, month and day of month
        Date fromDatePoDetails = cal.getTime();

        //calculcate fromDate for CA Details
        cal.clear();
        cal.set(endYearCaDetails, endMonthCaDetails-1, 1); //Year, month and day of month
        Date fromDateCaDetails = cal.getTime();

        //calculcate fromDate for NC Details
        cal.clear();
        cal.set(endYearNcDetails, endMonthNcDetails-1, 1); //Year, month and day of month
        Date fromDateNcDetails = cal.getTime();

        List<PoDetailsDTO> poDetailsData =  supplierPerformancePoDAO.getPoDetailsForReport(supplierInfo.getSupplier(), supplierInfo.getSiteCode(), businessUnits, bySiteCode, fromDatePoDetails, toDate, reportSetup);
        JRBeanCollectionDataSource dataSource6 = new JRBeanCollectionDataSource(poDetailsData);
        List<Correct> caDetailsData = supplierPerformanceCaDAO.getSupplierCaRecordsForReport(supplierInfo.getSupplier(), supplierInfo.getSiteCode(), businessUnits, bySiteCode, fromDateCaDetails, toDate);
        JRBeanCollectionDataSource dataSource7 = new JRBeanCollectionDataSource(caDetailsData);
        List<Nonconform> ncDetailsData = nonconformanceRatingDAO.getSupplierNcRecordsForReport(supplierInfo.getSupplier(), supplierInfo.getSiteCode(), businessUnitsForNCs, businessUnits, bySiteCode, fromDateNcDetails, toDate, supplierInfo.getSrCategory());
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
        parameters.put("introduction", fillMemoTextForSupplierLetterReport(reportDto.getIntroduction()));
        parameters.put("closingComment", fillMemoTextForSupplierLetterReport(reportDto.getClosingComment()));
        parameters.put("complimentaryclose", (reportDto.getComplimentaryclose() != null ? reportDto.getComplimentaryclose() : ""));
        parameters.put("author", reportDto.getAuthor());
        parameters.put("authorTitle", reportDto.getAuthorTitle());
        parameters.put("trendsText", fillMemoTextForSupplierLetterReport(reportDto.getTrendsText()));
        parameters.put("deliveryPerformaceChartLabel", reportDto.getQualityPerformanceChartlabel());
        parameters.put("receiverDueDateLabel", reportDto.getReceiverDueDateLabel());
        parameters.put("poDueDateLabel", reportDto.getPoDueDateLabel());
        parameters.put("blendedRatingDataSubreport1", dataSource1);
        parameters.put("monthlyRatingHistoryDataSubreport4", dataSource4);
        parameters.put("yearMonthRangeDataSubreport5", dataSource5);
        parameters.put("deliveryPerformanceDataSubreport2", dataSource2);
        parameters.put("qualityPerformanceDataSubreport3", dataSource3);
        parameters.put("poDetailsDataSubreport6", dataSource6);
        parameters.put("caDetailsDataSubreport7", dataSource7);
        parameters.put("ncDetailsDataSubreport8", dataSource8);
        parameters.put("showDeliveryDetail", reportDto.getShowDeliveryDetail());
        parameters.put("showYearMonth",reportDto.getShowYearMonth());
        parameters.put("showMonthDetail",reportDto.getShowMonthDetail());
        parameters.put("showBlendedRating",reportDto.getShowBlendedRating());
        parameters.put("show6MonthTrend", reportDto.getShow6MonthTrend());
        parameters.put("showCaSummary", reportDto.getShowCaSummary());
        parameters.put("showNcSummary", reportDto.getShowNcSummary());
        parameters.put("showPoDelivery", reportDto.getShowPoDelivery());
        parameters.put("showDeliveryDtl", reportDto.getShowDeliveryDtl());
        parameters.put("showDelvryChart", reportDto.getShowDelvryChart());
        parameters.put("showQualityChart", reportDto.getShowQualityChart());
        parameters.put("showSubjectLine", reportSetup.getShowSubjectLine());
        parameters.put("showSalutation", reportSetup.getShowSalutation());
        parameters.put("primaryInternalContact", reportDto.getPrimaryInternalContact());
        parameters.put("showPrimaryContact", reportSetup.getShowPrimaryInternalContract());
        SupplierRatingDTO currentMonthRatings = new SupplierRatingDTO();
        if(!subReport1DataMonthlyRating.isEmpty()) {
            currentMonthRatings = subReport1DataMonthlyRating.get(subReport1DataMonthlyRating.size() - 1);
            if(currentMonthRatings.getRatingMonth() == startMonth && currentMonthRatings.getRatingYear() == startYear) {
                parameters.put("piecesTotal", currentMonthRatings.getPiecesTotal());
                parameters.put("piecesEarly", currentMonthRatings.getPiecesEarly());
                parameters.put("piecesLate", currentMonthRatings.getPiecesLate());
                parameters.put("piecesAccept", currentMonthRatings.getPiecesAccept());
                parameters.put("piecesReject", currentMonthRatings.getPiecesReject());
                parameters.put("ncOverallPieces", currentMonthRatings.getNcOverallPieces());
                parameters.put("caLateAction", currentMonthRatings.getCaLateAction());
            } else {
                parameters.put("piecesTotal", BigDecimal.ZERO);
                parameters.put("piecesEarly", BigDecimal.ZERO);
                parameters.put("piecesLate", BigDecimal.ZERO);
                parameters.put("piecesAccept", BigDecimal.ZERO);
                parameters.put("piecesReject", BigDecimal.ZERO);
                parameters.put("ncOverallPieces", BigDecimal.ZERO);
                parameters.put("caLateAction", BigDecimal.ZERO);
            }
        } else {
            parameters.put("piecesTotal", BigDecimal.ZERO);
            parameters.put("piecesEarly", BigDecimal.ZERO);
            parameters.put("piecesLate", BigDecimal.ZERO);
            parameters.put("piecesAccept", BigDecimal.ZERO);
            parameters.put("piecesReject", BigDecimal.ZERO);
            parameters.put("ncOverallPieces", BigDecimal.ZERO);
            parameters.put("caLateAction", BigDecimal.ZERO);
        }

        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            logger.info("Report filling time : "+ (System.currentTimeMillis() - start));
        } catch (JRException e) {
            e.printStackTrace();
        } finally {
            virtualizer.cleanup();
        }
        return jasperPrint;
    }

    private JRBeanCollectionDataSource fillMemoTextForSupplierLetterReport(String memoText) throws Exception {
        JRBeanCollectionDataSource response = null;
        String filteredMemoText = StringHelper.filterMemoTextForPdf(memoText);
        List<MemoTextForReportDTO> memoTextForReportDtoData = utilService.getMemoTextForReportDTO(filteredMemoText);
        if(!memoTextForReportDtoData.isEmpty()){
            response = new JRBeanCollectionDataSource(memoTextForReportDtoData);
        }
        return response;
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
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"supplierPerformance" + File.separator + "supplierPerformanceReport.jasper";
        logger.info("Compiled report path: "+compiledReportFilePath);
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<String> businessUnitsForNCs = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        SrVendorLetter SrVendorLetter = supplierCommunicationDAO.getLetterSetup(request.getSetupType(), businessUnitList);
        SrVendorLetterQm letterSetupQm = new SrVendorLetterQm();
        if(SrVendorLetter != null) {
            letterSetupQm = supplierCommunicationDAO.getLetterSetupQmDetail(SrVendorLetter.getSrVendorLetterPk());
        }
        if (letterSetupQm == null) {
            letterSetupQm = new SrVendorLetterQm();
        }

        String defaultSiteCode = "";
        if(request.isFromInterface()) {
            defaultSiteCode = request.getDefaultSiteCode();
        } else {
            defaultSiteCode = userInfo.getDefaultSiteCode();
        }

        boolean bySiteCode = "supplier".equals(request.getReportOption())? false : true;

        //Build list of vendor and sites from query data.
        List<SupplierSearchDTO> vendorList = supplierPerformanceReportDAO.getSupplierSiteList(request);
        List<SupplierPerformanceReportDTO> reportDtoList = new ArrayList<>();
        this.fillCommonReportProperties(vendorList, reportDtoList, SrVendorLetter, letterSetupQm, request);
        this.fillUncommonReportProperties(vendorList, reportDtoList, request);
        Map<String, SupplierPerformanceReportDTO> reportDtoMap = new HashMap<>();
        for(SupplierPerformanceReportDTO reportDto : reportDtoList){
            String key = reportDto.getSupplier() + reportDto.getSiteCode();
            reportDtoMap.put(key, reportDto);
        }

        List<JasperPrint> reportList = new ArrayList();
        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
        boolean emailSent = false;
        for(SupplierSearchDTO vendorOrSite : vendorList){
            if(vendorOrSite.isUseForPrinting() && !(bySiteCode && defaultSiteCode.equals(vendorOrSite.getSiteCode()))){
                SupplierPerformanceReportDTO reportDto = reportDtoMap.get(vendorOrSite.getSupplier()+vendorOrSite.getSiteCode());
                JasperPrint jasperPrint = this.fillJasperReport(compiledReportFilePath, request, SrVendorLetter, letterSetupQm, vendorOrSite, reportDto, bySiteCode, businessUnitList, businessUnitsForNCs);
                if(jasperPrint != null){
                    reportList.add(jasperPrint);
                    if("T".equals(request.getUseAllSiteCodes())){
                        ReportResponseDTO reportResponse = new ReportResponseDTO();
                        ReportRequestToWriteDTO reportToWrite = new ReportRequestToWriteDTO();
                        reportService.exportToPdf(jasperPrint, reportResponse, "Supplier_Performance_Report_with_Side_Code-" + vendorOrSite.getSupplier()+ "_" + vendorOrSite.getSiteCode() + ".pdf");
                        reportToWrite.setReportResponse(reportResponse);
                        reportToWriteList.add(reportToWrite);
                    }
                }
                //When running from agent interface, vendors that have opted for receiving report by printer should not be sent email
                if(request.isFromInterface() && "F".equals(vendorOrSite.getDestByEmail())) {
                    agentLog.addNextAgentLog(request.getAgentInfo(), request.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Supplier " + vendorOrSite.getSupplier() + " (" + vendorOrSite.getSupplierName() + ") " +"is not setup for Email Destination" , request.getLogs());
                    continue;
                }
                //Email report to vendorOrSite.destinationEmail
                if(doSend && jasperPrint != null){
                    reportService.exportToPdf(jasperPrint, response, vendorOrSite.getSupplier() + "_Supplier_Performance_Report.pdf");
                    String messageText = "Attached is your monthly supplier performance report.";
                    String siteCode = bySiteCode? vendorOrSite.getSiteCode() : null;
                    String subject = !isNullorEmpty(reportDto.getSubjectLine()) ? reportDto.getSubjectLine() : "Attached is your Monthly performance report";
                    emailSent |= emailService.writeEmailRecord(null, vendorOrSite.getSupplier(), "S", "SR", messageText,
                            vendorOrSite.getSupplier(), "", request.getBusinessUnit(), "", 0, 0,
                            false, siteCode, vendorOrSite.getDestinationEmail() ,true,
                            response.getAttachment(), response.getFilename(), subject, true);
                }
            }
        }
        if(!emailSent && doSend && !reportList.isEmpty()) {
            response.setMessage("INVALID_EMAIL_ADDRESS");
        }

        if(reportList.isEmpty()){
            logger.info("Can not find any supplier based on your inputs.");
            response.setMessage("SUPPLIER_NOT_FOUND_TO_SEND_REPORT");
            JasperPrint jasperPrint = this.fillJasperReport(compiledReportFilePath, request, SrVendorLetter, letterSetupQm, new SupplierSearchDTO(),
                    new SupplierPerformanceReportDTO(), bySiteCode, businessUnitList, businessUnitsForNCs);
            reportList.add(jasperPrint);
        }
            if(!doSend){
                //Download
                if("T".equals(request.getUseAllSiteCodes()) && !reportToWriteList.isEmpty()){
                    try {
                        response = reportService.generateZipReport(reportToWriteList, "Supplier_Performance_Report", request.getBusinessUnit());
                    } catch (Throwable e) {
                        throw new Exception(e);
                    }
                } else {
                    reportService.exportToPdf(reportList, response, "Supplier_Performance_Report.pdf");
                }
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
            if("T".equals(request.getIncludeMonth()) || (!isNullorEmpty(rating.getRiActivity()) && !EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE.equals(rating.getRiActivity()))
                    || (!isNullorEmpty(rating.getRiQualityActivity()) && !EnumTypes.SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE.equals(rating.getRiQualityActivity()))) {
                SupplierRatingDTO ratingDTO = new SupplierRatingDTO();
                PropertyHelper.copyProperties(rating, ratingDTO);
                supplierRatingService.updateRiPercentages(ratingDTO);
                ratingList.add(ratingDTO);
            }
        }

        return ratingList;
    }

    private void fillCommonReportProperties(List<SupplierSearchDTO> vendorList, List<SupplierPerformanceReportDTO> reportDtoList, SrVendorLetter reportSetup, SrVendorLetterQm letterSetupQm, SupplierLetterDistributionRequestDTO request){
        String businessUnit = request.getBusinessUnit();
        byte[] companyLogo = request.isFromInterface() ? request.getReportHeaderImage(): userInfo.getReportHeaderImage();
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
            reportDto.setShowYearMonth(reportSetup.getShowYearMonth());
            reportDto.setShow6MonthTrend(reportSetup.getShow6MonthTrend());
            reportDto.setShowBlendedRating(reportSetup.getShowBlendedRating());
            reportDto.setShowCaSummary(reportSetup.getShowCaSummary());
            reportDto.setShowNcSummary(reportSetup.getShowNcSummary());
            reportDto.setShowDeliveryDetail(reportSetup.getShowDeliveryDtl());
            reportDto.setShowMonthDetail(reportSetup.getShowMonthDetail());
            reportDto.setShowDeliveryDtl(reportSetup.getShowDeliveryDtl());
            reportDto.setShowPoDelivery(letterSetupQm.getShowPoDelivery());
            reportDto.setShowDelvryChart(reportSetup.getShowDelvryChart());
            reportDto.setShowQualityChart(reportSetup.getShowQualityChart());
            reportDto.setShowPrimaryContact(reportSetup.getShowPrimaryInternalContract());
            reportDtoList.add(reportDto);
        }
    }

    private void fillUncommonReportProperties(List<SupplierSearchDTO> vendorList, List<SupplierPerformanceReportDTO> reportDtoList, SupplierLetterDistributionRequestDTO request){
        String businessUnit = "";
        if(request.isFromInterface()) {
            businessUnit = request.getBusinessUnit();
        } else {
            businessUnit = userInfo.getBusinessUnit();
        }
        String siteCode = "supplier".equals(request.getReportOption()) ? null : request.getSiteCode();
        //set Supplier, sitecode and Address
        for(int i=0; i<vendorList.size(); i++){
            if("T".equals(request.getUseAllSiteCodes())){
                siteCode = vendorList.get(i).getSiteCode();
            }
            SupplierAddressDTO supplierAddress = supplierPerformanceReportDAO.getSupplierAddressForReport(vendorList.get(i), siteCode, businessUnit);
            AcIds contactInfo = null;
            if(supplierAddress == null){
                vendorList.get(i).setUseForPrinting(false);
            }else{
                vendorList.get(i).setUseForPrinting(true);
                vendorList.get(i).setDestinationEmail(supplierAddress.getDestinationEmail());
                supplierAddress.setSiteCode(vendorList.get(i).getSiteCode());
                reportDtoList.get(i).setSupplierDetails(supplierAddress.toString());
                String primaryInternalContact = supplierAddress.getDefaultInternalContact1();
                contactInfo = accessControlDAO.getLoginId(primaryInternalContact);
            }
            reportDtoList.get(i).setSupplier(vendorList.get(i).getSupplier());
            reportDtoList.get(i).setSiteCode(vendorList.get(i).getSiteCode());
            StringBuilder contact = new StringBuilder();
            if (contactInfo != null) {
                contact.append(contactInfo.getFirstname()).append(" ");
                contact.append(contactInfo.getLastname()).append(" ");
                contact.append(contactInfo.getEmail());
            }
            reportDtoList.get(i).setPrimaryInternalContact(contact.toString());
        }

        List<String> businessUnitMBUList = businessUnitService.getBusinessUnitList(businessUnit);

        List<SrSetup> srSetupList = srSetupDAO.getActiveCategories(businessUnitMBUList);
        Map<String, SrSetup> srCategories = new HashMap<>();
        for (SrSetup srSetup : srSetupList) {
            srCategories.put(srSetup.getSrCategory()+srSetup.getBusinessUnit(), srSetup);
        }

        //set Date date labels based on SR_SETUP
        for(int i=0; i<vendorList.size(); i++){
            String receiveDueDateLabel = "Due Date";
            String poDueDateLabel = "Due Date";
            SrSetup srSetup = srCategories.get(vendorList.get(i).getSrCategory()+vendorList.get(i).getBusinessUnit());
            if(srSetup != null) {
                if ("T".equals(srSetup.getUseRecDateScheduled())) {
                    receiveDueDateLabel = "Date Scheduled";
                } else if ("T".equals(srSetup.getUseRecDatePromised())){
                    receiveDueDateLabel = "Date Promised";
                } else if ("T".equals(srSetup.getUseRecDateMRP())){
                    receiveDueDateLabel = "Date MRP Needed";
                }

                if ("T".equals(srSetup.getUsePoDateScheduled())) {
                    poDueDateLabel = "Date Scheduled";
                } else if ("T".equals(srSetup.getUsePoDatePromised())){
                    poDueDateLabel = "Date Promised";
                } else if ("T".equals(srSetup.getUsePoDateMRP())){
                    poDueDateLabel = "Date MRP Needed";
                }
            }
            reportDtoList.get(i).setReceiverDueDateLabel(receiveDueDateLabel);
            reportDtoList.get(i).setPoDueDateLabel(poDueDateLabel);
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
        if(isNullorEmpty(filterCriteria)){
            return false;
        }
        Character c = filterCriteria.charAt(0);
        if(c == '>' || c == '<' || c == '='){
            isValid = true;
        }
        return isValid;
    }

    public SaveOrUpdateSrLetterDistributionResponseDTO saveOrUpdateSrLetterDistribution(SaveOrUpdateSrLetterDistributionRequestDTO request) {
        SaveOrUpdateSrLetterDistributionResponseDTO response = new SaveOrUpdateSrLetterDistributionResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getSrLetterDistributionRecord().getBusinessUnit());
        String distribuitonName = request.getSrLetterDistributionRecord().getDistributionName();
        List<SrLetterDistribution> srLetterDistributionList = supplierPerformanceReportDAO.getSrLetterDistributionByDistributionName(distribuitonName, businessUnitList);
        if(!srLetterDistributionList.isEmpty() && request.isIsNew()) {
            if("I".equals(srLetterDistributionList.get(0).getrStatus())) {
                response.setMessage("DEACTIVE_DISTRIBUTION_LETTER_EXIST");
            } else {
                response.setMessage("DUPLICATE_DISTRIBUTION_LETTER_EXISTS");
            }
        } else {
            request.getSrLetterDistributionRecord().setRevisedBy(userInfo.getLoginId());
            request.getSrLetterDistributionRecord().setDateRevised(dateUtils.getCurrentUTCDate());
            SrLetterDistribution srLetterDistribution = supplierPerformanceReportDAO.saveOrUpdateSrLetterDistributionRecord(request.getSrLetterDistributionRecord(), request.isIsNew());
            response.setSrLetterDistributionRecord(srLetterDistribution);
        }
        return response;
    }

    public SrLetterDistributionListResponseDTO getSrLetterDistributionList(SrLetterDistributionListRequestDTO request) {
        SrLetterDistributionListResponseDTO response = new SrLetterDistributionListResponseDTO();
        List<String> businessUnitList = null;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        int max = 0;
        int maxplus = 0;
        if (request.isAllowMaxRecordsLimit()) {
            GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            max = (int) setup.getMaxRecordCount();
            if (max > 0) {
                maxplus = max + 1;
            }
        }

        List<SrLetterDistribution> srLetterDistributionList = supplierPerformanceReportDAO.getSrLetterDistributionList(businessUnitList, request, maxplus);
        if (request.isAllowMaxRecordsLimit() && srLetterDistributionList != null && max > 0 && srLetterDistributionList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            srLetterDistributionList.subList(max, srLetterDistributionList.size()).clear();
        }
        response.setSrLetterDistributionList(srLetterDistributionList);

        return response;
    }

    public SupplierAddressResponseDTO getSupplierAddressForReport(SupplierLetterDistributionRequestDTO request){
        SupplierAddressResponseDTO supplierAddressResponseDTO = new SupplierAddressResponseDTO();

        String defaultSiteCode = "";
        String businessUnit = "";
        if(request.isFromInterface()) {
            defaultSiteCode = request.getDefaultSiteCode();
            businessUnit = request.getBusinessUnit();
        } else {
            defaultSiteCode = userInfo.getDefaultSiteCode();
            businessUnit = userInfo.getBusinessUnit();
        }

        boolean bySiteCode = "supplier".equals(request.getReportOption())? false : true;

        String siteCode = "supplier".equals(request.getReportOption()) ? null : request.getSiteCode();

        List<SupplierSearchDTO> vendorList = supplierPerformanceReportDAO.getSupplierSiteList(request);

        List<SupplierAddressDTO> supplierAddressList = new ArrayList<>();

        for(SupplierSearchDTO vendorOrSite : vendorList){
            if(!(bySiteCode && defaultSiteCode.equals(vendorOrSite.getSiteCode()))){
                if("T".equals(request.getUseAllSiteCodes())){
                    siteCode = vendorOrSite.getSiteCode();
                }

                SupplierAddressDTO supplierAddress = supplierPerformanceReportDAO.getSupplierAddressForReport(vendorOrSite, siteCode, businessUnit);
                if(supplierAddress != null){
                    supplierAddressList.add(supplierAddress);
                }
            }
        }

        if (supplierAddressList.size() > 0){
            supplierAddressResponseDTO.setSupplierAddressList(supplierAddressList);
        }

        return supplierAddressResponseDTO;
    }
}
