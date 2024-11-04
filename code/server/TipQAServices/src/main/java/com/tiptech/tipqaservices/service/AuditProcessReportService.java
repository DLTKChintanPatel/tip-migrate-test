// LINT_TAG A08C68FBE6A9506A80E00B6523FA11408C79927A8035590B6B9F8595138CFCBC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.domain.AmMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.NcMarineLocationPopup;
import com.tiptech.tipqadatamodel.dto.AmReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.CriteriaDetailReportDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AmAuditToCommCodeTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPgrpTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcTabDTO;
import com.tiptech.tipqaservices.dto.CriteriaDetailsResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListRequestDTO;
import com.tiptech.tipqaservices.dto.SavedCriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.tuple.Triple;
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
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.UnsupportedEncodingException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.file.Files;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.Enumeration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */

@Service(value = "AuditProcessReportService")
@Scope("singleton")
public class AuditProcessReportService {
    
    final static Logger logger = LogManager.getLogger(AuditProcessReportService.class);
    
    @Autowired
    private AuditDAO auditDAO;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private AuditService auditService;

    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private BusinessUnitService businessUnitService;

    public Map<String, String> getAuditProcessReportProperties(String filedir) throws FileNotFoundException, IOException{
        String contextPath = context.getRealPath("");
        logger.info("Language file path: "+contextPath + "WEB-INF"+File.separator+"reports"+File.separator+"amProcessReport");
//        String dir = contextPath +"WEB-INF"+File.separator+"reports"+File.separator+"amProcessReport"+File.separator;
        File file = new File(filedir);
        Properties properties;
        FileInputStream fileInput = new FileInputStream(file);
        properties = new Properties();
        properties.load(fileInput);
        HashMap<String, String> propertyHasMap = new HashMap<String, String>();
        try {    
            Enumeration enuKeys = properties.keys();
            while (enuKeys.hasMoreElements()) {
                 String key = (String) enuKeys.nextElement();
                 String value = properties.getProperty(key);
                 propertyHasMap.put(key, value);
            }                
            return propertyHasMap;
        } catch (Throwable e) {
            System.out.println(e.getMessage());
            return propertyHasMap;
        }
   }
    
   public ReportResponseDTO generateAuditProcessReport(AmReportRequestDTO request) throws IllegalArgumentException, IllegalAccessException, Exception{
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");

        if (((request.getReportOption().equals(
               "allAmInCq") && request.getAmsnList().size() == 1) || (request.getReportOption().equals(
               "selectedAm") && request.getAmsnList().size() == 1))) {
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"amProcessReport"+ File.separator + "amProcessReport.jasper";
            AttachmentManager attachMgr = new AttachmentManager();
            response = this.fillJasperReport(compiledReportFilePath, request, attachMgr);
            if (request.isPrintRelatedAttachments() && attachMgr.size() > 0) {
                String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "AmProcReport";
                File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
                String strDate = getCurrentLocalDateTimeStamp();
                String zipFileName = "AmProcessReport";
                String folderName = zipFileName + "_" + strDate;
                String actualfolderPath = reportTempFolder + File.separator + folderName;
                File file = new File(actualfolderPath);
                if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                    //for (Map.Entry attach : attachmentsList.entrySet()) {
                    for (int i = 0; i < attachMgr.size(); i++) {
                        try {
                            OutputStream attachOutStream = new FileOutputStream(actualfolderPath + File.separator + attachMgr.getNewName(i));
                            AttachmentResponseDTO attach = attachMgr.getAttachment(i);
                            if (attach != null && attach.getAttachment() != null) {
                                attachOutStream.write(attach.getAttachment());
                            }
                            attachOutStream.close();
                        } catch (FileNotFoundException fnfe) {
                            fnfe.printStackTrace(); //File does not exist
                        }
                    }
                    OutputStream pdfOutStream = new FileOutputStream(
                            actualfolderPath + File.separator + response.getFilename());
                    if (response.getAttachment() != null) {
                        pdfOutStream.write(response.getAttachment());
                    }
                    pdfOutStream.close();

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
                }
            }
        } else if (request.getReportOption().equals("allAmInCq") || request.getReportOption().equals("selectedAm") || request.getReportOption().equals("currentPageAm")) {
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"amProcessReport"+ File.separator + "amProcessReport.jasper";
            String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator +
                    "AmProcReport";
            File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
            String strDate = getCurrentLocalDateTimeStamp();
            String zipFileName = "AmProcessReport";
            String folderName = zipFileName + "_" + strDate;
            String actualfolderPath = reportTempFolder + File.separator + folderName;
            File file = new File(actualfolderPath);
            if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                List<Triple<Long, ReportResponseDTO, AttachmentManager>> reports = new ArrayList<>();
                for (Long amsn : request.getAmsnList()) {
                    request.setAmsn(amsn);
                    AttachmentManager attachMgr = new AttachmentManager();
                    ReportResponseDTO attachment = this.fillJasperReport(compiledReportFilePath, request, attachMgr);
                    reports.add(Triple.of(amsn, attachment, attachMgr));
                }

                for (Triple<Long, ReportResponseDTO, AttachmentManager> triple : reports) {
                    ReportResponseDTO responsePdf = triple.getMiddle();
                    AttachmentManager attachMgr = triple.getRight();
                    String insideFolderName = responsePdf.getFilename().replace(".pdf", "");
                    File insideFolder = new File(actualfolderPath + File.separator + insideFolderName);
                    if (insideFolder.mkdir()) {
                        OutputStream pdfOutStream = new FileOutputStream(
                                actualfolderPath + File.separator + insideFolderName + File.separator + responsePdf.getFilename());
                        if (responsePdf.getAttachment() != null) {
                            pdfOutStream.write(responsePdf.getAttachment());
                        }
                        pdfOutStream.close();
                        if (request.isPrintRelatedAttachments() && attachMgr.size() > 0) {
                            for (int i = 0; i < attachMgr.size(); i++) {
                                OutputStream attachOutStream = null;
                                try {
                                    attachOutStream = new FileOutputStream(
                                            actualfolderPath + File.separator + insideFolderName + File.separator + attachMgr.getNewName(
                                                    i));
                                    AttachmentResponseDTO attach = attachMgr.getAttachment(i);
                                    if (attach != null && attach.getAttachment() != null) {
                                        attachOutStream.write(attach.getAttachment());
                                    }
                                    attachOutStream.close();
                                } catch (FileNotFoundException fnfe) {
                                    fnfe.printStackTrace(); //File does not exist
                                    if (attachOutStream != null) {
                                        attachOutStream.close();
                                    }
                                    attachOutStream = null;
                                }
                            }
                        }
                    } else {
                        //TODO
                        throw new IOException("No write permission");
                    }
                }
                if (!reports.isEmpty()) {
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
                    response.setFilename("No selection found.pdf");
                }
            }
        } else if (request.getReportOption().equals("listOfAllAm")) {
            List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getAmBusinessUnit());
            response = generateAuditListingResultReport(request.getAmsnList(), businessUnitList, request.isHeaderImage());
        }

        return response;
   }

    private ReportResponseDTO generateAuditListingResultReport(List<Long> amsnList, List<String> businessUnitList, boolean isHeaderImage) throws IOException, JRException {
        List<AmRecord> amRecordList = auditDAO.getAmRecordList(amsnList, businessUnitList);
        JRBeanCollectionDataSource amRecordListSource = new JRBeanCollectionDataSource(amRecordList);

        // Jaspersoft converts null in database to 'null'
        for (AmRecord record : amRecordList) {
            if(isNull(record.getSummary())) record.setSummary("");
        }

        /* Map to hold Jasper report Parameters */
        Map<String, Object> parameters = new HashMap<String, Object>();
        parameters.put("ItemDataSource", amRecordListSource);
        parameters.put("companyLogo", reportService.getCompanyLogo());
        parameters.put("showGraphicHeader", isHeaderImage ? "T": "F");

        /* Using compiled version(.jasper) of Jasper report to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
                webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
                        "amProcessReport" + File.separator + "amProcessListReport.jasper";
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());

        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Audit Process Report For All Audits.pdf");
        return response;
    }

    private String getCurrentLocalDateTimeStamp() throws SQLException {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
    }
    
    private ReportResponseDTO fillJasperReport(String compiledReportFilePath, AmReportRequestDTO request, AttachmentManager attachMgr) throws UnsupportedEncodingException, IOException, IllegalArgumentException, IllegalAccessException, Exception{
        long start = System.currentTimeMillis();
        ReportResponseDTO response = new ReportResponseDTO();
        AmRecord amRecord = auditDAO.getAmRecord(request.getAmsn(), request.getAmBusinessUnit());
        List<AmResult> amCriteria = auditDAO.getSavedCriteriaList(amRecord.getAmsn(), amRecord.getBusinessUnit());
        amRecord = timeZoneConvertService.convertTimeZoneForAmRecord(amRecord);
        String webAppContextPath = context.getRealPath("");
        webAppContextPath = webAppContextPath + File.separator+"WEB-INF"+ File.separator+"reports"+File.separator+"amProcessReport"+File.separator + "amProcessReport.properties";
        Map<String,String> languageMap = getAuditProcessReportProperties(webAppContextPath);
        //Audit Identification Data
        ArrayList<LabelValuePairDTO> identificationData = new ArrayList<>();
        fillIdentificationData(identificationData, amRecord, languageMap);
        JRBeanCollectionDataSource auditDataSource = new JRBeanCollectionDataSource(identificationData);
        
        //Audit grid Data
        ArrayList<CriteriaDetailReportDTO> criteriaRows = new ArrayList<>();
        fillCriteriaRows(criteriaRows, amRecord, languageMap);
        JRBeanCollectionDataSource auditRowsDataSource = new JRBeanCollectionDataSource(criteriaRows);
                   
        //Audit Result Data
        ArrayList<CriteriaDetailReportDTO> resultData = new ArrayList<>();
        fillAuditResultData(resultData, amRecord, languageMap);
        JRBeanCollectionDataSource auditResultDataSource = new JRBeanCollectionDataSource(resultData);
        
        //Process Code List     
        ArrayList<AmAuditToProcTabDTO> processCodeList = new ArrayList<>();
        fillProcessCodes(processCodeList, amRecord);
        JRBeanCollectionDataSource processCodeListDataSource = new JRBeanCollectionDataSource(processCodeList);
        
        //Commodity Code List     
        ArrayList<AmAuditToCommCodeTabDTO> commodityCodeList = new ArrayList<>();
        fillCommodityCodes(commodityCodeList, amRecord);
        JRBeanCollectionDataSource commodityCodeListDataSource = new JRBeanCollectionDataSource(commodityCodeList);
        
        //Part Group Code List     
        ArrayList<AmAuditToPgrpTabDTO> partGroupList = new ArrayList<>();
        fillPartGroupList(partGroupList, amRecord);
        JRBeanCollectionDataSource partGroupListDataSource = new JRBeanCollectionDataSource(partGroupList);
        
        //Part Number List     
        ArrayList<AmAuditToPartNumTabDTO> partNumberList = new ArrayList<>();
        fillPartNumberList(partNumberList, amRecord);
        JRBeanCollectionDataSource partNumberListDataSource = new JRBeanCollectionDataSource(partNumberList);
        

//        
        Map parameters = new HashMap();
        byte[] companyLogo = new byte[0];
        if(request.isHeaderImage()) {
            companyLogo = userInfo.getReportHeaderImage();
        }
//        byte dearr[] = Base64.decodeBase64(companyLogo); //getting java.lang.IllegalArgumentException exception and also not populating image in report header.
        if(companyLogo != null){
            InputStream companyLogoStream = new ByteArrayInputStream(companyLogo);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }

        // Add Attachments...
        List<String> list;
        if(!isNull(amRecord.getAttachmentGrp()) && (amRecord.getAttachmentGrp() > 0)) list = reportService.getAttachmentList(attachMgr,
                    new AttachmentRequestDTO("AM", "A", amRecord.getAttachmentGrp(), amRecord.getBusinessUnit()), request.isPrintRelatedAttachments());
        if(!isNull(amRecord.getAttachmentGrp2()) &&(amRecord.getAttachmentGrp2() > 0)) list = reportService.getAttachmentList(attachMgr,
                    new AttachmentRequestDTO("AM", "A", amRecord.getAttachmentGrp2(), amRecord.getBusinessUnit()), request.isPrintRelatedAttachments());

        if((amCriteria != null) && amCriteria.size() > 0) {
            for(AmResult criteria : amCriteria) {
                if(!isNull(criteria.getInstAttachmentGrp()) && (criteria.getInstAttachmentGrp() > 0)) list = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("AM", "A", criteria.getInstAttachmentGrp(), criteria.getBusinessUnit()), request.isPrintRelatedAttachments());
                if(!isNull(criteria.getResultAttachmentGrp()) && (criteria.getResultAttachmentGrp() > 0)) list = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("AM", "A", criteria.getResultAttachmentGrp(), criteria.getBusinessUnit()), request.isPrintRelatedAttachments());
            }
        }
        JRBeanCollectionDataSource amMarineLocationPopupDataSource = new JRBeanCollectionDataSource(populateMarineLocationData(amRecord));


        parameters.put("reportHeader", "Audit Process Report");
        parameters.put("printedBy", userInfo.getLoginId());

        parameters.put("auditType", amRecord.getAuditType());
        parameters.put("businessUnit", amRecord.getBusinessUnit());
        parameters.put("status", amRecord.getAuditStatus());
        parameters.put("sequence", String.valueOf(amRecord.getAmsn()));

        parameters.put("auditDataSource", auditDataSource);
        parameters.put("auditRowsDataSource", auditRowsDataSource);
        parameters.put("auditResultDataSource", auditResultDataSource);
        parameters.put("amMarineLocationDataSource", amMarineLocationPopupDataSource);
        if(processCodeList.size() > 0){
            parameters.put("processCodeListDataSource", processCodeListDataSource);
        }
        if(commodityCodeList.size() > 0){
            parameters.put("commodityCodeListDataSource", commodityCodeListDataSource);
        }
        if(partGroupList.size() > 0){
            parameters.put("partGroupListDataSource", partGroupListDataSource);
        }
        if(partNumberList.size() > 0){
            parameters.put("partNumberListDataSource", partNumberListDataSource);
        }
        
        logger.info("Time to fetch data for report : "+ (System.currentTimeMillis() - start));       
        start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        logger.info("Report filling time : "+ (System.currentTimeMillis() - start));
        reportService.exportToPdf(jasperPrint, response, amRecord.getAmsn()+"_"+"AM_Process_Report.pdf");
        return response;
    }

    public  List<AmMarineLocationPopup> populateMarineLocationData(AmRecord amRecord) {
        TipPopupRequestDTO tipPopupRequestDTO =  new TipPopupRequestDTO(EnumTypes.TIP_POPUPS_TYPES.AM_MARINE_LOCATION_POPUP.getValue()
                ,amRecord.getAmsn(), null, true, amRecord.getBusinessUnit());
        TipPopupRequestResponseDTO popupData = commonCodeMaintService.getTipPopupData(tipPopupRequestDTO);
        updateReportDateAndRadioFields(popupData.getAmMarineLocationPopupList());
        List<AmMarineLocationPopup> amMarineLocationPopupList = popupData.getAmMarineLocationPopupList();
        return amMarineLocationPopupList;
    }

    public void updateReportDateAndRadioFields(List<AmMarineLocationPopup> amMarineLocationPopupList) {
        HashMap<String, String> propertyMap = buildPropertyMap();
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        for (AmMarineLocationPopup amMarineLocationPopup: amMarineLocationPopupList) {
            amMarineLocationPopup.setAftForwardFrameValForReport(propertyMap.get(amMarineLocationPopup.getAftForwardFrame()));
            amMarineLocationPopup.setAboveBelowDeckLevelValForReport(propertyMap.get(amMarineLocationPopup.getAboveBelowDeckLevel()));
            amMarineLocationPopup.setPortCentStarbFrameValForReport(propertyMap.get(amMarineLocationPopup.getPortCentStarbFrame()));
            Date dateModified = dateUtils.convertToBuTimeZone(amMarineLocationPopup.getDateModified(), timeZoneConvertService.getBusinessUnitTimeZoneID());
            amMarineLocationPopup.setDateModifiedForReport(new SimpleDateFormat("MM/dd/yyyy hh:mm:ss aa").format(dateModified));
        }
    }

    public HashMap<String, String> buildPropertyMap() {
        HashMap<String, String> valueMap = new HashMap<>();
        valueMap.put("A", "Above");
        valueMap.put("B", "Below");
        valueMap.put("P", "Port");
        valueMap.put("C", "CL");
        valueMap.put("S", "Stbd");
        valueMap.put("T", "Aft");
        valueMap.put("@", "@");
        valueMap.put("F", "Fwd");
        valueMap.put("N", "N/A");
        return valueMap;
    }
    
    private void fillIdentificationData(List<LabelValuePairDTO> headerContents, AmRecord amRecord, Map<String, String> languageMap) throws IllegalArgumentException, IllegalAccessException {
//        Field[] fields = AmRecord.class.getDeclaredFields();
//        System.out.println(fields[0].getName()+" : " + fields[0].get(amRecord));
        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");

        if(!isNullorEmpty(amRecord.getSummary())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("summary"), amRecord.getSummary()));
        }
        if(!isNullorEmpty(amRecord.getSupplier())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("supplier"), amRecord.getSupplier()));
        }
        if(!isNullorEmpty(amRecord.getSiteCode())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("siteCode"), amRecord.getSiteCode()));
        }
        if(!isNullorEmpty(amRecord.getAuditType())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("auditType"), amRecord.getAuditType()));
        }
        if(!isNull(amRecord.getScheduledDate())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("scheduledDate"), sdf.format(amRecord.getScheduledDate())));
        }
        if(!isNull(amRecord.getDateStarted())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("dateStarted"), sdf.format(amRecord.getDateStarted())));
        }        
        if(!isNull(amRecord.getDateCompleted())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("dateCompleted"), sdf.format(amRecord.getDateCompleted())));
        }  
        if(!isNullorEmpty(amRecord.getAuditStatus())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("auditStatus"), amRecord.getAuditStatus()));
        } 
        if(!isNullorEmpty(amRecord.getStartedBy())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("startedBy"), amRecord.getStartedBy()));
        } 
        if(!isNullorEmpty(amRecord.getWhoModified())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("whoModified"), amRecord.getWhoModified()));
        }   
        if(!isNull(amRecord.getDateModified())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("dateModified"), sdf.format(amRecord.getDateModified())));
        }   
        if(!isNull(amRecord.getRevision()) && amRecord.getRevision() != 0){
            headerContents.add(new LabelValuePairDTO(languageMap.get("revision"), String.valueOf(amRecord.getRevision())));
        }
        if(!isNull(amRecord.getDateApproved())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("dateApproved"), sdf.format(amRecord.getDateApproved())));
        } 
        if(!isNullorEmpty(amRecord.getWhoApproved())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("whoApproved"), amRecord.getWhoApproved()));
        } 
        if(!isNullorEmpty(amRecord.getLocation())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("location"), amRecord.getLocation()));
        } 
        if(!isNullorEmpty(amRecord.getFactoryCode())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("factoryCode"), amRecord.getFactoryCode()));
        } 
        if(!isNullorEmpty(amRecord.getAssignedTo())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("assignedTo"), amRecord.getAssignedTo()));
        } 
        if(!isNullorEmpty(amRecord.getToBeAudited())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("toBeAudited"), amRecord.getToBeAudited()));
        } 
        if(!isNullorEmpty(amRecord.getCustomerNumber())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("customerNumber"), amRecord.getCustomerNumber()));
        } 
        if(!isNullorEmpty(amRecord.getProject())){
            headerContents.add(new LabelValuePairDTO(languageMap.get("project"), amRecord.getProject()));
        } 
    }
    
    private void fillCriteriaRows(List<CriteriaDetailReportDTO> criteriaRows, AmRecord amRecord, Map<String, String> languageMap) throws Exception{
        SavedCriteriaListRequestDTO requestForCriteria = new SavedCriteriaListRequestDTO();
        requestForCriteria.setAmSn(amRecord.getAmsn());
        requestForCriteria.setBusinessUnit(amRecord.getBusinessUnit());
        requestForCriteria.setAuditTypeCode(amRecord.getAuditType());
        requestForCriteria.setAuditTypeRev(amRecord.getAuditTypeRev());
        requestForCriteria.setLockRecord(false);
        SavedCriteriaListResponseDTO responseForCriteria = new SavedCriteriaListResponseDTO();
        responseForCriteria = auditService.getCriteria(requestForCriteria);
        timeZoneConvertService.convertTimeZoneForAmRecordAndDescriptionDTO(responseForCriteria.getAuditRecord());
        responseForCriteria.setAmType(timeZoneConvertService.convertTimeZoneForAmType(responseForCriteria.getAmType()));
        timeZoneConvertService.convertTimeZoneForCorrect(responseForCriteria.getCaRecordsList());

        for( CriteriaDetailsResponseDTO criteria: responseForCriteria.getCriteriaDetailsResponseListDTO()){
            criteria.setAmResult(timeZoneConvertService.convertTimeZoneForAmResult(criteria.getAmResult()));
            CriteriaDetailReportDTO criteriaDetailReportRow =  new CriteriaDetailReportDTO();
            if(criteria.getInstMtsn() != 0){
                MemoRequestDTO memoRequest = new MemoRequestDTO();
                memoRequest.setMtsn(criteria.getInstMtsn());
                memoRequest.setBusinessUnit(criteria.getAmResult().getBusinessUnit());
                MemoResponseDTO memoResponse = new MemoResponseDTO();
                if("A".equals(criteria.getrStatus()) || "X".equals(criteria.getAmResult().getCritType())) {
                    memoResponse = auditService.getMemoText(memoRequest, false);
                } else {
                    memoResponse = auditService.getMemoText(memoRequest, true);
                }
//                criteriaDetailReportRow.setDescriptionText1(memoResponse.getText().replaceAll("\\<.*?\\>", "")); // invalid regex, not all html tags are removing
                criteriaDetailReportRow.setDescriptionText1(StringHelper.filterMemoTextForPdf(memoResponse.getText())); // only taking the elements inside the body tag
            }
            if(criteria.getAmResult().getResultMtsn() != null && criteria.getAmResult().getResultMtsn() != 0){
                MemoRequestDTO memoRequest = new MemoRequestDTO();
                memoRequest.setMtsn(criteria.getAmResult().getResultMtsn());
                memoRequest.setBusinessUnit(criteria.getAmResult().getBusinessUnit());
                MemoResponseDTO memoResponse = new MemoResponseDTO();
                memoResponse = auditService.getMemoText(memoRequest, false);
                criteriaDetailReportRow.setDescriptionText2(StringHelper.filterMemoTextForPdf(memoResponse.getText()));
            }

            SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");

            List<LabelValuePairDTO> criteriaContents = new ArrayList<>();
            if(!isNullorEmpty(criteria.getAmResult().getCritCode())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("critCode"), criteria.getAmResult().getCritCode()));
            }
            if(!isNullorEmpty(criteria.getCritDesc())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("critDesc"), criteria.getCritDesc()));
            }
            if(!isNull(criteria.getAmResult().getCritRev()) && criteria.getAmResult().getCritRev() != null){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("critRev"), String.valueOf(criteria.getAmResult().getCritRev())));
            }
            if(!isNullorEmpty(criteria.getAmResult().getCritType())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("critType"), criteria.getAmResult().getCritType()));
            }
            if(!isNull(criteria.getMinScore()) && !criteria.getMinScore().equals(BigDecimal.ZERO)){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("minScore"), String.valueOf(criteria.getMinScore())));
            }
            if(!isNull(criteria.getMaxScore()) && !criteria.getMaxScore().equals(BigDecimal.ZERO)){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("maxScore"), String.valueOf(criteria.getMaxScore())));
            }
            if(!isNull(criteria.getWeight()) && !criteria.getWeight().equals(BigDecimal.ZERO)){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("weight"), String.valueOf(criteria.getWeight())));
            }
            if(!isNull(criteria.getAmResult().getScore()) && !criteria.getAmResult().getScore().equals(BigDecimal.ZERO)){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("score"), String.valueOf(criteria.getAmResult().getScore())));
            }
            if(!isNullorEmpty(criteria.getAmResult().getPfCode())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("pfCode"), criteria.getAmResult().getPfCode()));
            }
            if(!isNullorEmpty(criteria.getAmResult().getOperationStatus())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("operationStatus"), criteria.getAmResult().getOperationStatus()));
            }
            if(!isNullorEmpty(criteria.getAmResult().getCaNumber())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("caNumber"), criteria.getAmResult().getCaNumber()));
            }
            if(!isNullorEmpty(criteria.getAmResult().getWhoModified())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("whoModified"), criteria.getAmResult().getWhoModified()));
            }
            if(!isNull(criteria.getAmResult().getRevisionDate())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("revisionDate"), sdf.format(criteria.getAmResult().getRevisionDate())));
            }
            criteriaDetailReportRow.setCriteriaDetail(criteriaContents);
            if(!isNull(criteria.getAmResult().getInstAttachmentGrp()) && (criteria.getAmResult().getInstAttachmentGrp() > 0)){
                criteriaDetailReportRow.setAttachmentNames1(reportService.getAttachmentFileNameList(criteria.getAmResult().getInstAttachmentGrp(), criteria.getAmResult().getBusinessUnit(), "A", "AM"));
            }
            if(!isNull(criteria.getAmResult().getResultAttachmentGrp()) && (criteria.getAmResult().getResultAttachmentGrp() > 0)){
                criteriaDetailReportRow.setAttachmentNames2(reportService.getAttachmentFileNameList(criteria.getAmResult().getResultAttachmentGrp(), criteria.getAmResult().getBusinessUnit(), "A","AM"));
            }
            if(!isNullorEmpty(criteria.getAmResult().getProcessCode())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("processCode"), criteria.getAmResult().getProcessCode()));
            }
            if(!isNullorEmpty(criteria.getAmResult().getPartGroup())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("partGroup"), criteria.getAmResult().getPartGroup()));
            }
            if(!isNullorEmpty(criteria.getAmResult().getCommCode())){
                criteriaContents.add(new LabelValuePairDTO(languageMap.get("commCode"), criteria.getAmResult().getCommCode()));
            }
            criteriaRows.add(criteriaDetailReportRow);
        }
    }
    
    private void fillAuditResultData(List<CriteriaDetailReportDTO> response, AmRecord amRecord, Map<String, String> languageMap) throws SQLException{
        CriteriaDetailReportDTO criteriaDetailReport = new CriteriaDetailReportDTO();
        
        if( !isNull(amRecord.getInspMtsn()) && amRecord.getInspMtsn() != 0){
            MemoRequestDTO memoRequest = new MemoRequestDTO();
            memoRequest.setMtsn(amRecord.getInspMtsn());
            memoRequest.setBusinessUnit(amRecord.getBusinessUnit());
            MemoResponseDTO memoResponse = new MemoResponseDTO();
            memoResponse = auditService.getMemoText(memoRequest, false);
            criteriaDetailReport.setDescriptionText1(StringHelper.filterMemoTextForPdf(memoResponse.getText()));
        }

        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");
        
        List<LabelValuePairDTO> labelValuePair = new ArrayList<>();
        
        if(!isNull(amRecord.getTotalPossible()) && !amRecord.getTotalPossible().equals(BigDecimal.ZERO)){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("totalPossible"), amRecord.getTotalPossible().toString()));
        }
        if(!isNull(amRecord.getTotalScore()) && !amRecord.getTotalScore().equals(BigDecimal.ZERO)){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("totalScore"), amRecord.getTotalScore().toString()));
        }
        if(!isNull(amRecord.getTotalPosWeighted()) && !amRecord.getTotalPosWeighted().equals(BigDecimal.ZERO)){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("totalPosWeighted"), amRecord.getTotalPosWeighted().toString()));
        }
        if(!isNull(amRecord.getTotalWeighted()) && !amRecord.getTotalWeighted().equals(BigDecimal.ZERO)){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("totalWeighted"), amRecord.getTotalWeighted().toString()));
        }
        if(!isNull(amRecord.getTotalPassed()) && !amRecord.getTotalPassed().equals(0)){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("totalPassed"), amRecord.getTotalPassed().toString()));
        }
        if(!isNull(amRecord.getTotalFailed()) && !amRecord.getTotalFailed().equals(0)){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("totalFailed"), amRecord.getTotalFailed().toString()));
        }
        if(!isNull(amRecord.getDateStarted())){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("dateStarted"), sdf.format(amRecord.getDateStarted())));
        }
        if(!isNullorEmpty(amRecord.getAuditPerformedBy())){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("auditPerformedBy"), amRecord.getAuditPerformedBy()));
        }
        if(!isNull(amRecord.getDateCompleted())){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("dateCompleted"), sdf.format(amRecord.getDateCompleted())));
        }
        if(!isNullorEmpty(amRecord.getInspBy())){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("inspBy"), amRecord.getInspBy()));
        }
        if(!isNullorEmpty(amRecord.getAuditApproved())){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("auditApproved"), amRecord.getAuditApproved()));
        }
        if(!isNullorEmpty(amRecord.getWhoApproved())){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("whoApproved"), amRecord.getWhoApproved()));
        }
        if(!isNull(amRecord.getDateApproved())){
            labelValuePair.add(new LabelValuePairDTO(languageMap.get("dateApproved"), sdf.format(amRecord.getDateApproved())));
        }
        criteriaDetailReport.setCriteriaDetail(labelValuePair);
        if(!isNull(amRecord.getAttachmentGrp()) && (amRecord.getAttachmentGrp() > 0)){
            criteriaDetailReport.setAttachmentNames1(reportService.getAttachmentFileNameList(amRecord.getAttachmentGrp(), amRecord.getBusinessUnit(), "A","AM"));
        }
        response.add(criteriaDetailReport);
    }
    
    private void fillProcessCodes(List<AmAuditToProcTabDTO> processCodeList, AmRecord amRecord) throws Exception {
        List<AmAuditToProcTabDTO> procCodeTabDataList = null;
        List<Object[]> tempProcCodeTabDataList =  auditDAO.getAmAuditToProcTab(amRecord.getAmsn(), amRecord.getBusinessUnit());
        procCodeTabDataList = auditService.loadDataIntoProcCodeTabDTO(tempProcCodeTabDataList);
        for( AmAuditToProcTabDTO processCodeRecord : procCodeTabDataList){
            timeZoneConvertService.convertTimeZoneForAmAuditToProcTabDTO(processCodeRecord);
            processCodeList.add(processCodeRecord);
        }
    }
    
    private void fillCommodityCodes(List<AmAuditToCommCodeTabDTO> commodityCodeList, AmRecord amRecord) throws Exception {
        List<AmAuditToCommCodeTabDTO> commCodeTabDataList = null;
        List<Object[]> tempCommCodeTabDataList =  auditDAO.getAmAuditToCommCodeTab(amRecord.getAmsn(), amRecord.getBusinessUnit());
        commCodeTabDataList = auditService.loadDataIntoCommCodeTabDTO(tempCommCodeTabDataList);
        for( AmAuditToCommCodeTabDTO commCodeRecord : commCodeTabDataList){
            timeZoneConvertService.convertTimeZoneForAmAuditToCommCodeTabDTO(commCodeRecord);
            commodityCodeList.add(commCodeRecord);
        }
    }
    
    private void fillPartGroupList(List<AmAuditToPgrpTabDTO> partGroupList, AmRecord amRecord) throws Exception {
        List<AmAuditToPgrpTabDTO> pgrpTabDataList = null;
        List<Object[]> tempPgrpTabDataList =  auditDAO.getAmAuditToPgrpTab(amRecord.getAmsn(), amRecord.getBusinessUnit());
        pgrpTabDataList = auditService.loadDataIntoPgrpTabDTO(tempPgrpTabDataList);
        for( AmAuditToPgrpTabDTO partGroupRecord : pgrpTabDataList){
            timeZoneConvertService.convertTimeZoneForAmAuditToPgrpTabDTO(partGroupRecord);
            partGroupList.add(partGroupRecord);
        }
    }
    
    private void fillPartNumberList(List<AmAuditToPartNumTabDTO> partNumberList, AmRecord amRecord) throws Exception {
        List<AmAuditToPartNumTabDTO> partNumTabDataList = null;
        List<Object[]> tempPartNumTabDataList =  auditDAO.getAmAuditToPartNumTab(amRecord.getAmsn(), amRecord.getBusinessUnit());
        partNumTabDataList = auditService.loadDataIntoPartNumTabDTO(tempPartNumTabDataList);
        for( AmAuditToPartNumTabDTO partNumberRecord : partNumTabDataList){
            timeZoneConvertService.convertTimeZoneForAmAuditToPartNumTabDTO(partNumberRecord);
            partNumberList.add(partNumberRecord);
        }
    }
   
}
