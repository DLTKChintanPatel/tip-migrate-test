// LINT_TAG DDBA07C6F3368EE07B744EED786AA5A7754E6C7B44F488F905CF67C09FE2A0CE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.lang.reflect.Field;
import java.nio.file.Files;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

import static java.util.Objects.isNull;

import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;
import javax.servlet.ServletContext;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperExportManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.export.JRPdfExporter;
import net.sf.jasperreports.engine.export.JRXlsExporter;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.export.SimplePdfExporterConfiguration;
import net.sf.jasperreports.export.SimpleXlsReportConfiguration;
import org.apache.commons.io.FileUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;


@Service(value = "ReportService")
@Scope("singleton")
public class ReportService {
    
    final static Logger logger = LogManager.getLogger(ReportService.class);

    @Autowired
    private AttachmentsDAO attachmentsDAO;
    
    @Autowired
    private ServletContext context;
    
    /**
     * Convert only one report to pdf stream
     */
    public boolean exportToPdf(JasperPrint jasperPrint, ReportResponseDTO response, String outPutFileName) throws JRException{
        boolean success = false;
        long start = System.currentTimeMillis();
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        JasperExportManager.exportReportToPdfStream(jasperPrint, outputStream);         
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
        byte[] report = outputStream.toByteArray();
        response.setAttachment(report);
        response.setFilename(outPutFileName);
        logger.info("PDF creation time : "+ (System.currentTimeMillis() - start));
        return success;
    }
    
    /**
     * Convert multiple report to pdf stream
     */
    public boolean exportToExcel(JasperPrint jasperPrint, ReportResponseDTO response, String outPutFileName) throws JRException{
        boolean success = false;
        long start = System.currentTimeMillis();
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        JRXlsExporter exporter = new JRXlsExporter();	

//      exporter.setParameter(JRExporterParameter.JASPER_PRINT, jasperPrint);
//      exporter.setParameter(JRXlsExporterParameter.OUTPUT_STREAM, outputStream);
//	exporter.setParameter(JRExporterParameter.OUTPUT_FILE_NAME, outPutFileName);
//	exporter.setParameter(JRXlsExporterParameter.IS_ONE_PAGE_PER_SHEET, Boolean.TRUE);

        exporter.setExporterInput(new SimpleExporterInput(jasperPrint));    
        exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(outputStream));
        SimpleXlsReportConfiguration configuration = new SimpleXlsReportConfiguration();
        configuration.setOnePagePerSheet(true);
        configuration.setDetectCellType(false);
        configuration.setCollapseRowSpan(false);
        exporter.setConfiguration(configuration);
        exporter.exportReport();
        byte[] report = outputStream.toByteArray();
        response.setAttachment(report);
        if(outPutFileName.endsWith(".pdf")) {
            outPutFileName = outPutFileName.replace(".pdf",".xls");
        }
        response.setFilename(outPutFileName);   
        logger.info("Excel creation time : "+ (System.currentTimeMillis() - start));
        return success;
    }
    
    public void createLableValuePairForReport(List<LabelValuePairDTO> objectToFill, Object objectToPrint, Map<String,String> lablesToPrint, String screenPrefix) throws IllegalArgumentException, IllegalAccessException{
        Object fieldValueObject;
//        DateFormat dateFormat = new SimpleDateFormat("M/d/yyyy hh:mm:ss a");
        DateFormat dateFormat = new SimpleDateFormat("M/d/yyyy");
        List<Field> allFields = getAllFields(new ArrayList(), objectToPrint.getClass());
        for (Field field : allFields){
            String key = StringHelper.isNullorEmpty(screenPrefix)? field.getName() : screenPrefix+"."+field.getName();
            if(lablesToPrint.containsKey(key)){
                field.setAccessible(true);
                fieldValueObject = field.get(objectToPrint);
                if(fieldValueObject instanceof Date){
                    fieldValueObject = dateFormat.format(fieldValueObject);
                }
                if (fieldValueObject != null) {
                   objectToFill.add(new LabelValuePairDTO(lablesToPrint.get(key), fieldValueObject.toString()));
                }
                field.setAccessible(false);
            }
        }
    }
    
    private static List<Field> getAllFields(List<Field> fields, Class<?> type) {
        fields.addAll(Arrays.asList(type.getDeclaredFields()));
 
        if (type.getSuperclass() != null) {
            fields = getAllFields(fields, type.getSuperclass());
        }
        return fields;
    }
    
     public Map<String, String> getLabelsForReport(String filePath) throws FileNotFoundException, IOException{ 
        File file = new File(filePath);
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
     
    public List<String> getAttachmentFileNameList(long attachmentGrp, String businessUnit, String rStatus, String moduleType) throws SQLException{
        List<String> attachmentFileNameList = new ArrayList<>();
        AttachmentRequestDTO attachRequest = new AttachmentRequestDTO();
        attachRequest.setAttachmentGrp(attachmentGrp);
        attachRequest.setBusinessUnit(businessUnit);
        attachRequest.setModuleType(moduleType);
        attachRequest.setrStatus(rStatus);
        List<AttachmentResponseDTO> attachmentList = attachmentsDAO.getAttachmentList(attachRequest);
        for(AttachmentResponseDTO attchment: attachmentList){
            attachmentFileNameList.add(attchment.getFilename());
        }
        return attachmentFileNameList;
    }
    
    public List<String> getAttachmentFileNameList(Session session, long attachmentGrp, String businessUnit, String rStatus, String moduleType) throws SQLException{
        List<String> attachmentFileNameList = new ArrayList<>();
        AttachmentRequestDTO attachRequest = new AttachmentRequestDTO();
        attachRequest.setAttachmentGrp(attachmentGrp);
        attachRequest.setBusinessUnit(businessUnit);
        attachRequest.setModuleType(moduleType);
        attachRequest.setrStatus(rStatus);
        List<AttachmentResponseDTO> attachmentList = attachmentsDAO.getAttachmentList(session, attachRequest);
        for(AttachmentResponseDTO attchment: attachmentList){
            attachmentFileNameList.add(attchment.getFilename());
        }
        return attachmentFileNameList;
    }
    
    public ReportResponseDTO generateJasperReport(
           String templateFolderName, 
           String templateName, 
           String fileName, 
           List<Object> dataList,
           Map parameters) throws JRException{
       
        fileName = fileName+".pdf";
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath 
                + "WEB-INF"+File.separator+"reports"+File.separator
                + templateFolderName + File.separator + templateName+".jasper";
        
        JRBeanCollectionDataSource dataSource = 
                new JRBeanCollectionDataSource(dataList);
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(
                compiledReportFilePath, parameters, dataSource);
        System.out.println("Report filling time : "
                + (System.currentTimeMillis() - start));
        exportToPdf(jasperPrint, response, fileName);
        response.setFilename(fileName);
        return response;
    } 
   
   public void convertToZipIncludingSubFolders(File topLevelDir, ZipOutputStream zipOut, String topLevelTempFolderPath) throws FileNotFoundException, IOException {
        File[] filesInTopFolder = topLevelDir.listFiles();
        if(filesInTopFolder.length == 0) {
            zipOut.putNextEntry(new ZipEntry(topLevelDir.getPath().replace(topLevelTempFolderPath + File.separator, "") + File.separator));
            return;
        }
        byte[] fileBuff = new byte[1024]; //Need to be dynamic
        for(int i=0; i<filesInTopFolder.length; i++) {
            if(filesInTopFolder[i].isDirectory()) {
                convertToZipIncludingSubFolders(filesInTopFolder[i], zipOut, topLevelTempFolderPath);
                continue;
            }
            FileInputStream fileInputStream = new FileInputStream(filesInTopFolder[i].getAbsolutePath());
            zipOut.putNextEntry(new ZipEntry(filesInTopFolder[i].getPath().replace(topLevelTempFolderPath + File.separator, "")));
            int currentFileLen = fileInputStream.read(fileBuff);
            while(currentFileLen > 0) {
                zipOut.write(fileBuff, 0, currentFileLen);
                currentFileLen = fileInputStream.read(fileBuff);
            }
            zipOut.closeEntry();
            fileInputStream.close();
        }
    }
   
    public ReportResponseDTO generateZipReport(List<ReportRequestToWriteDTO> reportToWriteList, String reportName, String businessUnit) throws  Throwable  {
        if (reportToWriteList.size() == 1 && isNull(reportToWriteList.get(0).getAttachmentList())) {
            return reportToWriteList.get(0).getReportResponse();
        }
        else {
            ReportResponseDTO response = new ReportResponseDTO();
            String webAppContextPath = context.getRealPath("");
            String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + reportName;
            File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
            String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
            String zipFileName = reportName + "s";
            String folderName = zipFileName + "_" + strDate;
            String actualfolderPath = reportTempFolder + File.separator + folderName;
            File file = new File(actualfolderPath);
            if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                for (ReportRequestToWriteDTO report: reportToWriteList) {
                    ReportResponseDTO responsePdf = report.getReportResponse();
                    List<AttachmentRequestDTO> attachmentList = report.getAttachmentList();
                    String insideFolderName = responsePdf.getFilename().replace(".pdf","");
                    File insideFolder = new File(actualfolderPath + File.separator + insideFolderName);
                    if(insideFolder.mkdir()) {
                        OutputStream pdfOutStream = new FileOutputStream(actualfolderPath+ File.separator + insideFolderName
                                    +File.separator + responsePdf.getFilename());
                        if(responsePdf.getAttachment() != null) {
                            pdfOutStream.write(responsePdf.getAttachment());
                        }
                        pdfOutStream.close();
                        if (!isNull(attachmentList)) {
                            for (AttachmentRequestDTO attachmentGroup : attachmentList) {
                                if(attachmentGroup.getAttachmentGrp() == 0) {
                                    continue;
                                }
                                List <AttachmentResponseDTO> attachmentResponseList = getAttachmentListForReport(attachmentGroup.getAttachmentGrp(), businessUnit, attachmentGroup.getModuleType());
                                for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                                    if("T".equals(attachmentResponse.getStoreFile())) {
                                        OutputStream attachmentOutputStream = new FileOutputStream(actualfolderPath+ File.separator + insideFolderName
                                                +File.separator + attachmentResponse.getFilename());
                                        if(attachmentResponse.getAttachment() != null) {
                                            attachmentOutputStream.write(attachmentResponse.getAttachment());
                                        }
                                        attachmentOutputStream.close();
                                    }
                                }
                            }
                        }

                        } else {
                            throw new IOException("No write permission");
                        }
                }
                ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualfolderPath + ".zip"));
                convertToZipIncludingSubFolders(file, reportZip, actualfolderPath);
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
            else {
                throw new IOException("No write permission");
            }
            return response;
        }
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
    
    /**
     * The method is used to make object list from object since JRBeanCollectionDataSource of Jasper Report takes only list parameter.
     */
    public <T> JRBeanCollectionDataSource convertSingleObjectToJRBeanCollection (T object) {
        JRBeanCollectionDataSource singleObjectDataSource;
        if(object == null) {
            singleObjectDataSource = null;
        } else {
            List<T> objectList = new ArrayList<>();
            objectList.add(object);
            singleObjectDataSource = new JRBeanCollectionDataSource(objectList);
        }
        return singleObjectDataSource;
    }

    public String removeSpecialCharacters(String fileName) {
        if (StringHelper.isNullorEmpty(fileName)) {
            return null;
        }
        String []specialCharecters = {"/", "\\", ":", "*", "?", "<", ">", "|"};
        for (String specialCharecter : specialCharecters) {
            fileName = fileName.replace(specialCharecter, "-");
        }
        return fileName;
    }
}
