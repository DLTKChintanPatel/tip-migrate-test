// LINT_TAG 991CE56A86D603F74E60EFEA337384090A8196220211E5425DCF0C8119A61FEB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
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
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleListDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.CertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GageRRAnalysisObj;
import com.tiptech.tipqadatamodel.dto.GtCalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtLabelDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterUsageRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtPreventMaintenanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcCalibResultsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessItemDTO;
import com.tiptech.tipqadatamodel.dto.GtProcessReportToolCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.GtStdUsedReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtTestStationReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsListDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleListDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionAttachmentReportDTO;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedObj;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedResponseList;
import com.tiptech.tipqadatamodel.dto.gtToolCriteriaDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GtCalResultRequestDTO;
import com.tiptech.tipqaservices.dto.GtMasterReportRequestDTO;
import com.tiptech.tipqaservices.dto.GtMasterReportToolsStatusDTO;
import com.tiptech.tipqaservices.dto.GtProcCalibPmResultsRequestDTO;
import com.tiptech.tipqaservices.dto.GtProcessReportRequestDTO;
import com.tiptech.tipqaservices.dto.GtRRAnalysisReportRequestDTO;
import com.tiptech.tipqaservices.dto.GtRRReportTableChartDTO;
import com.tiptech.tipqaservices.dto.GtRRReportTableDTO;
import com.tiptech.tipqaservices.dto.GtRRReportXYChartDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.enums.ReportEnums.GT_RR_APPRAISER_CHART_SERIES_TYPE;
import edu.emory.mathcs.backport.java.util.Collections;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;
import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.io.FileUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
    private MemoService memoService;
    
    @Autowired
    private GtRrHeaderDAO gtRrHeaderDAO;

    @Autowired
    private GtPreventMaintenanceDAO gtPreventMaintenanceDAO;
    
    @Autowired
    private GtMasterUsageDAO gtMasterUsageDAO;
    

    @Autowired AttachmentsService attachmentService;


    @Autowired
    private GOperationStatusDAO operationStatusDAO;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;
    
    @Autowired
    private GtCalStdUsedDAO gtCalStdUsedDAO;
    
    @Autowired
    private AttachmentsDAO attachmentsDAO;

    public ReportResponseDTO generateCalibrationSchedule(GtCalibrationScheduleDTO req) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtCalibrationSchedule" + File.separator + "gtCalibrationSchedule.jasper";
        response = this.fillCalibrationSchedule(compiledReportFilePath, req);
        return response;
    }
    
    public ReportResponseDTO fillCalibrationSchedule(String compiledReportFilePath, GtCalibrationScheduleDTO req) throws JRException { 
        
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(req.getDateCreatedTo());
        String dateFrom = df.format(req.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<CalibrationScheduleListDTO> reportList = new ArrayList<>();
        List<CalibrationScheduleDTO> scheduleGroups = gtReportsDAO.calibrationScheduleGroup(req, businessUnitList);
        Long totalCount = 0L;
        for(CalibrationScheduleDTO grp : scheduleGroups){
            CalibrationScheduleListDTO tmp = new CalibrationScheduleListDTO(grp.getGroupBy(), grp.getGroupByDesc(), grp.getgType(), grp.getStockRoom());
            if("T".equals(req.getGroupBy())){
                tmp.setGroupType("Technician");
            } else {
                tmp.setGroupType("Stock Room Location");
            }
            List<CalibrationScheduleObjDTO> objList = gtReportsDAO.calibrationScheduleObj(req, businessUnitList, grp.getGroupBy(), grp.getgType(), grp.getStockRoom());
            for(CalibrationScheduleObjDTO obj : objList) {
                totalCount = totalCount + obj.getCount();
            }

            tmp.setSubCount(totalCount);
            tmp.setCalibrationScheduleObj(objList);
            reportList.add(tmp);
        }
        
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);  
        Map parameters = new HashMap();
        parameters.put("reportHeader", "Calibration Schedule");
        parameters.put("relationData", relationDataSource);
        parameters.put("dateRange", dateRange);
        parameters.put("totalCount", totalCount);
        if("P".equals(req.getReportSelection())){
            parameters.put("reportSelection", "PM Schedule Overdue");
        } else {
            parameters.put("reportSelection", "Date Scheduled");
        }
        if("E".equals(req.getReportOption())){
            parameters.put("reportOption", "GT Calibrated Ext");
        } else if("I".equals(req.getReportOption())){
            parameters.put("reportOption", "GT Calibrated Int");
        } else {
            parameters.put("reportOption", "PM All Gages Tools");
        }
        if("G".equals(req.getOrderBy())){
            parameters.put("orderBy", "GT Login Id");
        } else if("A".equals(req.getOrderBy())){
            parameters.put("orderBy", "Asset Number");
        } else {
            parameters.put("orderBy", "Date Calibration Due");
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Calibration Schedule.pdf");
        return response;
    }
    
    public ReportResponseDTO generateCertificationLetter(GtCertificationLetterDTO req) throws JRException, IOException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"gtCertificationLetter" + File.separator + "gtCertificationLetter.jasper";
        response = this.fillCertificationLetter(compiledReportFilePath, req);
        return response;
    }
    
    public ReportResponseDTO fillCertificationLetter(String compiledReportFilePath, GtCertificationLetterDTO req) throws JRException, IOException { 
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> simpleBuList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        CertificationLetterDTO gtsnRecord = gtReportsDAO.certificationLetter(req, businessUnitList);      
        Map parameters = new HashMap();
        parameters.put("reportHeader", "Certificate Of Calibration");
        parameters.put("serialNumber", gtsnRecord.getManufacturerSn());
        parameters.put("toolNum", gtsnRecord.getToolNum());
        parameters.put("toolDesc", gtsnRecord.getToolNumDesc());
        parameters.put("modelNumber", gtsnRecord.getModelNum());
        parameters.put("manufacturer", gtsnRecord.getManufacturer());
        //Currently do not know where this should be populated from spoke with jmw and he was also unclear
        //parameters.put("drawingNumber", gtsnRecord.get());
        parameters.put("poNumber", gtsnRecord.getPoNumber());
        parameters.put("performedBy", gtsnRecord.getLoginId());
        parameters.put("calibrationDate", gtsnRecord.getCompleteDate());
        parameters.put("calibrationResult", gtsnRecord.getCalPassFail());
        parameters.put("certNumber", gtsnRecord.getGtsn());
        parameters.put("gType", gtsnRecord.getgType());
        parameters.put("unitOfMeasure", gtsnRecord.getUnitOfMeasure());
        parameters.put("procedureUsed", gtsnRecord.getCommRefNum());
        parameters.put("temperature", gtsnRecord.getTempature());
        parameters.put("humidity", gtsnRecord.getHumidity());
        parameters.put("calibratedWithAdjustments", gtsnRecord.getCalAdjReq());
        byte dearr[] = userInfo.getReportHeaderImage();
        if(dearr != null && req.isShowImage()){
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        if(!isNull(gtsnRecord)){
            List<gtToolCriteriaDTO> resultList = gtToolCriteriaDAO.getGtToolCriteriaList(businessUnitList, req.getGtsn());
            for(gtToolCriteriaDTO crit : resultList){
                //get Common or Specific Criteria
                if(("C").equals(crit.getCritType())){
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
        }
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Certificate Of Calibration.pdf");
        return response;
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
        
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<PmScheduleListDTO> reportList = new ArrayList<>();
        List<PmScheduleDTO> scheduleGroups = gtReportsDAO.pmScheduleGroup(req, businessUnitList);
        Long totalCount = 0L;
        for(PmScheduleDTO grp : scheduleGroups){
            PmScheduleListDTO tmp = new PmScheduleListDTO(grp.getLocation(), grp.getLocationDesc(), grp.getgType(), grp.getStockRoom());
            List<PmScheduleObjDTO> objList = gtReportsDAO.pmScheduleObj(req, businessUnitList, grp.getLocation(), grp.getgType(), grp.getStockRoom());
            for(PmScheduleObjDTO obj : objList) {
                totalCount = totalCount + obj.getCount();
            }
            tmp.setSubCount(totalCount);
            tmp.setPmScheduleObj(objList);
            reportList.add(tmp);
        }
        
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);  
        Map parameters = new HashMap();
        parameters.put("reportHeader", "Preventive Maintenance Schedule");
        parameters.put("relationData", relationDataSource);
        parameters.put("dateRange", dateRange);
        parameters.put("totalCount", totalCount);
        if("P".equals(req.getReportSelection())){
            parameters.put("reportSelection", "PM Schedule Overdue");
        } else {
            parameters.put("reportSelection", "Date Scheduled");
        }
        if("E".equals(req.getReportOption())){
            parameters.put("reportOption", "GT Calibrated Ext");
        } else if("I".equals(req.getReportOption())){
            parameters.put("reportOption", "GT Calibrated Int");
        } else {
            parameters.put("reportOption", "PM All Gages Tools");
        }
        if("G".equals(req.getOrderBy())){
            parameters.put("orderBy", "GT Login Id");
        } else if("A".equals(req.getOrderBy())){
            parameters.put("orderBy", "Asset Number");
        } else {
            parameters.put("orderBy", "Date Calibration Due");
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Preventive Maintenance Schedule.pdf");
        return response;
    }
    
    public ReportResponseDTO generateGtLabel(GtCalResultRequestDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "gtLabel" + File.separator + "gtLabel.jasper";
        response = this.fillGtLabel(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillGtLabel(String compiledReportFilePath, GtCalResultRequestDTO request) throws JRException {
        List<GtLabelDTO> labelContents = new ArrayList<>();
        GtCalRecord gtCalRecord = gtCalRecordDAO.getGtCalRecord(request.getBusinessUnit(), request.getGtsn());
        GtMaster gtMaster =  gtMasterDAO.getGtMaster(request.getBusinessUnit(), gtCalRecord.getToolNum());
        GtLabelDTO gtLabelDTO = new GtLabelDTO(gtMaster.getToolNum(), gtMaster.getPartNumber(), gtCalRecord.getCompleteDate(), gtCalRecord.getNextCalDate(), gtMaster.getPassFail(), gtMaster.getCertificateNum(), gtMaster.getToolNumDesc());
        labelContents.add(gtLabelDTO);
        JRBeanCollectionDataSource gtLabelDataSource = new JRBeanCollectionDataSource(labelContents);

        Map parameters = new HashMap();

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtLabelDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, gtCalRecord.getToolNum() + "_" + "GT Label.pdf");

        return response;
    }
    
    public ReportResponseDTO downloadTransactionOutPdf(GtTransactionOutCvsDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "gtTransactionOut" + File.separator + "gtTransactionOut.jasper";
        response = this.fillTransactionOutPdf(compiledReportFilePath, request);
        return response;
    }
    
    public ReportResponseDTO fillTransactionOutPdf(String compiledReportFilePath, GtTransactionOutCvsDTO request) throws JRException {
        List<JasperPrint> printList = new ArrayList<>();
        for(GtTransactionOutCvsListDTO csv : request.getCvsList()) {
            Map parameters = new HashMap();
            parameters.put("toolNum", csv.getToolNum());
            parameters.put("locationCode", csv.getLocationCode());
            parameters.put("calDueDate", csv.getCalDueDate());

            JRBeanCollectionDataSource gtLabelDataSource = new JRBeanCollectionDataSource(new ArrayList<>());

            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtLabelDataSource);
            System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
            printList.add(jasperPrint);
        }
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(printList, response, "transactionOut.pdf");
        
        return response;
    }
    
    public ReportResponseDTO generateGtMasterReport(GtMasterReportRequestDTO request) throws JRException, FileNotFoundException, IOException, Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator
                + "WEB-INF" + File.separator + "reports" + File.separator
                + "gtMasterReport" + File.separator + "GtMasterReport.jasper";
        
        String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "GTMasterReport";
        File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
        String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
        String zipFileName = "GtMasterReports";
        String folderName = zipFileName + "_" + strDate;
        String actualfolderPath = reportTempFolder + File.separator + folderName;
        File file = new File(actualfolderPath);
        if(request.getToolNumList()== null || request.getToolNumList().isEmpty()) {
            throw new Throwable("No report to print");
        } else if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
            List<String> toolNumList = request.getToolNumList();
            for (String toolNum : toolNumList) {
                GtMasterReportRequestDTO req = new GtMasterReportRequestDTO();
                copyProperties(request, req);
                req.setToolNum(toolNum);
                ReportResponseDTO responsePdf = this.fillGtMasterReport(compiledReportFilePath, req);

                if (toolNumList.size() == 1) {
                    response = responsePdf;
                    return response;
                }
                OutputStream pdfOutStream = new FileOutputStream(actualfolderPath + File.separator + responsePdf.getFilename());
                if(responsePdf.getAttachment() != null) {
                    pdfOutStream.write(responsePdf.getAttachment());
                }
                pdfOutStream.close();
            }
            ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualfolderPath + ".zip"));
            reportService.convertToZipIncludingSubFolders(file, reportZip, actualfolderPath);
            reportZip.close();
            File zipFile = new File(actualfolderPath + ".zip");
            byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());
            response.setAttachment(zipByteArr);
            response.setFilename(zipFileName + ".zip");
            if (file.exists()) {
                FileUtils.forceDelete(file);
            }
            if (zipFile.exists()) {
                FileUtils.forceDelete(zipFile);
            }
        } else {
            throw new IOException("No write permission");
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
        
        Map parameters = new HashMap();
        parameters.put("toolType", gtMaster.getGtype());
        if(gtType != null) {
            parameters.put("toolTypeDesc", gtType.getGtypeDesc());
        }
        
        GtStockRoom stockRoom = gtStockRoomDAO.duplicateStockRoom(gtMaster.getStockRoom(), buList);
        parameters.put("stockRoom", gtMaster.getStockRoom());
        if(stockRoom != null) {
            parameters.put("StockRoomDesc", stockRoom.getStockRoomDesc());
        }
        
        // Tool Number Identification Sub-Report
        List<GtMaster> identificationList = new ArrayList<>();
        identificationList.add(gtMaster);
        JRBeanCollectionDataSource identificationData = new JRBeanCollectionDataSource(identificationList);
        parameters.put("identificationData", identificationData);
        
        // Identification Comments
        String commentAttachments = getAttachmentFileNames(businessUnit, gtMaster.getAttachmentGrp());
        parameters.put("commentsMemo", getMemoHtmlForModule(gtMaster.getGtMasterMtsn(), businessUnit));
        parameters.put("commentAttachments", commentAttachments);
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
        List<GtMasterReportToolsStatusDTO> toolStatusList = gageAndToolService.getGtMasterToolsStatus(gtMaster, request.getBusinessUnit());
        parameters.put("AssetStatusData", new JRBeanCollectionDataSource(toolStatusList));
        parameters.put("displayCheckOutMemo", gtMaster.getTransOutDisplayMessage());
        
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
        parameters.put("toolLimitationMemo", getMemoHtmlForModule(gtMaster.getToolLimitationMtsn(), businessUnit));
        parameters.put("toolLimitAttachments", toolLimitAttachments);
        parameters.put("showToolLimitAttachments", !isNullorEmpty(toolLimitAttachments));
        
        if(request.isShowSqlQueryOnReport()) {
            parameters.put("showSqlQuery", Boolean.TRUE);
            parameters.put("sqlQuery", GtReportsDAO.getSQLQueryForGtMasterReport());
        }
        
        //Property Record
        List<GtMaster> propertyRecordList = new ArrayList<>();
        propertyRecordList.add(gtMaster);
        parameters.put("propertyRecordData", new JRBeanCollectionDataSource(propertyRecordList));
        
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("GT Master Report filling time : " + (System.currentTimeMillis() - start));

        reportService.exportToPdf(jasperPrint, response, "GT_MASTER_" + request.getToolNum()+ ".pdf");

        return response;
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
            String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "GTProcessReport";
            File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
            String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
            String zipFileName = "GtProcessReports";
            String folderName = zipFileName + "_" + strDate;
            String actualfolderPath = reportTempFolder + File.separator + folderName;
            File file = new File(actualfolderPath);
            if(request.getToolNumList()== null || request.getToolNumList().isEmpty()) {
                throw new Throwable("No report to print");
            } else if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                List<String> toolNumList = request.getToolNumList();
                List<Long> gtsnList = request.getGtsnList();
                for (int i = 0; i < toolNumList.size(); i++) {
                    GtProcessReportRequestDTO req = new GtProcessReportRequestDTO();
                    copyProperties(request, req);
                    req.setToolNum(toolNumList.get(i));
                    if (!isNull(gtsnList) && gtsnList.size() > i) {
                        req.setGtsn(gtsnList.get(i));
                    }
                    List <AttachmentRequestDTO> attachmentList = new ArrayList<>();
                    ReportResponseDTO responsePdf = this.fillGtProcessReport(compiledReportFilePath, req, attachmentList);

                    if (toolNumList.size() == 1 && (!request.isPrintRelatedAttachments() || (request.isPrintRelatedAttachments() && attachmentList.isEmpty()))) {
                        response = responsePdf;
                        return response;
                    }

                    String insideFolderName = responsePdf.getFilename().replace(".pdf","");
                    File insideFolder = new File(actualfolderPath + File.separator + insideFolderName);
                    if(insideFolder.mkdir()) {
                        OutputStream pdfOutStream = new FileOutputStream(actualfolderPath+ File.separator + insideFolderName
                                +File.separator + responsePdf.getFilename());
                        if(responsePdf.getAttachment() != null) {
                            pdfOutStream.write(responsePdf.getAttachment());
                        }
                        pdfOutStream.close();
                        if (request.isPrintRelatedAttachments()) {
                            for (AttachmentRequestDTO attachmentGroup : attachmentList) {
                                if(attachmentGroup.getAttachmentGrp() == 0) {
                                    continue;
                                }
                                List <AttachmentResponseDTO> attachmentResponseList = getAttachmentListForReport(attachmentGroup.getAttachmentGrp(), request.getBusinessUnit(), attachmentGroup.getModuleType());
                                for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                                    OutputStream attachmentOutputStream = new FileOutputStream(actualfolderPath+ File.separator + insideFolderName
                                        +File.separator + attachmentResponse.getFilename());
                                    if(attachmentResponse.getAttachment() != null) {
                                        attachmentOutputStream.write(attachmentResponse.getAttachment());
                                    }
                                    attachmentOutputStream.close();
                                }
                            }
                        }

                    } else {
                        throw new IOException("No write permission");
                    }
                }
                ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualfolderPath + ".zip"));
                reportService.convertToZipIncludingSubFolders(file, reportZip, actualfolderPath);
                reportZip.close();
                File zipFile = new File(actualfolderPath + ".zip");
                byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());
                response.setAttachment(zipByteArr);
                response.setFilename(zipFileName + ".zip");
                if (file.exists()) {
                    FileUtils.forceDelete(file);
                }
                if (zipFile.exists()) {
                    FileUtils.forceDelete(zipFile);
                }
            } else {
                throw new IOException("No write permission");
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

        List<GtProcessReportToolCriteriaDTO> gtToolCriteriaList = gtProcessCriteriaResults(businessUnits, gtProcessItem.getGtsn(), attachmentList);
        List<gtToolCriteriaDTO> measurementList = new ArrayList<>();
        if("printAsCompletelist".equals(request.getMeasurements())) {
            for(GtProcessReportToolCriteriaDTO measurement : gtToolCriteriaList) {
                if (measurement.getMeasureList() != null) {
                    measurementList.addAll(measurement.getMeasureList());
                }
            }
        }

        JRBeanCollectionDataSource gtToolCriteriaListResultData = new JRBeanCollectionDataSource(gtToolCriteriaList);
        JRBeanCollectionDataSource measurementListData = new JRBeanCollectionDataSource(measurementList);
        Map parameters = new HashMap();
        String reportHeader = "GT Process Report";
        parameters.put("reportHeader", reportHeader);
        byte imageHeader[] = userInfo.getReportHeaderImage();
        if(imageHeader != null){
            InputStream companyLogoStream = new ByteArrayInputStream(imageHeader);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        else {
            parameters.put("companyLogo", null);
        }
        if (!isNull(gtProcessItem.getGtMasterMtsn()) && gtProcessItem.getGtMasterMtsn() > 0) {
            parameters.put("commentText", getMemoHtmlForModule(gtProcessItem.getGtMasterMtsn(), request.getBusinessUnit()));
        } else {
            parameters.put("commentText", null);
        }
        
        List <GtProcCalibResultsResponseDTO> gtProcCalibResultList = new ArrayList<>();
        List <GtPreventMaintenance> gtPmMaintenanceResultList = new ArrayList<>();
        List<StandardToolUsedObj> standardToolUsedList = new ArrayList<>();
        JRBeanCollectionDataSource standardToolUsedListData = null;
        if (!isNull(gtProcessItem.getGtsn())) {
            GtProcCalibPmResultsRequestDTO gtResultRequestDTO = new GtProcCalibPmResultsRequestDTO();
            gtResultRequestDTO.setGtsn(gtProcessItem.getGtsn());
            gtResultRequestDTO.setToolNum(request.getToolNum());
            gtResultRequestDTO.setBusinessUnit(request.getBusinessUnit());
            gtProcCalibResultList.add(gageAndToolService.getGtCalibrationRecord(gtResultRequestDTO));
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
        
        parameters.put("includeCriteria", request.isIncludeInspectionCriteria());
        parameters.put("measurementDetailsWithCriteria", "printWithCriteria".equals(request.getMeasurements()));
        parameters.put("includeMeasurement", request.isIncludeDetailedMeasurement());
        parameters.put("sqlString", request.isShowSqlQueryOnReport()? gtProcessDAO.getGtProcessReportSql(true, !isNull(request.getGtsn())) : null );
        parameters.put("showGraphicHeader", request.isIncludeImageOnHeader());
        parameters.put("showResultBeforeCriteria", request.isPrintResGrpBoxBeforeInspectionCriteria());
        parameters.put("gtProcessResult", gtProcCalibResultData);
        parameters.put("gtToolCriteriaListResultData", gtToolCriteriaListResultData);
        parameters.put("gtInspectionCriteriaRecords", null);
        parameters.put("gtPreventMaintRecords", gtPmMaintenanceResultData);
        parameters.put("calType", request.getCalType());
        parameters.put("standardToolUsedList", standardToolUsedListData);
        parameters.put("measurementListData", measurementListData);
        
        JRBeanCollectionDataSource gtProcessReportDataSource = new JRBeanCollectionDataSource(gtProcessReportData);
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtProcessReportDataSource);
        System.out.println("GT Process Report filling time : " + (System.currentTimeMillis() - start));

        reportService.exportToPdf(jasperPrint, response, "GT_PROCESS_" + request.getToolNum()+ ".pdf");

        return response;
    }
    
    private String getMemoHtmlForModule(Long mtsn, String businessUnit) {
        return getMemoHtmlForModule(mtsn, businessUnit, "GT");
    }
    
    private String getMemoHtmlForModule(Long mtsn, String businessUnit, String moduleType) {
        if(mtsn == null || mtsn == 0) {
            return null;
        }
        String htmlText = memoService.getMemoText(new MemoRequestDTO(moduleType, "A", mtsn), businessUnit, false).getMemoHtml();
        if(htmlText != null) {
            htmlText = StringHelper.filterMemoTextForPdf(htmlText);
        }
        return htmlText;
    }
    
    private String getAttachmentFileNames(String businessUnit, Long attachmentGr) throws Exception {
        return getAttachmentFileNames(businessUnit, attachmentGr, "GT");
    }
    
    private String getAttachmentFileNames(String businessUnit, Long attachmentGr, String moduleType) throws Exception {
        if(attachmentGr == 0L) {
            return null;
        }
        List<ReceivingInspectionAttachmentReportDTO> attachments = fillAttachments(businessUnit, attachmentGr, moduleType);
        if(attachments != null) {
            return String.join("   ",
                    attachments.stream()
                            .map(attachment -> attachment.getFilename())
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
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator
                + "WEB-INF" + File.separator + "reports" + File.separator
                + "gtRRReport" + File.separator + "GtRRReport.jasper";

        ReportResponseDTO responsePdf = this.fillGtRRAnalysisReport(compiledReportFilePath, request);
        response = responsePdf;
        return response;
    }

    public ReportResponseDTO fillGtRRAnalysisReport(String compiledReportFilePath, GtRRAnalysisReportRequestDTO request) throws JRException, Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        List<GageRRAnalysisObj> headerResponse = gtRrHeaderDAO
                .getGageRRAnalysisObjBySessionNumber(request.getGtrrsn(), request.getBusinessUnit());

        if (headerResponse == null || headerResponse.isEmpty()) {
            throw new Throwable("GT RR Header record not found for session number: "+ request.getGtrrsn());
        }
        
        Map parameters = new HashMap();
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
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "GT Process Listing Report For All GT.pdf"); //TODO

        return response;
    }

    public List<AttachmentResponseDTO> getAttachmentListForReport(Long grp, String businessUnit) throws SQLException {
         return getAttachmentListForReport(grp, businessUnit, "RI");
    }
    public List<AttachmentResponseDTO> getAttachmentListForReport(Long grp, String businessUnit, String moduleType) throws SQLException {
        List <AttachmentResponseDTO> responseList = new ArrayList<>();
        AttachmentRequestDTO aRequest = new AttachmentRequestDTO();
        aRequest.setAttachmentGrp(grp);
        aRequest.setBusinessUnit(businessUnit);
        aRequest.setrStatus("A");
        aRequest.setModuleType(moduleType);
        if (aRequest.getAtSn() == 0 && aRequest.getAttachmentGrp() > 0) {
            List<AttachmentResponseDTO> responses = attachmentsDAO.getAttachmentList(aRequest);

            if (responses != null && responses.size() > 0) {
                for (AttachmentResponseDTO response : responses) {
                    AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();

                    tempRequest.setAtSn(response.getAtSn());
                    tempRequest.setAtRev(response.getAtRev());
                    tempRequest.setAttachmentGrp(response.getAttachmentGrp());
                    tempRequest.setBusinessUnit(response.getBusinessUnit());

                    tempRequest.setModuleType(aRequest.getModuleType());
                    tempRequest.setrStatus(aRequest.getrStatus());
                    responseList.add(attachmentsDAO.getAttachment(tempRequest));
                }

            }
        }
        return responseList;
    }

    private List<GtProcessReportToolCriteriaDTO> gtProcessCriteriaResults(List<String> businessUnits, Long gtsn, List <AttachmentRequestDTO> attachmentList) throws Exception{
        List<gtToolCriteriaDTO> critList = null;
        List<GtProcessReportToolCriteriaDTO> gtProcessReportToolCriteriaList = new ArrayList<>();

        if (!isNull(gtsn)) {
            critList = commonCodeMaintService.transformToolCriteriaResults(businessUnits, gtsn, true);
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
                if(!isNull(criteria.getResultAttachmentGrp()) && criteria.getResultAttachmentGrp() > 0) {
                    AttachmentRequestDTO atReq = new AttachmentRequestDTO();
                    atReq.setAttachmentGrp(criteria.getResultAttachmentGrp());
                    atReq.setModuleType("GT");
                    attachmentList.add(atReq);
                }
            }
        }

        return gtProcessReportToolCriteriaList;
    }
}
