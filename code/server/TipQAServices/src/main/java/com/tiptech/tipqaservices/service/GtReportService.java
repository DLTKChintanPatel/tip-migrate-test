// LINT_TAG B8DF15C0A659C8B8943B8BDB985D3E314F4D0E3A8422AB32EF6B0C9070DFA6E9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GOperationStatusDAO;
import com.tiptech.tipqadatamodel.dao.GtCalCriteriaSpecificCalibrationDAO;
import com.tiptech.tipqadatamodel.dao.GtCalRecordDAO;
import com.tiptech.tipqadatamodel.dao.GtCalStdUsedDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCritDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterUsageDAO;
import com.tiptech.tipqadatamodel.dao.GtPreventMaintenanceDAO;
import com.tiptech.tipqadatamodel.dao.GtProcessDAO;
import com.tiptech.tipqadatamodel.dao.GtReportsDAO;
import com.tiptech.tipqadatamodel.dao.GtRrHeaderDAO;
import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtToolCriteriaDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.domain.GtCommCritHist;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtRrDetail;
import com.tiptech.tipqadatamodel.domain.GtRrResults;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.AssetHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.AssetHistoryResponseGroupDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleListDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.CertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisObj;
import com.tiptech.tipqadatamodel.dto.GtAssetHistoryDTO;
import com.tiptech.tipqadatamodel.dto.GtCalStdUsedReport;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistorySubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistorySubSubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.GtInactiveToolsRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtInactiveToolsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtLabelDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsEmployeeTransactionReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsSupplierTransactionReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryGroupByDateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryNotGroupByDateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtPreventMaintenanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreviewCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreviewCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcCalibResultsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessItemDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessReportToolCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.GtReorderPointReportDTO;
import com.tiptech.tipqadatamodel.dto.GtReorderPointSubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsByEmployeeDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsByTransferDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtStdUsedReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtTestStationReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtToolCurrentlyInUseReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsListDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleListDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionAttachmentReportDTO;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedObj;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedResponseList;
import com.tiptech.tipqadatamodel.dto.ToolCurrentlyInUseSubReportDTO;
import com.tiptech.tipqadatamodel.dto.gtToolCriteriaDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.GtCalResultRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterReportRequestDTO;
import com.tiptech.tipqaservices.dto.GtMasterReportToolsStatusDTO;
import com.tiptech.tipqaservices.dto.GtProcCalibPmResultsRequestDTO;
import com.tiptech.tipqaservices.dto.GtRRAnalysisReportRequestDTO;
import com.tiptech.tipqaservices.dto.GtRRReportTableChartDTO;
import com.tiptech.tipqaservices.dto.GtRRReportTableDTO;
import com.tiptech.tipqaservices.dto.GtRRReportXYChartDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.enums.ReportEnums.GT_RR_APPRAISER_CHART_SERIES_TYPE;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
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
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */

@Service(value = "GtReportService")
@Scope("singleton")
public class GtReportService {
    
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private ServletContext context;
        
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GtReportsDAO gtReportsDAO;
    
    @Autowired
    private GtToolCriteriaDAO gtToolCriteriaDAO;
    
    @Autowired
    private GtCommCritDAO gtCommCritDAO;
    
    @Autowired
    private GtCalCriteriaSpecificCalibrationDAO gtCalCriteriaSpecificDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private GtCalRecordDAO gtCalRecordDAO;
    
    @Autowired
    private GtMasterDAO gtMasterDAO;
    
    @Autowired
    private GtTypeDOA gtTypeDAO;
    
    @Autowired
    private GtStockRoomDAO gtStockRoomDAO;
    
    @Autowired
    private GtProcessDAO gtProcessDAO;
    
    @Autowired
    private GageAndToolService gageAndToolService;
    
    @Autowired
    private GtRrHeaderDAO gtRrHeaderDAO;

    @Autowired
    private GtPreventMaintenanceDAO gtPreventMaintenanceDAO;
    
    @Autowired
    private GtMasterUsageDAO gtMasterUsageDAO;

    @Autowired
    private GOperationStatusDAO operationStatusDAO;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;
    
    @Autowired
    private GtCalStdUsedDAO gtCalStdUsedDAO;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    public ReportResponseDTO generateCalibrationSchedule(GtCalibrationScheduleDTO req) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtCalibrationSchedule" + File.separator + "gtCalibrationSchedule.jasper";
        response = this.fillCalibrationSchedule(compiledReportFilePath, req);
        return response;
    }
    
    public ReportResponseDTO generateAssetHistory(GtAssetHistoryDTO req) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = "";
        if(req.getGroupBy() && req.getTransaction().equals("E")){
            compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"assetHistory" + File.separator + "assetHistoryWithGroupBy.jasper";
        } else{
            compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"assetHistory" + File.separator + "assetHistory.jasper";
        }

        response = this.fillAssetHistory(compiledReportFilePath, req);
        return response;
    }

    public ReportResponseDTO fillCalibrationSchedule(String compiledReportFilePath, GtCalibrationScheduleDTO req) throws JRException {
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(req.getDateCreatedTo());
        String dateFrom = df.format(req.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;

        List<String> businessUnitList = Collections.singletonList(req.getBusinessUnit());
        List<String> childrenParentBuList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<CalibrationScheduleListDTO> reportList = new ArrayList<>();
        List<CalibrationScheduleDTO> scheduleGroups = gtReportsDAO.calibrationScheduleGroup(req, businessUnitList);
        Long totalCount = 0L;
        for(CalibrationScheduleDTO grp : scheduleGroups){
            CalibrationScheduleListDTO tmp = new CalibrationScheduleListDTO(grp.getGroupBy(), grp.getGroupByDesc(), grp.getgType(), grp.getStockRoom());
            if("T".equals(req.getGroupBy())){
                tmp.setGroupType("Technician");
            } else if("S".equals(req.getGroupBy())) {
                tmp.setGroupType("Stock Room Location");
            }else if("L".equals(req.getGroupBy())) {
                tmp.setGroupType("Location Code");
            } else {
                tmp.setGroupType("");
            }
            List<CalibrationScheduleObjDTO> objList = gtReportsDAO.calibrationScheduleObj(req, businessUnitList, grp.getGroupBy(), grp.getgType(), grp.getStockRoom(), childrenParentBuList);
            for(CalibrationScheduleObjDTO obj : objList) {
                totalCount = totalCount + obj.getCount();
            }

            tmp.setSubCount(totalCount);
            tmp.setCalibrationScheduleObj(objList);
            reportList.add(tmp);
        }
        
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);  
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("reportHeader", "Calibration Schedule");
        parameters.put("relationData", relationDataSource);
        parameters.put("dateRange", dateRange);
        parameters.put("totalCount", totalCount);
        if("P".equals(req.getReportSelection())){
            parameters.put("reportSelection", "Overdue");
        } else {
            parameters.put("reportSelection", "Date Scheduled");
        }
        if("E".equals(req.getReportOption())){
            parameters.put("reportOption", "Calibration Externally");
        } else if("I".equals(req.getReportOption())){
            parameters.put("reportOption", "Calibration Internally");
        } else {
            parameters.put("reportOption", "All Gages");
        }
        if("G".equals(req.getOrderBy())){
            parameters.put("orderBy", "GT Login Id");
        } else if("A".equals(req.getOrderBy())){
            parameters.put("orderBy", "Asset Number");
        } else {
            parameters.put("orderBy", "Date Calibration Due");
        }

        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if(req.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Calibration Schedule.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Calibration Schedule.xls");
            }
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO fillAssetHistory(String compiledReportFilePath, GtAssetHistoryDTO req) throws JRException { 
        
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(req.getDateCreatedTo());
        String dateFrom = df.format(req.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        String query = "";
        
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        AssetHistoryResponseDTO assetHistoryResponseDTO = new AssetHistoryResponseDTO();
        AssetHistoryResponseGroupDTO assetHistoryResponseGroupDTO = new  AssetHistoryResponseGroupDTO();
        if(req.getTransaction().equals("E")){
            
            if(req.getGroupBy()){
                assetHistoryResponseDTO = gtReportsDAO.assetHistoryResultByEmployee(req, businessUnitList);             
            } else{
                assetHistoryResponseGroupDTO = gtReportsDAO.assetHistoryResponseGroupByEmployee(req, businessUnitList);
            }
            if(req.getShowSqlQuery()){
                StringBuilder sql = new StringBuilder(2048);
                sql.append(gtReportsDAO.assetHistoryTransactionByEmployeeSql(req));
                sql.append(gtReportsDAO.assetHistoryTransactionByEmployeeConditions(req, businessUnitList));
                query = sql.toString();
            }                      
        } else if(req.getTransaction().equals("S")){           
            assetHistoryResponseGroupDTO = gtReportsDAO.assetHistoryResponseGroupBySupplier(req, businessUnitList); 
            query = assetHistoryResponseGroupDTO.getQuery();
            
        } else if(req.getTransaction().equals("T")){
            assetHistoryResponseGroupDTO = gtReportsDAO.assetHistoryResponseGroupByTransfer(req, businessUnitList);      
            query = assetHistoryResponseGroupDTO.getQuery();
        }
        
        JRBeanCollectionDataSource relationDataSource;
        
        if(req.getTransaction().equals("E") && req.getGroupBy()){
            relationDataSource = new JRBeanCollectionDataSource(assetHistoryResponseDTO.getgTypeListDto());
        } else{
            relationDataSource = new JRBeanCollectionDataSource(assetHistoryResponseGroupDTO.getAssetHistoryGTypeList());
        }
       
        
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("reportHeader", "Asset History");
        parameters.put("relationData", relationDataSource);
        parameters.put("dateRange", dateRange);
        if(req.getShowSqlQuery()){
            parameters.put("query", query);
        } else{
            parameters.put("query", null);
        }       
        if("E".equals(req.getTransaction())){
            parameters.put("groupBy", "By Employee");
            if(req.getGroupBy()){
                parameters.put("reportType", "E");
            } else{
                parameters.put("reportType", "EW");
            }
        } else if("S".equals(req.getTransaction())){
            parameters.put("groupBy", "By Supplier");
            parameters.put("reportType", "S");
        } else {
            parameters.put("groupBy", "Transfer");
            parameters.put("reportType", "T");
        }

        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if (req.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Asset History.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Asset History.pdf");
            }
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO generateCertificationLetter(GtCertificationLetterDTO req) throws JRException, IOException, SQLException {
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtCertificationLetter" + File.separator + "gtCertificationLetter.jasper";
        return this.fillCertificationLetter(compiledReportFilePath, req);
    }
    
    public ReportResponseDTO fillCertificationLetter(String compiledReportFilePath, GtCertificationLetterDTO req) throws JRException, IOException, SQLException {
        List<String> simpleBuList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CertificationLetterDTO gtsnRecord = gtReportsDAO.certificationLetter(req, simpleBuList);
        Map<String, Object> parameters = new HashMap<>();
        if (!isNull(gtsnRecord)) {
            String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
            gtsnRecord.setCompleteDate(dateUtils.convertToBuTimeZone(gtsnRecord.getCompleteDate(), buTimeZoneId));
            parameters.put("reportHeader", "Certificate Of Calibration");
            parameters.put("gtsn", gtsnRecord.getGtsn());
            parameters.put("gType", gtsnRecord.getgType());
            parameters.put("toolNum", gtsnRecord.getToolNum());
            parameters.put("toolDesc", gtsnRecord.getToolNumDesc());
            parameters.put("manufacturer", gtsnRecord.getManufacturer());
            parameters.put("unitOfMeasure", gtsnRecord.getUnitOfMeasure());
            parameters.put("commonRefNum", gtsnRecord.getCommRefNum());
            parameters.put("poNumber", gtsnRecord.getPoNumber());
            //drawingNum will populated from column INV_REF_DOC of table GT_MASTER
            parameters.put("drawingNum", gtsnRecord.getInvRefDoc());
            parameters.put("endLogin", gtsnRecord.getLoginId());
            parameters.put("completeDate", gtsnRecord.getCompleteDate());
            parameters.put("calPassFail", gtsnRecord.getCalPassFail());
            parameters.put("manufacturerSn", gtsnRecord.getManufacturerSn());
            parameters.put("modelNumber", gtsnRecord.getModelNum());
            parameters.put("temperature", gtsnRecord.getTempature());
            parameters.put("humidity", gtsnRecord.getHumidity());
            parameters.put("frequency", getReportFrequeny(gtsnRecord.getFrequency(), gtsnRecord.getFrequencyType()));
            parameters.put("nextCalDate", gtsnRecord.getNextCalDate());
            parameters.put("certNumber", gtsnRecord.getCertificateNum());
            parameters.put("procedureUsed", gtsnRecord.getCommRefNum());
            parameters.put("calibrationResult", gtsnRecord.getCalPassFail());
            parameters.put("serialNumber", gtsnRecord.getManufacturerSn());
            parameters.put("calibratedWithAdjustments", gtsnRecord.getCalAdjReq());
            parameters.put("standardAssetHeader", "Equipment Used to Calibrate Asset");
            parameters.put("inspectorRemarks", reportService.getPrintableMemoTextDtoFromText(gtsnRecord.getInspectorRemarks()));
            parameters.put("certReportMemoText", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), req.getBusinessUnit(), gtsnRecord.getCertReportMtsn()));
        }

        byte[] dearr = userInfo.getReportHeaderImage();
        if(dearr != null && req.isShowImage()){
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        if(!isNull(gtsnRecord)){
            List<gtToolCriteriaDTO> resultList = gtToolCriteriaDAO.getGtToolCriteriaList(simpleBuList, req.getGtsn());
            for(gtToolCriteriaDTO crit : resultList){
                //get Common or Specific Criteria
                if(("C").equals(crit.getCritType()) || ("I").equals(crit.getCritType())){
                    GtCommCritHist calHist = gtCommCritDAO.getCommonCriteriaHist(crit.getBusinessUnit(), crit.getCritRev(), crit.getCritSn());
                    if(isNull(calHist)){
                        //If history doesn't have criteria then return the latest crit record from regular table
                        GtCommCrit commCrit = gtCommCritDAO.getCommonCalibration(crit.getCritCode(), simpleBuList);
                        //if regular table don't have crit than skip the criteria
                        if(commCrit == null) {
                            continue;
                        }
                        calHist = new GtCommCritHist();
                        copyProperties(commCrit, calHist);
                    }
                    crit.setCritDesc(calHist.getCritDesc());
                    crit.setInstructionMtsn(calHist.getInstMtsn());
                    crit.setSpecMin(calHist.getSpecMin());
                    crit.setSpecMax(calHist.getSpecMax());
                    crit.setTarget(calHist.getTarget());
                    crit.setMeasurementReq(calHist.getMeasurementReq());
                    crit.setToolNumbersRequired(calHist.getToolNumbersRequired());
                    crit.setMinimumNumberToolsRequired(calHist.getMinimumNumberToolsRequired());
                    crit.setUnits2(calHist.getUnits2());
                    crit.setNumberRowsPerPiece(calHist.getNumberRowsPerPiece());
                    crit.setPreloadQtyType(calHist.getPreloadQtyType());
                    crit.setAttachmentGrpViewable(calHist.getAttachmentGrpViewable());
                    crit.setInstAttachmentGrp(calHist.getAttachmentGrp());
                    crit.setPassFailRequired(calHist.getPassFailRequired());

                } else if(("S").equals(crit.getCritType()) || ("D").equals(crit.getCritType())){
                    GtCalCriteriahst calHist = gtCalCriteriaSpecificDAO.getCommonCalibration(crit.getBusinessUnit(), crit.getCritRev(), crit.getCritSn());
                    if(isNull(calHist)){
                        GtCalCriteria specCrit = gtCalCriteriaSpecificDAO.getSpecificCalibrationByCritSn(simpleBuList, crit.getCritSn());
                        //if regular table don't have crit than skip the criteria
                        if(specCrit == null) {
                            continue;
                        }
                        calHist = new GtCalCriteriahst();
                        copyProperties(specCrit, calHist);
                    }
                    crit.setCritDesc(calHist.getCritDesc());
                    crit.setInstructionMtsn(calHist.getInstMtsn());
                    crit.setSpecMin(calHist.getSpecMin());
                    crit.setSpecMax(calHist.getSpecMax());
                    crit.setTarget(calHist.getTarget());
                    crit.setMeasurementReq(calHist.getMeasurementReq());
                    crit.setComponentPartNumber(calHist.getComponentPartNumber());
                    crit.setToolNumbersRequired(calHist.getToolNumbersRequired());
                    crit.setMinimumNumberToolsRequired(calHist.getMinimumNumberToolsRequired());
                    crit.setUnits2(calHist.getUnits2());
                    crit.setNumberRowsPerPiece(calHist.getNumberRowsPerPiece());
                    crit.setPreloadQtyType(calHist.getPreloadQtyType());
                    crit.setAttachmentGrpViewable(calHist.getAttachmentGrpViewable());
                    crit.setInstAttachmentGrp(calHist.getAttachmentGrp());
                    crit.setPassFailRequired(calHist.getPassFailRequired());

                } else {
                    //blank criteria 
                    //crit.setCritDesc("INFO");
                    crit.setPreloadQtyType("1");
                    crit.setInstructionMtsn(crit.getBlankInstMtsn());
                }
            }
            //List<GtCalResult> resultList = gtProcessDAO.getGtCalResultList(req.getBusinessUnit(), req.getGtsn());
            JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(resultList);
            parameters.put("relationData", relationDataSource);

            List<GtCalStdUsedReport> standToolDataReportList = gtCalStdUsedDAO.getGtStdToolUsedForReport(req.getBusinessUnit(), gtsnRecord.getGtsn());
            JRBeanCollectionDataSource standToolDataSource = new JRBeanCollectionDataSource(standToolDataReportList);
            parameters.put("standToolData", standToolDataSource);
        }
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if(req.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Certificate Of Calibration.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Certificate Of Calibration.pdf");
            }
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO gtPmSchedule(GtPmScheduleDTO req) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtPmSchedule" + File.separator + "gtPmSchedule.jasper";
        response = this.fillPmSchedule(compiledReportFilePath, req);
        return response;
    }

    public ReportResponseDTO fillPmSchedule(String compiledReportFilePath, GtPmScheduleDTO req) throws JRException {

        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(req.getDateCreatedTo());
        String dateFrom = df.format(req.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;

        //List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> businessUnitList = Arrays.asList(req.getBusinessUnit());
        List<String> childParentBuList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<PmScheduleListDTO> reportList = new ArrayList<>();
        List<PmScheduleDTO> scheduleGroups = gtReportsDAO.pmScheduleGroup(req, businessUnitList);
        Long totalCount = 0L;
        for (PmScheduleDTO grp : scheduleGroups) {
            PmScheduleListDTO tmp = new PmScheduleListDTO(grp.getLocation(), grp.getLocationDesc(), grp.getgType(), grp.getStockRoom());
            List<PmScheduleObjDTO> objList = gtReportsDAO.pmScheduleObj(req, businessUnitList, grp.getLocation(), grp.getgType(), grp.getStockRoom(), childParentBuList);
            Long subCount = 0L;
            for (PmScheduleObjDTO obj : objList) {
                subCount += obj.getCount();
            }
            totalCount += subCount;
            tmp.setSubCount(subCount);
            tmp.setPmScheduleObj(objList);
            reportList.add(tmp);
        }
        
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);  
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("reportHeader", "Preventive Maintenance Schedule");
        parameters.put("relationData", relationDataSource);
        parameters.put("dateRange", dateRange);
        parameters.put("totalCount", totalCount);
        if("P".equals(req.getReportSelection())){
            parameters.put("reportSelection", "Overdue");
        } else {
            parameters.put("reportSelection", "Date Scheduled");
        }
        if("E".equals(req.getReportOption())){
            parameters.put("reportOption", "Calibrated Externally");
        } else if("I".equals(req.getReportOption())){
            parameters.put("reportOption", "Calibrated Internally");
        } else {
            parameters.put("reportOption", "All Gages and Assets");
        }
        if("G".equals(req.getOrderBy())){
            parameters.put("orderBy", "Login Id");
        } else if("A".equals(req.getOrderBy())){
            parameters.put("orderBy", "Asset Number");
        } else {
            parameters.put("orderBy", "Date PM Due");
        }

        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if(req.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Preventive Maintenance Schedule.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Preventive Maintenance Schedule.xls");
            }

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO generateGtLabel(GtCalResultRequestDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String fileName;
        if("v2".equals(request.getLabelType())) {
            fileName = "gtLabel-0.5x1.5.jasper";
        } else {
            fileName = "gtLabel.jasper";
        }
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "gtLabel" + File.separator + fileName;
        response = this.fillGtLabel(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillGtLabel(String compiledReportFilePath, GtCalResultRequestDTO request) throws JRException {
        List<GtLabelDTO> labelContents = new ArrayList<>();
        GtCalRecord gtCalRecord = gtCalRecordDAO.getGtCalRecord(request.getBusinessUnit(), request.getGtsn());
        GtMaster gtMaster =  gtMasterDAO.getGtMaster(request.getBusinessUnit(), gtCalRecord.getToolNum());
        GtLabelDTO gtLabelDTO = new GtLabelDTO(gtMaster.getToolNum(), gtMaster.getPartNumber(), gtCalRecord.getCompleteDate(), gtCalRecord.getNextCalDate(), gtCalRecord.getCalPassFail(), gtCalRecord.getCertificateNum(), gtMaster.getToolNumDesc());
        labelContents.add(gtLabelDTO);
        JRBeanCollectionDataSource gtLabelDataSource = new JRBeanCollectionDataSource(labelContents);

        Map<String, Object> parameters = new HashMap<>();

        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtLabelDataSource);
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, gtCalRecord.getToolNum() + "_" + "GT_Label.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO downloadTransactionOutPdf(GtTransactionOutCvsDTO request) throws Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator
                + "gtTransactionOut" + File.separator + ("v7".equals(request.getLabelType()) ?  "gtTransactionOut.jasper" : "gtTransactionOut_V9.jasper");
        List<ReportRequestToWriteDTO> fileListToZip = new ArrayList<>();
        for(int i=0;i<request.getCvsList().size();i++) {
            GtTransactionOutCvsDTO singleRequest = new GtTransactionOutCvsDTO();
            copyProperties(request, singleRequest);
            singleRequest.setCvsList(request.getCvsList().subList(i, i+1));
            String fileName = request.getCvsList().get(i).getToolNum() + ".pdf";
            ReportRequestToWriteDTO fileResponse = new ReportRequestToWriteDTO();
            fileResponse.setReportResponse(this.fillTransactionOutPdf(compiledReportFilePath, singleRequest, fileName));
            fileListToZip.add(fileResponse);
        }
        if(fileListToZip.size() == 1) {
            response = fileListToZip.get(0).getReportResponse();
        } else if (fileListToZip.size() > 1){
            response = reportService.generateZipReport(fileListToZip, "TransactionOutReport", userInfo.getBusinessUnit(), false);
        }
        return response;
    }
    
    public ReportResponseDTO fillTransactionOutPdf(String compiledReportFilePath, GtTransactionOutCvsDTO request, String fileName) throws JRException {
        List<JasperPrint> printList = new ArrayList<>();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            for(GtTransactionOutCvsListDTO csv : request.getCvsList()) {
                Map<String, Object> parameters = new HashMap<>();
                parameters.put("toolNum", csv.getToolNum());
                if ("v7".equals(request.getLabelType())) {
                    parameters.put("locationCode", csv.getLocationCode());
                } else {
                    parameters.put("partNumber", csv.getPartNumber());
                }
                parameters.put("calDueDate", csv.getCalDueDate());
                parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);

                long start = System.currentTimeMillis();
                JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
                System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
                printList.add(jasperPrint);
            }
            ReportResponseDTO response = new ReportResponseDTO();
            if(isNullorEmpty(fileName)) {
                fileName = request.getToolNum() + ".pdf";
            }
            reportService.exportToPdf(printList, response, fileName);
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO generateInactiveToolsReport(GtInactiveToolsRequestDTO req) throws JRException, IOException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtInactiveTools" + File.separator + "gtInactiveTools.jasper";
        response = this.fillInactiveToolsReport(compiledReportFilePath, req);
        return response;
    }
    
    private ReportResponseDTO fillInactiveToolsReport(String compiledReportFilePath, GtInactiveToolsRequestDTO req) throws JRException, IOException { 
        List<GtInactiveToolsResponseDTO> inactiveTools = gtReportsDAO.getGtInactiveToolsList(req);
        JRBeanCollectionDataSource inactiveToolsDataSource = new JRBeanCollectionDataSource(inactiveTools);
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(req.getDateCreatedTo());
        String dateFrom = df.format(req.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("reportHeader", "Inactive Assets");
        parameters.put("dateRange", dateRange);
        parameters.put("gtInactiveToolsDataSource", inactiveToolsDataSource);
        if(req.isShowQuery()) {
            String sqlString = gtReportsDAO.getGtInactiveToolsQueryString(req);
            parameters.put("query", sqlString);
        }   
        
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if(req.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Inactive_Tools.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Inactive_Tools.pdf");
            }

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO generateGtOverdueAssetsReport(GtOverdueAssetsReportRequestDTO request) throws JRException, SQLException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtOverdueAssets" + File.separator;
        if("E".equals(request.getTransactionBy())){
            response = fillJasperforEmployeeTransaction(request, compiledReportFilePath + "gtOverdueAssetsReportForEmployeeTransaction.jasper");
        }
        else if("S".equals(request.getTransactionBy())){
            response = fillJasperforSupplierTransaction(request, compiledReportFilePath + "gtOverdueAssetsReportForSupplierTransaction.jasper");
        }
        return response;
    }
    
    public ReportResponseDTO fillJasperforEmployeeTransaction(GtOverdueAssetsReportRequestDTO request, String compiledReportFilePath) throws JRException, SQLException{
        ReportResponseDTO response = new ReportResponseDTO();
        List<GtOverdueAssetsEmployeeTransactionReportPrintDTO> gtOverdueAssetList = new ArrayList<>();
        Map<String, Object> parameters = new HashMap<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<String> businessUnits = Arrays.asList(request.getBusinessUnit());
        gtOverdueAssetList.addAll(gtReportsDAO.getOverDueAssetsForEmployeeTransaction(request, parameters, businessUnits));
        JRBeanCollectionDataSource gtOverdueAssetSource = new JRBeanCollectionDataSource(gtOverdueAssetList);
        parameters.put("reportHeader", "Overdue Assets");
        parameters.put("groupByName", "Employee");
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtOverdueAssetSource);
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            if(request.isIsReportTypePdf()) {
                reportService.exportToPdf(jasperPrint, response, "Overdue_Assets.pdf");
            }
            else {
                reportService.exportToExcel(jasperPrint, response, "Overdue_Assets.pdf");
            }
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO fillJasperforSupplierTransaction(GtOverdueAssetsReportRequestDTO request, String compiledReportFilePath) throws JRException, SQLException{
        ReportResponseDTO response = new ReportResponseDTO();
        List<GtOverdueAssetsSupplierTransactionReportPrintDTO> gtOverdueAssetList = new ArrayList<>();
        Map<String, Object> parameters = new HashMap<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<String> businessUnits = Arrays.asList(request.getBusinessUnit());
        gtOverdueAssetList.addAll(gtReportsDAO.getOverDueAssetsForSupplierTransaction(request, parameters, businessUnits));
        JRBeanCollectionDataSource gtOverdueAssetSource = new JRBeanCollectionDataSource(gtOverdueAssetList);
        parameters.put("reportHeader", "Overdue Assets");
        parameters.put("groupByName", "Supplier");
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtOverdueAssetSource);
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            if(request.isIsReportTypePdf()) {
                reportService.exportToPdf(jasperPrint, response, "Overdue_Assets.pdf");
            }
            else {
                reportService.exportToExcel(jasperPrint, response, "Overdue_Assets.pdf");
            }
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    public ReportResponseDTO generateCalibrationHistory(GtCalibrationHistoryRequestDTO req) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");

        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtCalibrationHistory" + File.separator + "gtCalibrationHistory.jasper";
        response = this.fillCalibrationHistory(compiledReportFilePath, req);

        return response;
    }
    
    public ReportResponseDTO fillCalibrationHistory(String compiledReportFilePath, GtCalibrationHistoryRequestDTO request) throws JRException {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        //businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GtCalibrationHistorySubReportDTO> gtCalHistSubReports = gtReportsDAO.getCalibrationHistoryReportData(request);
        JRBeanCollectionDataSource assetNumberGroupByDataSource = new JRBeanCollectionDataSource(gtCalHistSubReports);
        JRBeanCollectionDataSource groupByDataSource = new JRBeanCollectionDataSource(gtCalHistSubReports);
        
        int totalCount = 0;
        if(gtCalHistSubReports != null && gtCalHistSubReports.size() > 0) {
            for(GtCalibrationHistorySubReportDTO groupDTO : gtCalHistSubReports) {
                List<GtCalibrationHistorySubSubReportDTO> subGroupDTOs = groupDTO.getCalHistoryList();
                if(subGroupDTOs != null && subGroupDTOs.size() > 0) {
                    totalCount += subGroupDTOs.size();
                }
            }
        }
        
        Map<String, Object> parameters = new HashMap<>();

        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("M/d/yyyy");
        
        parameters.put("dateRange", simpleDateFormat.format(request.getDateCreatedFrom()) + " to "
                + simpleDateFormat.format(request.getDateCreatedTo()));
        parameters.put("reportHeader", "Calibration History");
        parameters.put("assetNumberGroupByDataSource", assetNumberGroupByDataSource);
        parameters.put("groupByDataSource", groupByDataSource);
        parameters.put("total", Long.valueOf(totalCount));
        parameters.put("groupByName", gtReportsDAO.findGroupByNameForCalibrationHistory(
                request.getGroupBy() != null ? request.getGroupBy() : ""));
        if("T".equals(request.getShowSql())) {
            parameters.put("sqlString", gtReportsDAO.getCalibrationHistoryReportSql(request));
            parameters.put("hasSqlString", true);            
        }else{
             parameters.put("hasSqlString", false); 
        }
        
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,  new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if(request.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Calibration History.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Calibration History.pdf");
            }

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO gtReprintReceipts(GtReprintReceiptsRequestDTO req) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        if (req.getTransaction().equals("T")) {
            String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "gtReprintReceipts" + File.separator + "gtReprintReceiptsByTransfer.jasper";
            response = this.fillReprintReceiptsByTransfer(compiledReportFilePath, req);
        } else {
            String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "gtReprintReceipts" + File.separator + "gtReprintReceiptsByEmployee.jasper";
            response = this.fillReprintReceiptsByEmployee(compiledReportFilePath, req);
        }
        return response;
    }

    public ReportResponseDTO fillReprintReceiptsByEmployee(String compiledReportFilePath, GtReprintReceiptsRequestDTO request) throws JRException {
        List<GtReprintReceiptsByEmployeeDTO> reportList = gtReportsDAO.getReprintReceiptsByEmployee(request.getToolNum(), request.getLoginId(),
                request.getGtype(), "O", request.getBusinessUnit());
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        for (GtReprintReceiptsByEmployeeDTO rep : reportList) {
            rep.setCommentContent(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), rep.getBusinessUnit(), rep.getToolUseOutMtsn()));
            rep.setCalDueDate(dateUtils.convertToBuTimeZone(rep.getCalDueDate(), buTimeZoneId));
            rep.setOutDate(dateUtils.convertToBuTimeZone(rep.getOutDate(), buTimeZoneId));
            rep.setDueDate(dateUtils.convertToBuTimeZone(rep.getDueDate(), buTimeZoneId));
        }
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("reportOption", "Gage and Asset");
        parameters.put("relationData", relationDataSource);
        if (request.getShowSqlQuery()) {
            parameters.put("sqlString", gtReportsDAO.getReprintReceiptsByEmployeeSql(request.getToolNum(), request.getLoginId(),
                    request.getGtype(), "O", request.getBusinessUnit()).toString());
        }
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if(request.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Reprint_Receipt_By_Transfer.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Reprint_Receipt_By_Transfer.pdf");
            }

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    public ReportResponseDTO fillReprintReceiptsByTransfer(String compiledReportFilePath, GtReprintReceiptsRequestDTO request) throws JRException {
        List<GtReprintReceiptsByTransferDTO> reportList = gtReportsDAO.getReprintReceiptsByTransfer(request.getToolNum(), request.getLoginId(),
                request.getGtype(), "O", request.getBusinessUnit());
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        for (GtReprintReceiptsByTransferDTO rep : reportList) {
            rep.setCommentContent(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), rep.getBusinessUnit(), rep.getTransUseOutMtsn()));
            rep.setCalDueDate(dateUtils.convertToBuTimeZone(rep.getCalDueDate(), buTimeZoneId));
            rep.setOutDate(dateUtils.convertToBuTimeZone(rep.getOutDate(), buTimeZoneId));
        }
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("reportOption", "Gage and Asset");
        parameters.put("relationData", relationDataSource);
        if (request.getShowSqlQuery()) {
            parameters.put("sqlString", gtReportsDAO.getReprintReceiptsByTransferSql(request.getToolNum(), request.getLoginId(),
                    request.getGtype(), "O", request.getBusinessUnit()).toString());
        }
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if(request.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Reprint_Receipt_By_Transfer.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Reprint_Receipt_By_Transfer.pdf");
            }

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    public ReportResponseDTO generateGtMasterReport(GtMasterReportRequestDTO request) throws JRException, FileNotFoundException, IOException, Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator
                + "WEB-INF" + File.separator + "reports" + File.separator
                + "gtMasterReport" + File.separator + "GtMasterReport.jasper";
        if(request.getToolNumList()== null || request.getToolNumList().isEmpty()) {
            throw new Throwable("No report to print");
        } else {
            List<String> toolNumList = request.getToolNumList();
            List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
            for (String toolNum : toolNumList) {
                GtMasterReportRequestDTO req = new GtMasterReportRequestDTO();
                copyProperties(request, req);
                req.setToolNum(toolNum);
                ReportResponseDTO responsePdf = this.fillGtMasterReport(compiledReportFilePath, req);
                ReportRequestToWriteDTO reportToWrite = new ReportRequestToWriteDTO();
                reportToWrite.setReportResponse(responsePdf);
                reportToWriteList.add(reportToWrite);
            }
            response = reportService.generateZipReport(reportToWriteList, "GtMasterReport", request.getBusinessUnit());
        }
        return response;
    }
    
    public ReportResponseDTO fillGtMasterReport(String compiledReportFilePath, GtMasterReportRequestDTO request) throws JRException, Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        GtMaster gtMaster = gtMasterDAO.getGtMaster(request.getBusinessUnit(), request.getToolNum(), null);
        if(gtMaster == null) {
            throw new Throwable("GtMaster not found for tool number: "+ request.getToolNum());
        }
        String businessUnit = gtMaster.getBusinessUnit();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GtType gtType = gtTypeDAO.getGtType(gtMaster.getGtype(), gtMaster.getBusinessUnit(), buList);
        
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("toolType", ((gtMaster.getGtype() != null) ? gtMaster.getGtype() : ""));
        parameters.put("toolTypeDesc", ((gtType != null && gtType.getGtypeDesc() != null) ? gtType.getGtypeDesc() : ""));
        
        GtStockRoom stockRoom = null;
        List<GtStockRoom> stockRoomlist = gtStockRoomDAO.duplicateStockRoomList(gtMaster.getStockRoom(), buList);
        if(!stockRoomlist.isEmpty() && stockRoomlist.size() > 1) {
            stockRoom = stockRoomlist.stream().filter( x -> x.getBusinessUnit().equals(request.getBusinessUnit())).findFirst().orElse(null);
        } else if (!stockRoomlist.isEmpty() && stockRoomlist.size() == 1) {
            stockRoom = stockRoomlist.get(0);
        }
        parameters.put("stockRoom", ((gtMaster.getStockRoom() != null) ? gtMaster.getStockRoom() : ""));
        parameters.put("StockRoomDesc", ((stockRoom != null && stockRoom.getStockRoomDesc() != null) ? stockRoom.getStockRoomDesc() : ""));
        if(stockRoom != null) {
            parameters.put("StockRoomDesc", stockRoom.getStockRoomDesc());
        }
        
        // Tool Number Identification Sub-Report
        List<GtMaster> identificationList = new ArrayList<>();

        gtMaster = timeZoneConvertService.convertTimeZoneGTMaster(gtMaster);
        identificationList.add(gtMaster);
        JRBeanCollectionDataSource identificationData = new JRBeanCollectionDataSource(identificationList);
        parameters.put("identificationData", identificationData);
        
        // Identification Comments
        String commentAttachments = getAttachmentFileNames(businessUnit, gtMaster.getAttachmentGrp());
        parameters.put("commentsMemo", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), businessUnit, gtMaster.getGtMasterMtsn()));
        parameters.put("commentAttachments", commentAttachments != null ? commentAttachments : "");
        parameters.put("showIdentAttachments", !isNullorEmpty(commentAttachments));

        List<GtTestStationReportResponseDTO> gtTestStationList = gageAndToolService.getGtTestStationList(request.getToolNum(), request.getBusinessUnit());
        if(gtTestStationList != null) {
            for(GtTestStationReportResponseDTO tst: gtTestStationList) {
                tst.setUseAsTstStation(gtMaster.getUseAsTstStation());
            }
        }
        List<GtStdUsedReportResponseDTO> gtStdUsedList = gageAndToolService.getGtStdToolsUsedList(request.getToolNum(), request.getBusinessUnit());
        JRBeanCollectionDataSource gtTestStationDataSource = new JRBeanCollectionDataSource(gtTestStationList);
        JRBeanCollectionDataSource gtStandardToolRelDataSource = new JRBeanCollectionDataSource(gtStdUsedList);
        parameters.put("testStationData", gtTestStationDataSource);
        parameters.put("showTestStation", (gtTestStationList != null) && (!gtTestStationList.isEmpty()));
        
        parameters.put("standardToolRelData", gtStandardToolRelDataSource);
        parameters.put("showStandardToolRel", (gtStdUsedList != null) && (!gtStdUsedList.isEmpty()));
        
        List<GtMaster> calibrationInspList = new ArrayList<>();
        calibrationInspList.add(gtMaster);
        JRBeanCollectionDataSource calibrationDataSource = new JRBeanCollectionDataSource(calibrationInspList);
        parameters.put("calibrationInspData", calibrationDataSource);
        
        //GT Preventive Maintenance Sub-Report
        GtPreventMaintenanceRequestDTO gtPreventRequestDTO = new GtPreventMaintenanceRequestDTO();
        gtPreventRequestDTO.setToolNum(request.getToolNum());
        List<GtPreventMaintenance> gtPreventMaintList = gtPreventMaintenanceDAO.getGtPreventMaintenance(buList, gtPreventRequestDTO);
        JRBeanCollectionDataSource gtPreventMaintDataSource = new JRBeanCollectionDataSource(gtPreventMaintList);
        parameters.put("showPreventMaintData", (gtPreventMaintList != null) && (!gtPreventMaintList.isEmpty()));
        parameters.put("preventMaintData", gtPreventMaintDataSource);

        // Asset Status
        List<GtMasterReportToolsStatusDTO> toolStatusList = gageAndToolService.getGtMasterToolsStatus(gtMaster);
        toolStatusList = toolStatusList != null ? toolStatusList : new ArrayList<>();
        parameters.put("AssetStatusData", new JRBeanCollectionDataSource(toolStatusList));
        parameters.put("displayCheckOutMemo", gtMaster.getTransOutDisplayMessage() != null ? gtMaster.getTransOutDisplayMessage() : "");
        
        //Asset Usage
        GtMasterUsageRequestDTO gtMasterUsageReqDTO = new GtMasterUsageRequestDTO();
        gtMasterUsageReqDTO.setToolNum(request.getToolNum());
        List<GtMasterUsage> gtToolUsageList = gtMasterUsageDAO.getGtMasterUsage(buList, gtMasterUsageReqDTO);
        JRBeanCollectionDataSource gtToolUsageDataSource = new JRBeanCollectionDataSource(gtToolUsageList);
        parameters.put("toolUsageData", gtToolUsageDataSource);
        List<GtMasterUsage> oneEmptyRecord = new ArrayList<>();
        oneEmptyRecord.add(new GtMasterUsage());
        parameters.put("OneEmptyRecord", oneEmptyRecord);
        
        //Tool Limitaiton Comments
        String toolLimitAttachments = getAttachmentFileNames(businessUnit, gtMaster.getToolLimitationAttachGrp());
        parameters.put("toolLimitationMemo", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), businessUnit, gtMaster.getToolLimitationMtsn()));
        parameters.put("toolLimitAttachments", toolLimitAttachments != null ? toolLimitAttachments : "");
        parameters.put("showToolLimitAttachments", !isNullorEmpty(toolLimitAttachments));

        parameters.put("showSqlQuery", Boolean.FALSE);
        parameters.put("sqlQuery", "");
        if(request.isShowSqlQueryOnReport()) {
            parameters.put("showSqlQuery", Boolean.TRUE);
            parameters.put("sqlQuery", GtReportsDAO.getSQLQueryForGtMasterReport());
        }
        
        //Property Record
        List<GtMaster> propertyRecordList = new ArrayList<>();
        propertyRecordList.add(gtMaster);
        parameters.put("propertyRecordData", new JRBeanCollectionDataSource(propertyRecordList));
        
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("GT Master Report filling time : " + (System.currentTimeMillis() - start));

            reportService.exportToPdf(jasperPrint, response, "GT_MASTER_" + request.getToolNum()+ ".pdf");

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO generateGtProcessReport(GtProcessReportRequestDTO request) throws  Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator
                + "WEB-INF" + File.separator + "reports" + File.separator
                + "gtProcessReport" + File.separator + "GtProcessReport.jasper";
        if ("listOfAllToolNumbers".equals(request.getReportOption())) {
            response = fillJasperReportForAllGtProcess(request);
        } else {
            if(request.getToolNumList()== null || request.getToolNumList().isEmpty()) {
                throw new Throwable("No report to print");
            } else {
                List<String> toolNumList = request.getToolNumList();
                List<Long> gtsnList = request.getGtsnList();
                List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
                for (int i = 0; i < toolNumList.size(); i++) {
                    GtProcessReportRequestDTO req = new GtProcessReportRequestDTO();
                    copyProperties(request, req);
                    req.setToolNum(toolNumList.get(i));
                    if (!isNull(gtsnList) && gtsnList.size() > i) {
                        req.setGtsn(gtsnList.get(i));
                    }
                    List <AttachmentRequestDTO> attachmentList = new ArrayList<>();
                    ReportResponseDTO responsePdf = this.fillGtProcessReport(compiledReportFilePath, req, attachmentList);
                    ReportRequestToWriteDTO reportToWrite = new ReportRequestToWriteDTO();
                    reportToWrite.setReportResponse(responsePdf);
                    if (request.isPrintRelatedAttachments() && !attachmentList.isEmpty()) {
                        reportToWrite.setAttachmentList(attachmentList);
                    }
                    reportToWriteList.add(reportToWrite);
                }
                response = reportService.generateZipReport(reportToWriteList, "GtProcessReport", request.getBusinessUnit());
            }
        }
        return response;
    }
    
    public ReportResponseDTO fillGtProcessReport(String compiledReportFilePath, GtProcessReportRequestDTO request, List <AttachmentRequestDTO> attachmentList) throws JRException, Throwable {
        List<String> businessUnits = new ArrayList<>(1);
        businessUnits.add(request.getBusinessUnit());
        ReportResponseDTO response = new ReportResponseDTO();
        List<GtProcessItemDTO> gtProcessReportData = new ArrayList<>();
        GtProcessItemDTO gtProcessItem = gtProcessDAO.getGtProcessItemForReport(request.getBusinessUnit(), request.getToolNum(), request.getGtsn());
        if(gtProcessItem == null) {
            throw new Throwable("GtProcess record not found for asset number: "+ request.getToolNum());
        }
        gtProcessReportData.add(gtProcessItem);
        
        List<GtProcessReportToolCriteriaDTO> gtToolCriteriaList = new ArrayList<>();
        List<gtToolCriteriaDTO> measurementList = new ArrayList<>();
        if (request.isIncludeInspectionCriteria()) {
            gtToolCriteriaList = request.isPreviewCriteria() ?
                    this.getGtPreviewCriteriaResults(request.getBusinessUnit(), request.getCalType(), gtProcessItem.getCommRefNum(), request.getToolNum(), request.getToolsType()) :
                    this.gtProcessCriteriaResults(businessUnits, gtProcessItem.getGtsn(), attachmentList);
            if("printAsCompletelist".equals(request.getMeasurements())) {
                for(GtProcessReportToolCriteriaDTO measurement : gtToolCriteriaList) {
                    if (measurement.getMeasureList() != null) {
                        measurementList.addAll(measurement.getMeasureList());
                    }
                }
            }

            for(GtProcessReportToolCriteriaDTO criteriaRecord: gtToolCriteriaList) {
                criteriaRecord.setInstructionContent(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), criteriaRecord.getBusinessUnit(), criteriaRecord.getInstructionMtsn()));
                criteriaRecord.setResultContent(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), criteriaRecord.getBusinessUnit(), criteriaRecord.getCalResultMtsn()));
            }
        }
        JRBeanCollectionDataSource gtToolCriteriaListResultData = new JRBeanCollectionDataSource(gtToolCriteriaList);
        JRBeanCollectionDataSource measurementListData = new JRBeanCollectionDataSource(measurementList);
        
        List <GtProcCalibResultsResponseDTO> gtProcCalibResultList = new ArrayList<>();
        List <GtPreventMaintenance> gtPmMaintenanceResultList = new ArrayList<>();
        List<StandardToolUsedObj> standardToolUsedList = new ArrayList<>();
        JRBeanCollectionDataSource standardToolUsedListData = null;
        if (!isNull(gtProcessItem.getGtsn())) {
            GtProcCalibPmResultsRequestDTO gtResultRequestDTO = new GtProcCalibPmResultsRequestDTO();
            gtResultRequestDTO.setGtsn(gtProcessItem.getGtsn());
            gtResultRequestDTO.setToolNum(request.getToolNum());
            gtResultRequestDTO.setBusinessUnit(request.getBusinessUnit());
            gtProcCalibResultList.add(gageAndToolService.getGtCalibrationRecord(gtResultRequestDTO, attachmentList, true));
            if ("P".equals(request.getCalType())) {
                gtPmMaintenanceResultList =  gtPreventMaintenanceDAO.getGtPreventMaintenance(request.getBusinessUnit(), gtProcessItem.getToolNum(), gtProcessItem.getGtsn());
            }
            StandardToolUsedResponseList standardToolUsedListResponse = gtCalStdUsedDAO.getGtStdToolUsed(request.getBusinessUnit(), gtProcessItem.getGtsn().longValue());
            if (!isNull(standardToolUsedListResponse) && !isNull(standardToolUsedListResponse.getStandardToolUsedList()) && standardToolUsedListResponse.getStandardToolUsedList().size() > 0) {
                standardToolUsedList = standardToolUsedListResponse.getStandardToolUsedList();
                standardToolUsedListData = new JRBeanCollectionDataSource(standardToolUsedList);
            }
        }
        else {
            gtProcCalibResultList.add(new GtProcCalibResultsResponseDTO());
        }
        JRBeanCollectionDataSource gtProcCalibResultData = new JRBeanCollectionDataSource(gtProcCalibResultList);
        JRBeanCollectionDataSource gtPmMaintenanceResultData = new JRBeanCollectionDataSource(gtPmMaintenanceResultList);

        Map<String, Object> parameters = new HashMap<>();
        String reportHeader = "GT Process Report";
        parameters.put("reportHeader", reportHeader);
        byte[] imageHeader = userInfo.getReportHeaderImage();
        if(imageHeader != null){
            InputStream companyLogoStream = new ByteArrayInputStream(imageHeader);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        else {
            parameters.put("companyLogo", null);
        }
        parameters.put("commentContent", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.GT.name(), request.getBusinessUnit(), gtProcessItem.getGtMasterMtsn()));
        parameters.put("includeCriteria", request.isIncludeInspectionCriteria());
        parameters.put("measurementDetailsWithCriteria", "printWithCriteria".equals(request.getMeasurements()));
        parameters.put("includeMeasurement", request.isIncludeDetailedMeasurement());
        parameters.put("sqlString", request.isShowSqlQueryOnReport()? gtProcessDAO.getGtProcessReportSql(true, !isNull(request.getGtsn())) : null );
        parameters.put("showGraphicHeader", request.isIncludeImageOnHeader());
        parameters.put("showResultBeforeCriteria", request.isPrintResGrpBoxBeforeInspectionCriteria());
        parameters.put("gtProcessResult", gtProcCalibResultData);
        parameters.put("gtToolCriteriaListResultData", gtToolCriteriaListResultData);
        parameters.put("gtPreventMaintRecords", gtPmMaintenanceResultData);
        parameters.put("calType", request.getCalType());
        parameters.put("standardToolUsedList", standardToolUsedListData);
        parameters.put("measurementListData", measurementListData);
        
        JRBeanCollectionDataSource gtProcessReportDataSource = new JRBeanCollectionDataSource(gtProcessReportData);
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtProcessReportDataSource);
            System.out.println("GT Process Report filling time : " + (System.currentTimeMillis() - start));

            reportService.exportToPdf(jasperPrint, response, "GT_PROCESS_" + (isNull(request.getGtsn()) ? request.getToolNum() : request.getGtsn())+ ".pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    private String getAttachmentFileNames(String businessUnit, Long attachmentGr) throws Exception {
        if(attachmentGr == 0L) {
            return null;
        }
        List<ReceivingInspectionAttachmentReportDTO> attachments = fillAttachments(businessUnit, attachmentGr, "GT");
        if(attachments != null) {
            return String.join("   ",
                    attachments.stream()
                            .map(ReceivingInspectionAttachmentReportDTO::getFilename)
                            .collect(Collectors.toList())
            );
        }
        return null;
    }
    
    private List<ReceivingInspectionAttachmentReportDTO> fillAttachments(String businessUnit, Long attachmentGr, String moduleType)throws Exception {
        List<ReceivingInspectionAttachmentReportDTO> response =  new ArrayList<>();
        List<String> fileNameList = reportService.getAttachmentFileNameList(attachmentGr, businessUnit, "A", moduleType);
        if(fileNameList != null) {
            for(String fileName: fileNameList) {
                ReceivingInspectionAttachmentReportDTO record = new ReceivingInspectionAttachmentReportDTO();
                record.setBusinessUnit(businessUnit);
                record.setFilename(fileName);
                response.add(record);
            }
        }
        
        return response;
    }
    
    public ReportResponseDTO generateGtRRAnalysisReport(GtRRAnalysisReportRequestDTO request) throws JRException, FileNotFoundException, IOException, Throwable {
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator
                + "WEB-INF" + File.separator + "reports" + File.separator
                + "gtRRReport" + File.separator + "GtRRReport.jasper";

        return this.fillGtRRAnalysisReport(compiledReportFilePath, request);
    }

    public ReportResponseDTO fillGtRRAnalysisReport(String compiledReportFilePath, GtRRAnalysisReportRequestDTO request) throws JRException, Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        List<GageRRAnalysisObj> headerResponse = gtRrHeaderDAO.getGageRRAnalysisObjBySessionNumber(request.getGtrrsn(), request.getBusinessUnit());

        if (headerResponse == null || headerResponse.isEmpty()) {
            throw new Throwable("GT RR Header record not found for session number: "+ request.getGtrrsn());
        }
        
        Map<String, Object> parameters = new HashMap<>();
        List<GtRrDetail> gtRrDetailList = gtRrHeaderDAO.getRRDetail(request.getGtrrsn(), request.getBusinessUnit());
        adjustGtRRDetailsList(gtRrDetailList);
        
        List<GtRrResults> gtRrResultList = gtRrHeaderDAO.getRRResults(request.getGtrrsn(), request.getBusinessUnit());
        if(gtRrResultList == null) {
            gtRrResultList = new ArrayList<>();
        }
        adjustGtRrResultList(gtRrResultList);
        
        List<GtRRReportTableChartDTO> tableChartData = new ArrayList<>();
        for(int i=1;i<=3;i++) {
            final long index = i;
            tableChartData.add(getChartTableDataForSessionSn(index,
                    gtRrDetailList.get(i-1),
                    gtRrResultList.stream()
                            .filter(result -> result.getSessionSn() == index)
                            .collect(Collectors.toList()),
                    headerResponse.get(0)
                    ));
        }
        
        parameters.put("tableChartsData", new JRBeanCollectionDataSource(tableChartData));
        
        List<GtRRReportTableChartDTO> oneEmptyRecord = new ArrayList<>();
        oneEmptyRecord.add(new GtRRReportTableChartDTO());
        parameters.put("OneEmptyRecord", oneEmptyRecord);
        if(request.isShowSqlQueryOnReport()) {
            parameters.put("showSqlQuery", Boolean.TRUE);
            parameters.put("sqlQuery", GtReportsDAO.getSQLQueryForGtRRAnalysis());
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager
                .fillReport(compiledReportFilePath,
                         parameters,
                         new JRBeanCollectionDataSource(headerResponse));
        System.out.println("GT RR Analysis Report filling time : " + (System.currentTimeMillis() - start));

        reportService.exportToPdf(jasperPrint, response, "GT_RR_Analysis_" + request.getGtrrsn() + ".pdf");

        return response;
    }
    
    private GtRRReportTableChartDTO getChartTableDataForSessionSn(long sessionSn,
            GtRrDetail gtRrDetail, List<GtRrResults> gtRrResultList, GageRRAnalysisObj gtRrHeader) {
        GtRRReportTableChartDTO tableChartData = new GtRRReportTableChartDTO();

        copyProperties(gtRrDetail, tableChartData);
        tableChartData.setAppraiser(String.valueOf((char)('A' + sessionSn - 1)));
        
        GtRRReportTableDTO avgTableRow = new GtRRReportTableDTO();
        GtRRReportTableDTO rangeTableRow = new GtRRReportTableDTO();
        
        tableChartData.setTableData(populateGtRRReportTableData(gtRrDetail, gtRrResultList,
                avgTableRow, rangeTableRow));
        
        tableChartData.setAverageData(populateGtRRReportChartData(avgTableRow, gtRrHeader.getXucl(),
                gtRrHeader.getXlcl(), gtRrHeader.getXbarbar()));
        
        tableChartData.setRangeData(populateGtRRReportChartData(rangeTableRow, gtRrHeader.getRucl(),
                gtRrHeader.getRlcl(), gtRrHeader.getRbarbar()));
        
        return tableChartData;
    }
    
    private void adjustGtRRDetailsList(List<GtRrDetail> gtRrDetailList) {
        List<Long> sessionFromDetailList = new ArrayList<>();
        if(gtRrDetailList != null && !gtRrDetailList.isEmpty()) {
            sessionFromDetailList = gtRrDetailList.stream()
                    .map(detail -> (Long) detail.getSessionSn())
                    .collect(Collectors.toList());
        }
        
        for(long i=1; i<=3; i++) {
            if(!sessionFromDetailList.contains((Long) i)) {
                GtRrDetail newGtRrDetail =new GtRrDetail();
                newGtRrDetail.setSessionSn(i);
                gtRrDetailList.add(newGtRrDetail);
            }
        }
        
        Collections.sort(gtRrDetailList, (Comparator<GtRrDetail>) (GtRrDetail a, GtRrDetail b) -> {
            return (a.getSessionSn() < b.getSessionSn()) ? -1: 1 ;
        });
    }
    
    private void adjustGtRrResultList(List<GtRrResults> gtRrResultList) {
        for(long i=1; i<=3; i++) {
            adjustGtRrResultListForSessionSn(gtRrResultList, i);
        }
        Collections.sort(gtRrResultList, (Comparator<GtRrResults>) (GtRrResults a, GtRrResults b) -> {
            if(a.getSessionSn() == b.getSessionSn()) {
                return (a.getTrialNumber() < b.getTrialNumber()) ? -1: 1;
            }
            return (a.getSessionSn() < b.getSessionSn()) ? -1: 1;
        });
    }
    
    private void adjustGtRrResultListForSessionSn(List<GtRrResults> mainGtRrResultList, long sessionSn) {
        List<GtRrResults> gtRrResultList = new ArrayList<>();
        if(mainGtRrResultList != null) {
            gtRrResultList = mainGtRrResultList
                    .stream()
                    .filter(result -> result.getSessionSn() == sessionSn)
                    .collect(Collectors.toList());
        }
        List<Long> trialFromResultList = gtRrResultList.stream()
                .map(result -> (Long) result.getTrialNumber())
                .collect(Collectors.toList());
        
        for(long i=1; i<=3; i++) {
            if(!trialFromResultList.contains((Long) i)) {
                GtRrResults newGtRrResult =new GtRrResults();
                newGtRrResult.setSessionSn(sessionSn);
                newGtRrResult.setTrialNumber(i);
                mainGtRrResultList.add(newGtRrResult);
            }
        }
    }
    
    private List<GtRRReportTableDTO> populateGtRRReportTableData(GtRrDetail gtRrDetail, 
            List<GtRrResults> gtRrResultList, GtRRReportTableDTO avgTableRow,
            GtRRReportTableDTO rangeTableRow) {
        List<GtRRReportTableDTO> tableData =  new ArrayList<>();
        for(GtRrResults result: gtRrResultList) {
            GtRRReportTableDTO tableRow = new GtRRReportTableDTO();
            copyProperties(result, tableRow);
            tableRow.setName("Trial "+ result.getTrialNumber());
            tableData.add(tableRow);
        }
        
        avgTableRow.setName("Average");
        avgTableRow.setShowXbar(false);
        avgTableRow.setTest1(gtRrDetail.getAvg1());
        avgTableRow.setTest2(gtRrDetail.getAvg2());
        avgTableRow.setTest3(gtRrDetail.getAvg3());
        avgTableRow.setTest4(gtRrDetail.getAvg4());
        avgTableRow.setTest5(gtRrDetail.getAvg5());
        avgTableRow.setTest6(gtRrDetail.getAvg6());
        avgTableRow.setTest7(gtRrDetail.getAvg7());
        avgTableRow.setTest8(gtRrDetail.getAvg8());
        avgTableRow.setTest9(gtRrDetail.getAvg9());
        avgTableRow.setTest10(gtRrDetail.getAvg10());
        tableData.add(avgTableRow);
        
        rangeTableRow.setName("Range");
        rangeTableRow.setShowXbar(false);
        rangeTableRow.setTest1(gtRrDetail.getRange1());
        rangeTableRow.setTest2(gtRrDetail.getRange2());
        rangeTableRow.setTest3(gtRrDetail.getRange3());
        rangeTableRow.setTest4(gtRrDetail.getRange4());
        rangeTableRow.setTest5(gtRrDetail.getRange5());
        rangeTableRow.setTest6(gtRrDetail.getRange6());
        rangeTableRow.setTest7(gtRrDetail.getRange7());
        rangeTableRow.setTest8(gtRrDetail.getRange8());
        rangeTableRow.setTest9(gtRrDetail.getRange9());
        rangeTableRow.setTest10(gtRrDetail.getRange10());
        tableData.add(rangeTableRow);
        
        return tableData;
    }
    
    private List<GtRRReportXYChartDTO> populateGtRRReportChartData(GtRRReportTableDTO xbarData,
            BigDecimal ucl, BigDecimal lcl, BigDecimal xbarbar) {
        List<GtRRReportXYChartDTO> points = new ArrayList<>();
        
        addPointsToXYChartDTOList(points, 1, 10, ucl,
                GT_RR_APPRAISER_CHART_SERIES_TYPE.UCL.getValue());
        addPointsToXYChartDTOList(points, 1, 10, lcl,
                GT_RR_APPRAISER_CHART_SERIES_TYPE.LCL.getValue());
        addPointsToXYChartDTOList(points, 1, 10, xbarbar,
                GT_RR_APPRAISER_CHART_SERIES_TYPE.XBARBAR.getValue());
        
        for(int i=1;i<=10;i++) {
            GtRRReportXYChartDTO point = new GtRRReportXYChartDTO();
            point.setSeries(GT_RR_APPRAISER_CHART_SERIES_TYPE.XBAR.getValue());
            point.setTestNo(i);
            BigDecimal value = xbarData.getTestValueByIndex(i);
            point.setValue(value == null ? null :value.doubleValue());
            if(value != null) {
                points.add(point);
            }
        }
        
        return points;
    }
    
    private void addPointsToXYChartDTOList(List<GtRRReportXYChartDTO> points, int start, int end,
            BigDecimal value, String series) {
        for(int i=start; i<=end; i++) {
            GtRRReportXYChartDTO point = new GtRRReportXYChartDTO();
            point.setSeries(series);
            point.setTestNo(i);
            point.setValue(value == null ? 0.0 :value.doubleValue());
            points.add(point);
        }
    }
    
    public ReportResponseDTO fillJasperReportForAllGtProcess(GtProcessReportRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {
        List<GtCalRecord> gtCalRecords = gtProcessDAO.getGtCalRecordList(request.getToolNumList(), request.getGtsnList(), request.getBusinessUnit());

        /* Convert List to JRBeanCollectionDataSource */
        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(gtCalRecords);

        /* Map to hold Jasper report Parameters */
        Map<String, Object> parameters = new HashMap<String, Object>();
        parameters.put("ItemDataSource", itemsJRBean);

        if (request.isShowSqlQueryOnReport()) {
            parameters.put("sqlQuery", GtReportsDAO.getSqlQueryStringForAllGtProcessListReport());
        }
        else {
            parameters.put("sqlQuery", null);
        }

        /* Using compiled version(.jasper) of Jasper report to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "gtProcessReport" + File.separator + "GtProcessListReport.jasper";
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "GT Process Listing Report For All GT.pdf"); //TODO

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private List<GtProcessReportToolCriteriaDTO> gtProcessCriteriaResults(List<String> businessUnits, Long gtsn, List <AttachmentRequestDTO> attachmentList) throws Exception{
        List<gtToolCriteriaDTO> critList = null;
        List<GtProcessReportToolCriteriaDTO> gtProcessReportToolCriteriaList = new ArrayList<>();

        if (!isNull(gtsn)) {
            critList = commonCodeMaintService.transformToolCriteriaResults(businessUnits, gtsn, true);
            gtProcessReportToolCriteriaList = prepareCriteriaDtoForReport(critList, businessUnits, attachmentList);
        }
        return gtProcessReportToolCriteriaList;
    }
    
    public ReportResponseDTO generateGtPmHistoryReport(GtPmHistoryReportRequestDTO request) throws JRException, IOException, SQLException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtPmHistory" + File.separator;
        compiledReportFilePath += request.getGroupBy().contains("Date") ? "gtPMHistoryForDateGroupBy.jasper" : "gtPMHistoryForNotDateGroupBy.jasper";
        response = this.fillPmHistoryReport(compiledReportFilePath, request);
        return response;
    }
    
    private ReportResponseDTO fillPmHistoryReport(String compiledReportFilePath, GtPmHistoryReportRequestDTO request) throws JRException, IOException, SQLException { 
        Map<String, Object> parameters = new HashMap<>();
        JRBeanCollectionDataSource pmHistoryDataSource = null;
        if(request.getGroupBy().contains("Date")){
            List<GtPmHistoryGroupByDateResponseDTO> pmHistoryList = new ArrayList<>();
            pmHistoryList.add(gtReportsDAO.getGtPmHistoryWithDateGroupByList(request, parameters));
            pmHistoryDataSource = new JRBeanCollectionDataSource(pmHistoryList);
        }
        else{
            List<GtPmHistoryNotGroupByDateResponseDTO> pmHistoryList = new ArrayList<>();
            pmHistoryList.add(gtReportsDAO.getGtPmHistoryWithoutDateGroupByList(request, parameters));
            pmHistoryDataSource = new JRBeanCollectionDataSource(pmHistoryList);
        }
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getMaintenanceDateTo());
        String dateFrom = df.format(request.getMaintenanceDateFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        parameters.put("reportHeader", "Preventive Maintenance History");
        parameters.put("dateRange", dateRange);
        parameters.put("gtPmHistorySource", pmHistoryDataSource);
        parameters.put("groupByName", request.getGroupBy());
        
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if(request.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "PM_History.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "PM_History.pdf");
            }

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
    
    public ReportResponseDTO gennerateGtToolCurrentlyInUseReport(GtToolCurrentlyInUseReportRequestDTO req) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");

        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtToolCurrentlyInUse" + File.separator + "gtToolCurrentlyInUse.jasper";
        response = this.fillToolCurrentlyInUseReport(compiledReportFilePath, req);

        return response;
    }
    
    public ReportResponseDTO fillToolCurrentlyInUseReport(String compiledReportFilePath, GtToolCurrentlyInUseReportRequestDTO request) throws JRException {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<ToolCurrentlyInUseSubReportDTO> gtToolCurrentlyInUseSubReportData = gtReportsDAO.getToolCurrentlyInUseReportData(request, businessUnits);
        JRBeanCollectionDataSource toolTypeGroupByDataSource = new JRBeanCollectionDataSource(gtToolCurrentlyInUseSubReportData);
        
        Map<String, Object> parameters = new HashMap<>();

        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("M/d/yyyy");
        
        parameters.put("dateRange", simpleDateFormat.format(request.getDateTakenFrom()) + " to "
                + simpleDateFormat.format(request.getDateTakenTo()));
        parameters.put("reportHeader", "Assets Currently In Use");
        parameters.put("toolTypeGroupByDataSource", toolTypeGroupByDataSource);
        String sqlString = "";
        String transaction = "";
        if("T".equals(request.getTransaction())) {
            sqlString = gtReportsDAO.getToolCurrentlyInUseTransferSql(request);
            transaction = "Transfer";
        } else if("S".equals(request.getTransaction())) {
            sqlString = gtReportsDAO.getToolCurrentlyInUseSupplierSql(request);
            transaction = "Supplier";
        } else if("E".equals(request.getTransaction())) {
            sqlString= gtReportsDAO.getToolCurrentlyInUseEmployeeSqlString(request);
            transaction = "Employee";
        }
        parameters.put("transaction", transaction);
        parameters.put("reportOption", "Gage And Asset");
        if("T".equals(request.getShowQuery())) {
            parameters.put("sqlString",sqlString);
            parameters.put("hasSqlString", true);            
        }else{
             parameters.put("sqlString", "");
             parameters.put("hasSqlString", false); 
        }
        
        long start = System.currentTimeMillis();
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,  new JREmptyDataSource());
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();

            if (request.isIsReportTypePDF()) {
                reportService.exportToPdf(jasperPrint, response, "Assets_Currently_In_Use.pdf");
            } else {
                reportService.exportToExcel(jasperPrint, response, "Assets_Currently_In_Use.pdf");
            }

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private List<GtProcessReportToolCriteriaDTO> prepareCriteriaDtoForReport (List<gtToolCriteriaDTO> critList, List<String> businessUnits, List <AttachmentRequestDTO> attachmentList) {
        List<GtProcessReportToolCriteriaDTO> gtProcessReportToolCriteriaList = new ArrayList<>();
        Map<String, GtProcessReportToolCriteriaDTO> gtCalResultPkMap = new HashMap<>();
        Map<String, GOperationStatus> operationStatusMap = new HashMap<>();
        for(gtToolCriteriaDTO criteria : critList) {
            if(!isNullorEmpty(criteria.getOperationStatus())) {
                GOperationStatus operationStatus = null;
                if(!operationStatusMap.containsKey(criteria.getOperationStatus())) {
                    operationStatus = operationStatusDAO.getCriteriaStatus(criteria.getOperationStatus(), businessUnits);
                    operationStatusMap.put(criteria.getOperationStatus(), operationStatus);
                } else {
                    operationStatus = operationStatusMap.get(criteria.getOperationStatus());
                }
                if(!isNull(operationStatus) && "T".equals(operationStatus.getExcludeCriteriaReportsGt())) {
                    // exclude this criteria from printing
                    continue;
                }
            }

            String critCode =  criteria.getCritCode();
            if(gtCalResultPkMap.containsKey(critCode)) {
                gtCalResultPkMap.get(critCode).addMeasure(criteria);
            } else {
                GtProcessReportToolCriteriaDTO gtProcessReportTool = new GtProcessReportToolCriteriaDTO();
                copyProperties(criteria, gtProcessReportTool);
                gtProcessReportTool.addMeasure(criteria);
                gtProcessReportToolCriteriaList.add(gtProcessReportTool);
                gtCalResultPkMap.put(critCode, gtProcessReportTool);
            }
            if(!isNull(criteria.getInstAttachmentGrp()) && criteria.getInstAttachmentGrp() > 0 && !isNull(attachmentList)) {
                AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                atReq.setAttachmentGrp(criteria.getInstAttachmentGrp());
                atReq.setModuleType("GT");
                attachmentList.add(atReq);
            }
            if(!isNull(criteria.getResultAttachmentGrp()) && criteria.getResultAttachmentGrp() > 0 && !isNull(attachmentList)) {
                AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                atReq.setAttachmentGrp(criteria.getResultAttachmentGrp());
                atReq.setModuleType("GT");
                attachmentList.add(atReq);
            }
        }
        return gtProcessReportToolCriteriaList;
    }

    private List<GtProcessReportToolCriteriaDTO> getGtPreviewCriteriaResults(String businessUnit, String calType,
                                                                             String commRefNum, String toolNum, String toolsType) throws Exception{
        List<String> businessUnits = new ArrayList<>(1);
        businessUnits.add(businessUnit);
        List<gtToolCriteriaDTO> critList = new ArrayList<>();
        List<GtProcessReportToolCriteriaDTO> gtProcessReportToolCriteriaList = new ArrayList<>();
        GtPreviewCritRequestDTO gtPreviewCritRequestDTO = new GtPreviewCritRequestDTO();
        gtPreviewCritRequestDTO.setBusinessUnit(businessUnit);
        gtPreviewCritRequestDTO.setCalType(calType);
        gtPreviewCritRequestDTO.setCommRefNum(commRefNum);
        gtPreviewCritRequestDTO.setToolNum(toolNum);
        gtPreviewCritRequestDTO.setToolsType(toolsType);
        GtPreviewCritResponseDTO gtPreviewCritResponse = gageAndToolService.getGtPreviewCrit(gtPreviewCritRequestDTO);
        if (!isNull(gtPreviewCritResponse)) {
            for(GtCriteriaDTO gtCriteria: gtPreviewCritResponse.getGtPreviewCriteria()) {
                gtToolCriteriaDTO gtToolCriteria = new gtToolCriteriaDTO();
                copyProperties(gtCriteria, gtToolCriteria);
                gtToolCriteria.setInstructionMtsn(gtCriteria.getInstMtsn());
                critList.add(gtToolCriteria);
            }
            gtProcessReportToolCriteriaList = this.prepareCriteriaDtoForReport(critList, businessUnits, null);
        }
        return gtProcessReportToolCriteriaList;
    }

    private String getReportFrequeny(Long frequency, String frequencyType){
        return (frequency != null) ? (frequency.toString()+ " " + frequencyType) : frequencyType;
    }

    public ReportResponseDTO reorderPointReport(GtReorderPointReportDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "gtReorderPoint" + File.separator + "gtReorderPoint.jasper";
        response = fillReorderPointReport(compiledReportFilePath, request);
        return response;
    }

    private ReportResponseDTO fillReorderPointReport(String compiledReportFilePath, GtReorderPointReportDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GtReorderPointReportDTO> reorderPointList = gtReportsDAO.getReorderPointList(
                request.getItemNumber(),
                request.getGtype(),
                request.getStockRoom(),
                businessUnitList
        );
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("reportHeader", "Reorder Point");
        parameters.put("toolType", request.getGtype());
        parameters.put("stockRoom", request.getStockRoom());
        JRBeanCollectionDataSource reorderPointListBean = new JRBeanCollectionDataSource(
                Arrays.asList(new GtReorderPointSubReportDTO(reorderPointList))
        );
        parameters.put("reorderPoint", reorderPointListBean);
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            reportService.exportToPdf(jasperPrint, response, "Reorder_Point.pdf");
            return response;
        } finally {
            virtualizer.cleanup();
        }
    }
}
