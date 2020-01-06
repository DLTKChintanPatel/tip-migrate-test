// LINT_TAG 91F66B4A2A474BF4426A65275C1D004BFC30DF588DB98517F9DEF7EF1EDC5A15
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtCalCriteriaSpecificCalibrationDAO;
import com.tiptech.tipqadatamodel.dao.GtCalRecordDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCritDAO;
import com.tiptech.tipqadatamodel.dao.GtMasterDAO;
import com.tiptech.tipqadatamodel.dao.GtReportsDAO;
import com.tiptech.tipqadatamodel.dao.GtToolCriteriaDAO;
import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.domain.GtCalCriteriahst;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.domain.GtCommCritHist;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleListDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.CertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistorySubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistorySubSubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtInactiveToolsRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtInactiveToolsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtPmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleListDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.GtLabelDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsEmployeeTransactionReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsSupplierTransactionReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsByEmployeeDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsByTransferDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsListDTO;
import com.tiptech.tipqadatamodel.dto.gtToolCriteriaDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GtCalResultRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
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
    private MemoService memoService;
    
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
                        PropertyHelper.copyProperties(commCrit, calHist);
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
                        PropertyHelper.copyProperties(specCrit, calHist);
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
        Map parameters = new HashMap();
        parameters.put("reportHeader", "Inactive Tools");
        parameters.put("dateRange", dateRange);
        parameters.put("gtInactiveToolsDataSource", inactiveToolsDataSource);
        if(req.isShowQuery()) {
            String sqlString = gtReportsDAO.getGtInactiveToolsQueryString(req);
            parameters.put("query", sqlString);
        }   
        
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Inactive Tools.pdf");
        return response;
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
        Map parameters = new HashMap();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        gtOverdueAssetList.addAll(gtReportsDAO.getOverDueAssetsForEmployeeTransaction(request, parameters, businessUnits));
        JRBeanCollectionDataSource gtOverdueAssetSource = new JRBeanCollectionDataSource(gtOverdueAssetList);
        parameters.put("reportHeader", "Overdue Assets");
        parameters.put("groupByName", "Employee");
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtOverdueAssetSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        reportService.exportToPdf(jasperPrint, response, "Overdue Assets.pdf");
        return response;
    }
    
    public ReportResponseDTO fillJasperforSupplierTransaction(GtOverdueAssetsReportRequestDTO request, String compiledReportFilePath) throws JRException, SQLException{
        ReportResponseDTO response = new ReportResponseDTO();
        List<GtOverdueAssetsSupplierTransactionReportPrintDTO> gtOverdueAssetList = new ArrayList<>();
        Map parameters = new HashMap();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        gtOverdueAssetList.addAll(gtReportsDAO.getOverDueAssetsForSupplierTransaction(request, parameters, businessUnits));
        JRBeanCollectionDataSource gtOverdueAssetSource = new JRBeanCollectionDataSource(gtOverdueAssetList);
        parameters.put("reportHeader", "Overdue Assets");
        parameters.put("groupByName", "Supplier");
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, gtOverdueAssetSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        reportService.exportToPdf(jasperPrint, response, "Overdue Assets.pdf");
        return response;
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
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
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
        
        Map parameters = new HashMap();

        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("M/d/yyyy");
        
        parameters.put("dateRange", simpleDateFormat.format(request.getDateCreatedFrom()) + " to "
                + simpleDateFormat.format(request.getDateCreatedTo()));
        parameters.put("reportHeader", "Calibration History");
        parameters.put("assetNumberGroupByDataSource", assetNumberGroupByDataSource);
        parameters.put("groupByDataSource", groupByDataSource);
        parameters.put("total", new Long(totalCount));
        parameters.put("groupByName", gtReportsDAO.findGroupByNameForCalibrationHistory(
                request.getGroupBy() != null ? request.getGroupBy() : ""));
        if("T".equals(request.getShowSql())) {
            parameters.put("sqlString", gtReportsDAO.getCalibrationHistoryReportSql(request));
            parameters.put("hasSqlString", true);            
        }else{
             parameters.put("hasSqlString", false); 
        }
        
        long start = System.currentTimeMillis();

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,  new JREmptyDataSource());
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        
        reportService.exportToPdf(jasperPrint, response, "Calibration History.pdf");
        return response;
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
        for (GtReprintReceiptsByEmployeeDTO rep : reportList) {
            if (rep.getToolUseOutMtsn() != null) {
                String comment = memoService.getMemoText(new MemoRequestDTO("GT", "A", rep.getToolUseOutMtsn()), rep.getBusinessUnit()).getText();
                comment = StringHelper.filterMemoTextForPdf(comment);
                rep.setComments(comment);
            }
        }
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);
        Map parameters = new HashMap();
        parameters.put("reportOption", "Gage and Asset");
        parameters.put("relationData", relationDataSource);
        if (request.getShowSqlQuery()) {
            parameters.put("sqlString", gtReportsDAO.getReprintReceiptsByEmployeeSql(request.getToolNum(), request.getLoginId(),
                    request.getGtype(), "O", request.getBusinessUnit()).toString());
        }
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Reprint Receipt By Employee.pdf");
        return response;
    }

    public ReportResponseDTO fillReprintReceiptsByTransfer(String compiledReportFilePath, GtReprintReceiptsRequestDTO request) throws JRException {
        List<GtReprintReceiptsByTransferDTO> reportList = gtReportsDAO.getReprintReceiptsByTransfer(request.getToolNum(), request.getLoginId(),
                request.getGtype(), "O", request.getBusinessUnit());
        for (GtReprintReceiptsByTransferDTO rep : reportList) {
            if (rep.getTransUseOutMtsn() != null) {
                String comment = memoService.getMemoText(new MemoRequestDTO("GT", "A", rep.getTransUseOutMtsn()), rep.getBusinessUnit()).getText();
                comment = StringHelper.filterMemoTextForPdf(comment);
                rep.setComments(comment);
            }
        }
        JRBeanCollectionDataSource relationDataSource = new JRBeanCollectionDataSource(reportList);
        Map parameters = new HashMap();
        parameters.put("reportOption", "Gage and Asset");
        parameters.put("relationData", relationDataSource);
        if (request.getShowSqlQuery()) {
            parameters.put("sqlString", gtReportsDAO.getReprintReceiptsByTransferSql(request.getToolNum(), request.getLoginId(),
                    request.getGtype(), "O", request.getBusinessUnit()).toString());
        }
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Reprint Receipt By Transfer.pdf");
        return response;
    }
}
