// LINT_TAG F8E932E5BC0559AC04597148303086074048BE793ED8E67832BB6C0F41ACBB78
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonFactory;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonToken;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmRepository;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.OperationTimeLapseData;
import com.tiptech.tipqadatamodel.domain.SfeBatchRecords;
import com.tiptech.tipqadatamodel.domain.SnAssetCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqaservices.util.CustomDataAttachmentCollector;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.CheckboxAndSectionHeaderTypeDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataCalculationTypeDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.CustomReportFieldDTO;
import com.tiptech.tipqadatamodel.dto.CustomResultsDTO;
import com.tiptech.tipqadatamodel.dto.DMDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentTypeReportDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.LayoutItemDTO;
import com.tiptech.tipqadatamodel.dto.LayoutObjectDTO;
import com.tiptech.tipqadatamodel.dto.LayoutViewDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.RadioOptionsSubReportDTO;
import com.tiptech.tipqadatamodel.dto.RadioSelectTypeDTO;
import com.tiptech.tipqadatamodel.dto.SpcDataEntryTypeDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionEditorDTO;
import com.tiptech.tipqadatamodel.dto.TextBoxAndAttachmentTypeDTO;
import com.tiptech.tipqadatamodel.dto.TimeDurationTypeDTO;
import com.tiptech.tipqadatamodel.dto.TimeLapseEventTypeDTO;
import com.tiptech.tipqadatamodel.dto.UiElemRecDTO;
import com.tiptech.tipqadatamodel.interfaces.CustomData;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.GanttChartDataDTO;
import com.tiptech.tipqaservices.dto.GanttChartExportRequestDTO;
import com.tiptech.tipqaservices.dto.GenericCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.GenericCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataForSnRequestDTO;
import com.tiptech.tipqaservices.dto.GetCustomDataCalcRunTimeDataForSnResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataResponseDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataRowDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.util.DeepCopyViaJackson;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JRPrintElement;
import net.sf.jasperreports.engine.JRPrintPage;
import net.sf.jasperreports.engine.JRPrintText;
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
import net.sf.jasperreports.engine.fill.JRFileVirtualizer;
import net.sf.jasperreports.engine.JRParameter;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Set;
import java.util.function.BiConsumer;
import java.util.stream.Collectors;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;
import static java.util.Objects.isNull;


@Service(value = "ReportService")
@Scope("singleton")
public class ReportService {

    final static Logger logger = LogManager.getLogger(ReportService.class);

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ServletContext context;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    CustomDataCaptureService customDataCaptureService;

    @Autowired
    private UiLayoutService uiLayoutService;
    
    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private UtilService utilService;

    /**
     * Convert only one report to pdf stream
     */
    public boolean exportToPdf(JasperPrint jasperPrint, ReportResponseDTO response, String outPutFileName) throws JRException{
        boolean success = false;
        long start = System.currentTimeMillis();
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream(512 * 1024);
        JasperExportManager.exportReportToPdfStream(jasperPrint, outputStream);
        jasperPrint = null;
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
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream(1024 * 1024);
        JRPdfExporter exporter = new JRPdfExporter();
        exporter.setExporterInput(SimpleExporterInput.getInstance(jasperPrintList));
        jasperPrintList = null;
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
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream(512 * 1024);
        JRXlsExporter exporter = new JRXlsExporter();
        String oldName = jasperPrint.getName();
        jasperPrint.setName("Report");

        exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
        exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(outputStream));
        SimpleXlsReportConfiguration configuration = new SimpleXlsReportConfiguration();
        configuration.setOnePagePerSheet(false);
        configuration.setDetectCellType(false);
        configuration.setCollapseRowSpan(false);
        exporter.setConfiguration(configuration);
        exporter.exportReport();
        jasperPrint.setName(oldName);
        jasperPrint = null;
        byte[] report = outputStream.toByteArray();
        response.setAttachment(report);
        if(outPutFileName.endsWith(".pdf")) {
            outPutFileName = outPutFileName.replace(".pdf",".xls");
        }
        response.setFilename(outPutFileName);
        logger.info("Excel creation time : "+ (System.currentTimeMillis() - start));
        return success;
    }

    public JRFileVirtualizer createVirtualizer() {
        return new JRFileVirtualizer(2, System.getProperty("java.io.tmpdir"));
    }

    public List<UiElemRecDTO> getCustomDataFieldsForSect(List<UiElemRecDTO> custRec, LayoutObjectDTO layoutObject, String viewName) {
        List<UiElemRecDTO> result = new ArrayList<>();
        for (LayoutViewDTO view : layoutObject.getViews()) {
            if (viewName != null && !view.getName().equals(viewName)) {
                // getting only a particular view, and this view wasn't it.
                continue;
            }
            DeepCopyViaJackson deepCopy = new DeepCopyViaJackson();
            List<LayoutItemDTO> itemList = view.getItems();
            for (LayoutItemDTO item : itemList) {
                String fkey = item.getValueByKey("id");
                try {
                    long fkeyVal = Long.parseLong(fkey);
                    for ( UiElemRecDTO cust : custRec) {
                        if (cust.getElementId() == fkeyVal) {
                            UiElemRecDTO newRec = (UiElemRecDTO) deepCopy.deepCopy(cust, UiElemRecDTO.class);
                            result.add(newRec);
                            break;
                        }
                    }
                } catch (NumberFormatException e) {
                    // not a custom field, we ignore
                }
            }
        }
        return result;
    }

    public void createLabelValuePairForReport(List<LabelValuePairDTO> objectToFill, Object objectToPrint, LayoutObjectDTO layoutObject, Map<String,String> identMap, String excludeView) {
        DateFormat dateFormat = new SimpleDateFormat("M/d/yyyy h:mm:ss a");

        List<Field> allFields = getAllFields(new ArrayList<>(), objectToPrint.getClass());

        List<String> excludeKey = null;
        if (layoutObject != null && StringUtils.isNotEmpty(excludeView)) {
            LayoutViewDTO exView = layoutObject.getLayoutViewByName(excludeView);
            if (exView != null) {
                excludeKey = getLayoutViewId(exView);
            }
        }
        if (excludeKey == null) {
            excludeKey = new ArrayList<>();
        }

        List<String> finalExcludeKey = excludeKey;
        BiConsumer<String,String> fillItems = (key, label) -> {
            if ( !finalExcludeKey.contains(key) ) {
                List<Field> fields = allFields.stream().filter(f -> f.getName().equals(key)).collect(Collectors.toList());
                if (!fields.isEmpty()) {
                    Field field = fields.get(0);
                    field.setAccessible(true);

                    Object fieldValueObject = null;
                    try {
                        fieldValueObject = field.get(objectToPrint);
                    } catch (IllegalAccessException e) {
                        System.err.println("Failed on " + field.getName());
                        e.printStackTrace();
                    }
                    String value = null;
                    if (fieldValueObject != null) {
                        if(fieldValueObject instanceof Date){
                            value = dateFormat.format(fieldValueObject);
                        } else {
                            value = fieldValueObject.toString();
                        }
                    }
                    objectToFill.add(new LabelValuePairDTO(label, value));
                    field.setAccessible(false);
                }
            }
        };

        identMap.forEach(fillItems);
    }

    public void createLabelValuePairForReport(List<LabelValuePairDTO> objectToFill, Object objectToPrint, LayoutObjectDTO layoutObject, String viewName, Map<String,String> identMap, String excludeView) throws IllegalAccessException {
        Object fieldValueObject;

        DateFormat dateFormat = new SimpleDateFormat("M/d/yyyy");

        List<Field> allFields = getAllFields(new ArrayList(), objectToPrint.getClass());

        for (LayoutViewDTO view : layoutObject.getViews()) {
            if (viewName != null && !view.getName().equals(viewName)) {
                // getting only a particular view, and this view wasn't it.
                continue;
            }
            if (excludeView != null && view.getName().equals(excludeView)) {
                // this would be the admin drawer, so we don't want these items
                continue;
            }
            List<LayoutItemDTO> itemList = view.getItems();
            for (LayoutItemDTO item : itemList) {
                String fkey = item.getValueByKey("id");
                List<Field> fields = allFields.stream().filter(f -> f.getName().equals(fkey)).collect(Collectors.toList());
                if (fields != null && !fields.isEmpty()) {
                    Field field = fields.get(0);
                    field.setAccessible(true);
                    fieldValueObject = field.get(objectToPrint);
                    if(fieldValueObject instanceof Date){
                        fieldValueObject = dateFormat.format(fieldValueObject);
                    }
                    if (fieldValueObject != null) {
                        if (fieldValueObject instanceof BigDecimal) {
                            fieldValueObject = ((BigDecimal) fieldValueObject).stripTrailingZeros().toPlainString();
                        }
                        if(!field.getName().equals("caSummary") && !fieldValueObject.toString().isEmpty() && identMap.get(fkey) != null) {
                            objectToFill.add(new LabelValuePairDTO(identMap.get(fkey), fieldValueObject.toString()));
                        }
                    }
                    field.setAccessible(false);
                }
            }
        }
    }

    public void createLableValuePairForReport(List<LabelValuePairDTO> objectToFill, Object objectToPrint, Map<String,String> lablesToPrint, String screenPrefix) throws IllegalAccessException {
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
                    if (fieldValueObject instanceof BigDecimal) {
                        fieldValueObject = ((BigDecimal) fieldValueObject).stripTrailingZeros().toPlainString();
                    }
                    if(!key.equals("identification.caSummary") && !fieldValueObject.toString().isEmpty() && lablesToPrint.get(key) != null) {
                        objectToFill.add(new LabelValuePairDTO(lablesToPrint.get(key), fieldValueObject.toString()));
                    }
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

    public Map<String,String> getLabelsForReport(String filePath) throws FileNotFoundException, IOException {
        Path path = Paths.get(filePath);
        List<String> lines = Files.readAllLines(path);

        Map<String,String> propertyMap = new LinkedHashMap<>();

        for (String line : lines) {
            if (line.trim().length() == 0) {
                continue;
            }
            // strip comments
            int hsh = line.indexOf('#');
            if (hsh > -1) {
                line = line.substring(0, hsh).trim();
            }
            // content?
            int eq = line.indexOf('=');
            if (eq < 0) {
                continue;
            }

            String key = line.substring(0, eq).trim();
            String val = line.substring(eq + 1).trim();
            if (key.length() > 0) {
                propertyMap.put(key, val);
            }
        }

        return propertyMap;
    }

    public Map<String,String> getLabels(Map<String,String> allProps, String prefix) {
        Map<String,String> result = new LinkedHashMap<>();

        BiConsumer<String, String> biConsumer = (x, y) -> {
            if (x.startsWith(prefix)) {
                int idx = x.lastIndexOf('.');
                if (idx >= 0) {
                    String newKey = x.substring(idx + 1);
                    result.put(newKey, y);
                }
            }
        };

        allProps.forEach(biConsumer);
        return result;
    }

    public List<String> getAttachmentFileNameList(long attachmentGrp, String businessUnit, String rStatus, String moduleType) throws SQLException {
        List<String> attachmentFileNameList = new ArrayList<>();
        AttachmentRequestDTO attachRequest = new AttachmentRequestDTO();
        attachRequest.setAttachmentGrp(attachmentGrp);
        attachRequest.setBusinessUnit(businessUnit);
        attachRequest.setModuleType(moduleType);
        attachRequest.setrStatus(rStatus);
        List<AttachmentResponseDTO> attachmentList = attachmentsDAO.getAttachmentList(attachRequest);
        for(AttachmentResponseDTO attchment: attachmentList){
            if ("RI".equals(moduleType) && attchment.getDmsn() != 0 && !StringHelper.isNullorEmpty(attchment.getDmsnBusinessUnit())) {
                try {
                    DMDocumentQueryRequestDTO dmDocumentQueryRequestDTO = new DMDocumentQueryRequestDTO();
                    dmDocumentQueryRequestDTO.setDmsn(String.valueOf(attchment.getDmsn()));
                    dmDocumentQueryRequestDTO.setBusinessUnit(attchment.getDmsnBusinessUnit());
                    dmDocumentQueryRequestDTO.setIsForAttachmentBar("T");
                    dmDocumentQueryRequestDTO.setAuthenticated(true);
                    List<DmDocumentResultDTO> dmDocumentResultList = dmDocumentService.getDmDocumentList(dmDocumentQueryRequestDTO);
                    if (dmDocumentResultList.size() > 0) {
                        Boolean businessUnitMatched = false;
                        for (DmDocumentResultDTO dmDocumentResultDTO : dmDocumentResultList) {
                            if (dmDocumentResultDTO.getBusinessUnit().equals(dmDocumentQueryRequestDTO.getBusinessUnit())) {
                                attachmentFileNameList.add(dmDocumentResultDTO.getFilename());
                                businessUnitMatched = true;
                                break;
                            }
                        }
                        if (!businessUnitMatched) {
                            attachmentFileNameList.add(dmDocumentResultList.get(0).getFilename());
                        }
                    }
                } catch (Exception e) {
                    e.printStackTrace();
                }
            } else {
                attachmentFileNameList.add(attchment.getFilename());
            }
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
        JRFileVirtualizer virtualizer = createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(
                    compiledReportFilePath, parameters, dataSource);
            System.out.println("Report filling time : "
                    + (System.currentTimeMillis() - start));
            exportToPdf(jasperPrint, response, fileName);
        } finally {
            virtualizer.cleanup();
        }
        response.setFilename(fileName);
        return response;
    }

    public static void convertToZipIncludingSubFolders(File topLevelDir, ZipOutputStream zipOut, String topLevelTempFolderPath) throws FileNotFoundException, IOException {
        File[] filesInTopFolder = topLevelDir.listFiles();
        if(filesInTopFolder.length == 0) {
            zipOut.putNextEntry(new ZipEntry(topLevelDir.getPath().replace(topLevelTempFolderPath + File.separator, "") + File.separator));
            return;
        }
        // Optimized buffer size to reduce CPU spikes - increased from 1KB to 64KB
        byte[] fileBuff = new byte[64 * 1024];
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
        return generateZipReport(reportToWriteList, reportName, businessUnit, true);
    }

    public ReportResponseDTO generateZipReport(List<ReportRequestToWriteDTO> reportToWriteList, String reportName, String businessUnit, boolean createSubFolder) throws  Throwable  {
        if (reportToWriteList.size() == 1 && isNull(reportToWriteList.get(0).getAttachmentList()) && isNull(reportToWriteList.get(0).getAttachmentResponseList())) {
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
                    System.out.println(insideFolder.getAbsolutePath());
                    if(createSubFolder == false || insideFolder.mkdir()) {
                        OutputStream pdfOutStream = new FileOutputStream(actualfolderPath +
                                    (createSubFolder ? (File.separator + insideFolderName) : "")
                                    +File.separator + responsePdf.getFilename());
                        if(responsePdf.getAttachment() != null) {
                            pdfOutStream.write(responsePdf.getAttachment());
                        }
                        pdfOutStream.close();
                        if (createSubFolder && !isNull(attachmentList)) {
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
                        if (report.isAttachResponseListAvailable()) {
                            List <AttachmentResponseDTO> attachmentResponseList = report.getAttachmentResponseList();
                            for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                                if("T".equals(attachmentResponse.getStoreFile())) {
                                    OutputStream attachmentOutputStream = new FileOutputStream(actualfolderPath + (createSubFolder ? (File.separator + insideFolderName) : "") + File.separator + attachmentResponse.getFilename());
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
                    if (response.getDmsn() != null && response.getDmsn() > 0) {
                        this.populateAttachmentForDmLinkDoc(responseList, response);
                    } else {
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
        }
        return responseList;
    }

    public void populateAttachmentForDmLinkDoc(List <AttachmentResponseDTO> responseList, AttachmentResponseDTO response) throws SQLException {
        DmDocument doc = dmDocumentDAO.getDmDocument(response.getDmsnBusinessUnit(), response.getDmsn());
        if (doc.getDmrsn() > 0) {
            DmRepository rep = dmDocumentDAO.getDmRepository(doc.getBusinessUnit(), doc.getDmrsn());
            if (rep != null && rep.getDocument() != null) {
                response.setAttachment(rep.getDocument());
                responseList.add(response);
            }
        }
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
        // reserved characters for filename: https://en.wikipedia.org/wiki/Filename#Reserved_characters_and_words
        String []specialCharecters = {"/", "\\", ":", "*", "?", "<", ">", "|", ";", ",", "="};
        for (String specialCharecter : specialCharecters) {
            fileName = fileName.replace(specialCharecter, "-");
        }
        return fileName;
    }

    @Transactional
    public List<String> getAttachmentList(AttachmentManager attachMgr, AttachmentRequestDTO req,
                                          boolean getAttachments) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getAttachmentList(session, attachMgr, req, getAttachments);
    }

    public List<String> getAttachmentList(Session session, AttachmentManager attachMgr, AttachmentRequestDTO req,
                                           boolean getAttachments) throws SQLException {
        List<String> list = new ArrayList<>();
        List<AttachmentResponseDTO> attachmentList;
        if (getAttachments) {
            attachmentList = attachmentsDAO.getFatAttachmentList(session, req);
            // handle dm refs
            for (AttachmentResponseDTO item : attachmentList) {
                if (item.getDmsn() != null && item.getDmsn() > 0) {
                    DmDocument doc = dmDocumentDAO.getDmDocument(session, item.getDmsnBusinessUnit(), item.getDmsn());
                    if (doc.getDmrsn() > 0) {
                        DmRepository rep = dmDocumentDAO.getDmRepository(session, doc.getBusinessUnit(), doc.getDmrsn());
                        if (rep != null && rep.getDocument() != null) {
                            item.setAttachment(rep.getDocument());
                        }
                    }
                }
            }
        } else {
            attachmentList = attachmentsDAO.getAttachmentList(session, req);
        }
        for (AttachmentResponseDTO item : attachmentList) {
            attachMgr.addAttachment(item);
            list.add(attachMgr.getNewName(item.getIndex()));
        }
        return list;
    }

    private void buildCustomResults(String busUnit, UiElemRecDTO rec, CustomReportFieldDTO dto, String module) {
        CustomResultsDTO cres = rec.getData();
        SimpleDateFormat dateTime = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
        String svg = "";
        String html = "";
        String dval;
        switch ( rec.getElementType() ) {
            case "attachmentbarWithTextarea":
            case "spcDataEntry":
            case "textarea":
                logger.debug(module);
                long mtsn = cres.getTextMtsn();
                MemoResponseDTO resp = memoService.getMemoText(new MemoRequestDTO(module, null, mtsn, busUnit), busUnit);
                if (!StringHelper.isNullorEmpty(resp.getMemoHtml()) || !isNull(dto.getAttachments())) {
                    html = resp.getMemoHtml() == null ? "" : resp.getMemoHtml();
                    if (!html.contains("<body")) {
                        html = "<html><body>" + html + "</body></html>";
                    }
                }
                break;
            case "date":
                if (!isNull(cres) && !isNull(cres.getDateValue())) {
                    DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
                    dval = df.format(cres.getDateValue());
                    svg = "<svg xmlns=\"http://www.w3.org/2000/svg\">" + "<text x=\"5\" y=\"17\" font-size = " +
                            "\"12\" font-family=\"Sans,Arial,sans-serif\" >" + dval + "</text></svg>";
                    dto.setSvg(svg);
                    html = "<html><body><p>" + dval  + "</p></body></html>";
                    dto.setHtml(html);
                }
                break;
            case "timeLapseEvent":
            case "datetime":
                if (!isNull(cres) && !isNull(cres.getDateValue())) {
                    DateFormat df = new SimpleDateFormat("MM/dd/yyyy hh:mm a");
                    dval = df.format(cres.getDateValue());
                    svg = "<svg xmlns=\"http://www.w3.org/2000/svg\">" + "<text x=\"5\" y=\"17\" font-size = " +
                            "\"12\" font-family=\"Sans,Arial,sans-serif\" >" + dval + "</text></svg>";
                    html = "<html><body><p>" + dval  + "</p></body></html>";
                }
                break;
            case "checkbox":
                // TODO, create svg check box for this
                if (!isNull(cres) && !StringHelper.isNullorEmpty(cres.getTextValue()) && "T".equals(cres.getTextValue())) {
                    dval = "checked";
                    html = "<html><body><p><input type=\"checkbox\">" + dval + "</p></body></html>";
                }
                break;
            case "recordAsset":
            case "dropdown":
            case "radiogroup":
            case "sectionHeader":
            case "input":
                if (!isNull(cres) && !StringHelper.isNullorEmpty(cres.getTextValue())) {
                    dval = cres.getTextValue();
                    svg = "<svg xmlns=\"http://www.w3.org/2000/svg\">" + "<text x=\"5\" y=\"17\" font-size = " +
                            "\"12\" font-family=\"Sans,Arial,sans-serif\" >" + dval + "</text></svg>";
                    html = "<html><body><p>" + dval  + "</p></body></html>";
                }
                break;
            case "customDataCalculation":
            case "number":
                if (!isNull(cres) && !isNull(cres.getNumberValue()) && !StringHelper.isNullorEmpty(cres.getNumberValue().toString())) {
                    dval = cres.getNumberValue().toString();
                    svg = "<svg xmlns=\"http://www.w3.org/2000/svg\">" + "<text x=\"5\" y=\"17\" font-size = " +
                            "\"12\" font-family=\"Sans,Arial,sans-serif\" >" + dval + "</text></svg>";
                    html = "<html><body><p>" + dval  + "</p></body></html>";
                }
                break;
            case "timeControlled":
                svg = "<svg xmlns=\"http://www.w3.org/2000/svg\">\n" + "<text x=\"5\" y=\"17\" font-size = \"12\" font-family=\"Sans,Arial,sans-serif\" >"
                        + (cres != null ? dateTime.format(cres.getStartTime()) : "")
                        + "</text>\n" + "<text x=\"5\" y=\"29\" font-size = \"12\" font-family=\"Sans,Arial,sans-serif\" >"
                        + (cres != null ? dateTime.format(cres.getEndTime()) : "")
                        + "</text>\n" + "<text x=\"5\" y=\"41\" font-size = \"12\" font-family=\"Sans,Arial,sans-serif\" >"
                        + (cres != null ? cres.getElapsedTime().toString() : "") + "</text>\n" + "</svg>";
                html = "html><body><p>" +
                        "Start: " + (cres != null ? dateTime.format(cres.getStartTime()) : "") + "<br>" +
                        "End: " + (cres != null ? dateTime.format(cres.getEndTime()) : "") + "<br>" +
                        "Elapsed: " + (cres != null ? cres.getElapsedTime().toString() : "") +
                        "</p></body></html>";
                break;
            default:
                break;
        }
        dto.setSvg(svg);
        dto.setHtml(html);
    }

    @Transactional
    public void buildCustFields(String busUnit, List<UiElemRecDTO> custRec, List<CustomReportFieldDTO> customData, AttachmentManager attachMgr, String module, boolean getFat) throws SQLException {
        if (custRec != null && !custRec.isEmpty()) {
            for (UiElemRecDTO rec : custRec) {
                CustomReportFieldDTO dto = new CustomReportFieldDTO();
                dto.setLabel(rec.getLabel());
                if (rec.getData() != null) {
                    if (rec.getData().getAttachmentGrp() > 0) {
                        Session session = sessionFactory.getCurrentSession();
                        List<String> attachments = getAttachmentList(session,attachMgr,
                                new AttachmentRequestDTO(module, "A", rec.getData().getAttachmentGrp(), rec.getData().getBusinessUnit()), getFat);
                        dto.setAttachments(attachments);
                    }
                    buildCustomResults(busUnit, rec, dto, module);
                    if (!StringHelper.isNullorEmpty(dto.getHtml())) {
                        if("textarea".equals(rec.getElementType()) || "attachmentbarWithTextarea".equals(rec.getElementType())) {
                            String text = StringHelper.filterMemoTextForPdf(StringHelper.filterHtmlAddBodyHtml(dto.getHtml()));
                            dto.setMemoContent(utilService.getMemoTextForReportDTO(StringHelper.removeTrailingBrTagsFromText(text)));
                            // next line is for backward compatibility
                            dto.setHtml(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(dto.getHtml())));
                        }
                        customData.add(dto);
                    }
                }

            }
        }
    }

    public List<String> getLayoutViewId(LayoutViewDTO viewDto) {
        List<String> idList = new ArrayList<>();
        if (viewDto != null) {
            for (LayoutItemDTO item : viewDto.getItems()) {
                String fkey = item.getValueByKey("id");
                idList.add(fkey);
            }
        }
        return idList;
    }

    public List<Long> getCustomId(LayoutViewDTO viewDto) {
        List<Long> idList = new ArrayList<>();
        if (viewDto != null) {
            for (LayoutItemDTO item : viewDto.getItems()) {
                String fkey = item.getValueByKey("id");
                try {
                    long fkeyVal = Long.valueOf(fkey);
                    idList.add(fkeyVal);
                } catch (NumberFormatException e) {
                    // not a custom field, we ignore
                }
            }
        }
        return idList;
    }

    public List<Long> getCustomId(LayoutObjectDTO lay, String excludeView) {
        Set<Long> set = new HashSet<>();
        if (lay == null || lay.getViews() == null || lay.getViews().isEmpty()) {
            return new ArrayList<>();
        }
        for (LayoutViewDTO view : lay.getViews()) {
            if (StringUtils.isNotEmpty(excludeView) && excludeView.equals(view.getName()) ) {
                continue;
            }
            List<Long> l = getCustomId(view);
            set.addAll(l);
        }

        List<Long> response = new ArrayList<>();
        response.addAll(set);

        return response;
    }

    public List<DataSegmentForReportDTO> fillDataSegmentData(List<CustomElementDTO> customElements, List<CustomData> customElementsData, List <Long> attachmentList, String moduleName) throws SQLException {
        ArrayList<DataSegmentForReportDTO> dataSegmentFieldsList = new ArrayList<>();
        for (CustomElementDTO customElement : customElements) {
            CustomData customElementData = customElementsData.stream().filter(element -> element.getElementId() == customElement.getElementId()).findFirst().orElse(null);
            if (!isNull(customElementData)) {
                dataSegmentFieldsList.addAll(getFormattedCustomDataByType(customElement, customElementData, attachmentList, moduleName));
            }
        }
        return dataSegmentFieldsList;
    }

    public List<DataSegmentForReportDTO> getFormattedCustomDataByType(CustomElementDTO customElement, CustomData customElementData, List <Long> attachmentList, String moduleName) throws SQLException {
        ArrayList<DataSegmentForReportDTO> dataSegmentFieldsList = new ArrayList<>();
        DataSegmentForReportDTO dataSegmentForReport = new DataSegmentForReportDTO();
        dataSegmentForReport.setFieldLabel(customElement.getLabel());
        dataSegmentForReport.setAttachmentType(false);

        switch (customElement.getElementType()) {
            case "input":
            case "checkbox":
            case "dropdown":
            case "radiogroup":
                dataSegmentForReport.setFieldValue(customElementData.getTextValue());
                dataSegmentFieldsList.add(dataSegmentForReport);
                break;
            case "textarea":
                dataSegmentForReport.setFieldValue(this.getPrintableTextFromMtsn(moduleName, customElementData.getBusinessUnit(), customElementData.getTextMtsn())); // to be removed once all data segments are using MemoTextContent
                dataSegmentForReport.setMemoTextContent(this.getPrintableMemoTextDtoFromMtsn(moduleName, customElementData.getBusinessUnit(), customElementData.getTextMtsn()));
                dataSegmentFieldsList.add(dataSegmentForReport);
                break;
            case "attachmentbarWithTextarea":
                dataSegmentForReport.setFieldValue(this.getPrintableTextFromMtsn(moduleName, customElementData.getBusinessUnit(), customElementData.getTextMtsn())); // to be removed once all data segments are using MemoTextContent
                dataSegmentForReport.setMemoTextContent(this.getPrintableMemoTextDtoFromMtsn(moduleName, customElementData.getBusinessUnit(), customElementData.getTextMtsn()));
                if (customElementData.getAttachmentGrp() > 0) {
                    dataSegmentForReport.setAttachmentNames(getAttachmentFileNameList(customElementData.getAttachmentGrp(), customElementData.getBusinessUnit(), "A", moduleName));
                    dataSegmentForReport.setAttachmentType(true);
                    attachmentList.add(customElementData.getAttachmentGrp());
                }
                dataSegmentFieldsList.add(dataSegmentForReport);
                break;
            case "number":
                if (!isNull(customElementData.getNumberValue())) {
                    dataSegmentForReport.setFieldValue(customElementData.getNumberValue().toString());
                }
                dataSegmentFieldsList.add(dataSegmentForReport);
                break;
            case "date":
            case "datetime":
                if (!isNull(customElementData.getDateValue())) {
                    dataSegmentForReport.setFieldValue(formatDateToString(customElementData.getDateValue()));
                }
                dataSegmentFieldsList.add(dataSegmentForReport);
                break;
            case "timeControlled":
                dataSegmentFieldsList.add(dataSegmentForReport);
                dataSegmentForReport = new DataSegmentForReportDTO(getLabelsForTimeControlledDataSegment("startTime"), formatDateToString(customElementData.getStartTime()));
                dataSegmentFieldsList.add(dataSegmentForReport);
                dataSegmentForReport = new DataSegmentForReportDTO(getLabelsForTimeControlledDataSegment("endTime"), formatDateToString(customElementData.getEndTime()));
                dataSegmentFieldsList.add(dataSegmentForReport);
                dataSegmentForReport = new DataSegmentForReportDTO(getLabelsForTimeControlledDataSegment("elaspedTime"),
                        isNull(customElementData.getElapsedTime()) ? null : customElementData.getElapsedTime().toString());
                dataSegmentFieldsList.add(dataSegmentForReport);
                JsonFactory factory = new JsonFactory();
                JsonParser parser  = null;
                try {
                    parser = factory.createParser(customElement.getAttributes());
                    while(!parser.isClosed()){
                        JsonToken jsonToken = parser.nextToken();

                        if(JsonToken.FIELD_NAME.equals(jsonToken)){
                            String fieldName = parser.getCurrentName();
                            System.out.println(fieldName);
                            jsonToken = parser.nextToken();
                            if ("duration".equals(fieldName) || "minDuration".equals(fieldName) || "maxDuration".equals(fieldName)) {
                                dataSegmentForReport = new DataSegmentForReportDTO(getLabelsForTimeControlledDataSegment(fieldName), parser.getValueAsString());
                                dataSegmentFieldsList.add(dataSegmentForReport);
                            }
                        }
                    }
                } catch (IOException e) {
                    e.printStackTrace();
                }
                break;
            default:
                break;

        }
        return dataSegmentFieldsList;
    }

    public static String formatDateToString(Date date) {
        if(date == null) {
            return "";
        }
        return new SimpleDateFormat("MM/dd/yyyy HH:mm:ss").format(date);
    }

    private String getLabelsForTimeControlledDataSegment(String fieldName){
        switch(fieldName) {
            case "startTime":
                return "Start Time";
            case "endTime":
                return "End Time";
            case "elaspedTime":
                return "Elapsed Time(in Minutes)";
            case "minDuration":
                return "Minimum Duration";
            case "maxDuration":
                return "Maximum Duration";
            case "duration":
                return "Duration";
            default:
                return fieldName;
        }
    }

    public BufferedImage getCompanyLogo() throws IOException {
        BufferedImage image = null;
        byte imageArray[] = userInfo.getReportHeaderImage();
        if(imageArray != null){
            InputStream companyLogoStream = new ByteArrayInputStream(imageArray);
            image = ImageIO.read(companyLogoStream);
        }
        return image;
    }

    public String getBlankLines(Long limit){
        String response = "";
        if(!isNull(limit)){
            for(int i=0; i< limit; i++){
                response += "<br>";
            }
        }
        return response;
    }

    public String getTextForReport(Long mtsn, String businessUnit, boolean shouldPrint, String module, String rStatus){
        String response = "";
        mtsn = !isNull(mtsn) ? mtsn : 0;
        if(shouldPrint){
            response = StringHelper.filterMemoTextForPdf(memoService.getMemoText(new MemoRequestDTO(module, rStatus,
                    !isNull(mtsn) ? mtsn : 0), businessUnit, false).getMemoHtml());
        }
        return !isNull(response) ? response : "";
    }

    public ReportResponseDTO exportGanttChart(GanttChartExportRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();

        JRBeanCollectionDataSource headerFieldsData = new JRBeanCollectionDataSource(request.getHeaderFields());
        JRBeanCollectionDataSource footerFieldsData = new JRBeanCollectionDataSource(request.getFooterFields());
        JRBeanCollectionDataSource ganttTaskDataSource = new JRBeanCollectionDataSource(prepareTasksForNoScheduleBar(convertMilestones(request.getGanttChartTaskData())));

        Map<String, Object> parameters = new HashMap<>();
        parameters.put("taskData", ganttTaskDataSource);
        parameters.put("headerFieldsData", headerFieldsData);
        parameters.put("footerFieldsData", footerFieldsData);

        /* Using compiled version(.jasper) of Jasper report to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "ganttChart" + File.separator + "ganttChart.jasper";
        JRFileVirtualizer virtualizer = createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            exportToPdf(jasperPrint, response, "Gantt.pdf");
        } finally {
            virtualizer.cleanup();
        }
        return response;
    }

    private List<GanttChartDataDTO> convertMilestones(List<GanttChartDataDTO> taskData){
        taskData.forEach(task -> {
            if(task.getStart() != null && task.getStart().equals(task.getEnd())) {
                task.setEnd(dateUtils.addDay(task.getEnd(), 1));
                task.setColor("#990c99");
            }
        });
        return taskData;
    }

    public ReportResponseDTO triplesToReportResponse(String tempName, String zipName, List<Triple<String, ReportResponseDTO, AttachmentManager>> reports) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        if (reports.size() == 1 && reports.get(0).getRight().size() == 0) {
            response = reports.get(0).getMiddle();
        } else {
            File tempFolder = new File(tempName);
            File zipFolder = new File(zipName);
            if (zipFolder.mkdirs() && tempFolder.exists() && tempFolder.canWrite() ) {
                for (Triple<String, ReportResponseDTO, AttachmentManager> triple : reports) {
                    AttachmentManager attachMgr = triple.getRight();
                    ReportResponseDTO responsePdf = triple.getMiddle();
                    String attachFolderName = triple.getLeft();

                    // write PDF
                    OutputStream pdfOutStream = new FileOutputStream(zipFolder + File.separator + responsePdf.getFilename());
                    if (responsePdf.getAttachment() != null) {
                        pdfOutStream.write(responsePdf.getAttachment());
                    }
                    pdfOutStream.close();

                    // if attachments, create attachment folder and write them there
                    if (attachMgr.size() > 0) {
                        File insideFolder = new File(zipName + File.separator + attachFolderName);
                        if (insideFolder.mkdir()) {
                            for (int i = 0; i < attachMgr.size(); i++) {
                                OutputStream attachOutStream = null;
                                try {
                                    attachOutStream = new FileOutputStream(zipName + File.separator + attachFolderName + File.separator + attachMgr.getNewName(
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
                        } else {
                            //TODO
                            throw new IOException("No write permission: " + insideFolder.getAbsolutePath());
                        }
                    }
                }
                // all written, wrap it up
                ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(zipName + ".zip"));
                this.convertToZipIncludingSubFolders(zipFolder, reportZip, tempName);
                reportZip.close();
                File zipFile = new File(zipName + ".zip");
                byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());
                response.setAttachment(zipByteArr);
                response.setFilename(zipName + ".zip");
                if (zipFolder.exists()) {
                    FileUtils.forceDelete(zipFolder);
                }
                if (zipFile.exists()) {
                    FileUtils.forceDelete(zipFile);
                }
            } else {
                //TODO
                throw new IOException("No write permission: " + tempFolder.getAbsolutePath());
            }
        }

        return response;
    }

    public List<SpecificInstructionEditorDTO> prepareTextImageAndCustomDataOfSpecificInstForReport(List<MemoTextForReportDTO> memoTextForReportDTOList,
                                                                                                   CustomElementGetResponseDTO customElementResponse,
                                                                                                   long operationPkForOperationTimeLapse, String reportFrom, Long modulePk) {
        return prepareTextImageAndCustomDataOfSpecificInstForReport(memoTextForReportDTOList, customElementResponse,
                                                                    operationPkForOperationTimeLapse, reportFrom, modulePk, 0L);
    }

    public List<SpecificInstructionEditorDTO> prepareTextImageAndCustomDataOfSpecificInstForReport(List<MemoTextForReportDTO> memoTextForReportDTOList,
                                                                                               CustomElementGetResponseDTO customElementResponse,
                                                                                               long operationPkForOperationTimeLapse, String reportFrom, Long modulePk, Long stepSn) {
        List<SpecificInstructionEditorDTO> specificInstructionEditorDTOList = new ArrayList<>();
        for (MemoTextForReportDTO memoTextForReportDTO : memoTextForReportDTOList) {
            SpecificInstructionEditorDTO specInstructEditorDTO = new SpecificInstructionEditorDTO();
            // Convert single memo to list for rich text subreport
            specInstructEditorDTO.setMemoTextContent(java.util.Arrays.asList(memoTextForReportDTO));
            if (!StringHelper.isNullorEmpty(memoTextForReportDTO.getText())) {
                specInstructEditorDTO.setText(StringHelper.replaceUnsupportedHtmlTagsInJasper(memoTextForReportDTO.getText()));
            } else if (memoTextForReportDTO.getHtmlTable() != null) {
                specInstructEditorDTO.setHtmlTable(memoTextForReportDTO.getHtmlTable());
            } else if (memoTextForReportDTO.getImage() != null) {
                specInstructEditorDTO.setImage(memoTextForReportDTO.getImage());
            } else if (memoTextForReportDTO.getCustomElementId() != null) {
                CustomElementDTO element = customElementResponse.getElements().stream()
                        .filter(record -> record.getElementId() == memoTextForReportDTO.getCustomElementId())
                        .findFirst().orElse(null);
                if (element != null) {
                    specInstructEditorDTO = getPreparedSpecInstDTOForReport(element, operationPkForOperationTimeLapse,
                            reportFrom, modulePk, stepSn);
                }
            }
            if (!StringHelper.isNullorEmpty(specInstructEditorDTO.getText()) || !StringHelper.isNullorEmpty(specInstructEditorDTO.getHtmlTable()) || specInstructEditorDTO.getImage() != null || specInstructEditorDTO.getDataSegmentTypesDTO() != null) {
                specificInstructionEditorDTOList.add(specInstructEditorDTO);
            }
        }
        return specificInstructionEditorDTOList;
    }

    public SpecificInstructionEditorDTO getPreparedSpecInstDTOForReport(CustomElementDTO element, long operationPkForOperationTimeLapse,
                                                                        String reportFrom, Long modulePk, Long stepSn) {
        SpecificInstructionEditorDTO specInstructEditorDTO = new SpecificInstructionEditorDTO();
        List<DataSegmentTypeReportDTO> dataSegmentTypeReportDTOList = new ArrayList<>();
        SnCustomData customData = getCustomData(stepSn, element.getElementId(), element.getBusinessUnit(), element.getScreenName());
        dataSegmentTypeReportDTOList.add(getFormattedCustomDataForReport(element, operationPkForOperationTimeLapse,
                reportFrom, customData, null, null, null, modulePk));
        specInstructEditorDTO.setDataSegmentTypesDTO(dataSegmentTypeReportDTOList);
        return specInstructEditorDTO;
    }

    private boolean isOnlyLabelValueTypeDataSegment(String elementType) {
        return ("input".equals(elementType) || "dropdown".equals(elementType) || "number".equals(elementType)
                || "date".equals(elementType) || "datetime".equals(elementType));
    }

    private void prepareLabelValueTypeDataSegment(CustomElementDTO element, DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                  SnCustomData customData) {

        LabelValuePairDTO labelValuePairDTO = new LabelValuePairDTO(element.getLabel(),
                getValueForSingleValueCustomElement(customData, element.getElementType()), element.getElementType());
        List<LabelValuePairDTO> labelValuePairDTOList = new ArrayList<>();
        labelValuePairDTOList.add(labelValuePairDTO);
        dataSegmentTypeReportDTO.setFieldLabelAndValueList(labelValuePairDTOList);
    }

    private void prepareTextBoxAndAttachmentTypeDataSegment(CustomElementDTO element, DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                            SnCustomData customData) {
        TextBoxAndAttachmentTypeDTO textBoxAndAttachmentTypeDTO = new TextBoxAndAttachmentTypeDTO();
        List<TextBoxAndAttachmentTypeDTO> textBoxAndAttachmentTypeDTOList = new ArrayList<>();
        textBoxAndAttachmentTypeDTO.setTextBoxLabel(element.getLabel());

        if ("attachmentbarWithTextarea".equals(element.getElementType())) {
            textBoxAndAttachmentTypeDTO.setShowAttachmentsBool(true);

            if (!isNull(customData) && customData.getAttachmentGrp() > 0L) {
                try {
                    AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO("SN", "A", customData.getAttachmentGrp(), customData.getBusinessUnit());
                    List<AttachmentResponseDTO> attachmentResponseList = attachmentsDAO.getAttachmentList(attachmentRequest);
                    if (!isNull(attachmentResponseList) && !attachmentResponseList.isEmpty()) {
                        List<String> fileNames = new ArrayList<>();
                        for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                            fileNames.add(attachmentResponse.getFilename());
                        }
                        textBoxAndAttachmentTypeDTO.setFileNames(fileNames);
                        collectCustomDataAttachmentGroup(attachmentRequest);
                    }
                } catch (SQLException ex) {
                    logger.error(ex.getMessage(), ex);
                }
            }
        }

        if (!isNull(customData) && customData.getTextMtsn() > 0L) {
            // Handle custom memo text data to support rich text subreport
            List<MemoTextForReportDTO> memoTextContent = this.getPrintableMemoTextDtoFromMtsn("SN", customData.getBusinessUnit(), customData.getTextMtsn());
            textBoxAndAttachmentTypeDTO.setMemoTextContent(memoTextContent);
            MemoRequestDTO memoReq = memoService.createMemoRequestDTO("SN", customData.getTextMtsn(), customData.getBusinessUnit());
            textBoxAndAttachmentTypeDTO.setTextBoxValue(StringHelper.replaceUnsupportedHtmlTagsInJasper(memoService.getMemoText(memoReq, customData.getBusinessUnit()).getMemoHtml()));
        }

        textBoxAndAttachmentTypeDTOList.add(textBoxAndAttachmentTypeDTO);

        dataSegmentTypeReportDTO.setTextboxValueAndAttachmentList(textBoxAndAttachmentTypeDTOList);
    }

    private void prepareCheckboxAndSectionHeaderTypeDataSegment(CustomElementDTO element, DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                                SnCustomData customData) {
        CheckboxAndSectionHeaderTypeDTO checkboxAndSectionHeaderTypeDTO = new CheckboxAndSectionHeaderTypeDTO();
        List<CheckboxAndSectionHeaderTypeDTO> checkboxAndSectionList = new ArrayList<>();
        if ("checkbox".equals(element.getElementType())) {
            checkboxAndSectionHeaderTypeDTO.setCheckboxLabel(element.getLabel());
            checkboxAndSectionHeaderTypeDTO.setCheckboxCheckedBool("T".equals(getValueForSingleValueCustomElement(customData, element.getElementType())));
            checkboxAndSectionHeaderTypeDTO.setCheckboxTypeSegBool(true);
        } else {
            checkboxAndSectionHeaderTypeDTO.setSectionHeaderLabel(element.getLabel());
            checkboxAndSectionHeaderTypeDTO.setSectionHeaderTypeSegBool(true);
        }
        checkboxAndSectionList.add(checkboxAndSectionHeaderTypeDTO);
        dataSegmentTypeReportDTO.setCheckboxAndSectionHeaderList(checkboxAndSectionList);
    }

    private void prepareRecordAssetTypeDataSegment(CustomElementDTO element, DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                   List <SnAssetCustomData>  assetCustomData) {
        String attributes = element.getAttributes();
        ObjectMapper mapper = new ObjectMapper();
        try {
            JsonNode attributesJson = mapper.readTree(attributes);
            if (attributesJson != null) {
               String assetType = attributesJson.get("assetInputType") != null ? attributesJson.get("assetInputType").textValue() : null;
               JsonNode recordAssetGroupList = attributesJson.get("recordAssetGroupsGrid");
                List<LabelValuePairDTO> labelValuePairDTOList = new ArrayList<>();
                Set<String> groupNames = new HashSet<>();
                if (recordAssetGroupList != null) {
                    for (int i = 0; i < recordAssetGroupList.size(); i++) {
                        long groupNo = recordAssetGroupList.get(i).get("groupNo") != null ? recordAssetGroupList.get(i).get("groupNo").longValue() : 0L;
                        SnAssetCustomData assetRecord = null;
                        if (!isNull(assetCustomData) && !assetCustomData.isEmpty()) {
                            assetRecord = assetCustomData.stream().filter(rec -> rec.getGroupNo() == groupNo).findAny().orElse(null);
                        }
                        String groupName = recordAssetGroupList.get(i).get("groupName") != null ? recordAssetGroupList.get(i).get("groupName").textValue() : "";
                        if (!isNull(assetRecord)) {
                            if (groupNames.contains(groupName)) {
                                labelValuePairDTOList.removeIf(obj -> obj.getFieldLabel().contains(groupName));
                            }
                            groupNames.add(groupName);
                            LabelValuePairDTO labelValuePairDTO = prepareLabelValuePairDTO(assetType,recordAssetGroupList.get(i),assetRecord);
                            labelValuePairDTOList.add(labelValuePairDTO);
                        } else if (!groupNames.contains(groupName)) {
                            groupNames.add(groupName);
                            LabelValuePairDTO labelValuePairDTO = prepareLabelValuePairDTO(assetType,recordAssetGroupList.get(i),null);
                            labelValuePairDTOList.add(labelValuePairDTO);
                        }
                    }
               }else if(assetType.toLowerCase().equals("undefined")){
                    LabelValuePairDTO labelValuePairDTO = new LabelValuePairDTO(element.getLabel(), "");
                    labelValuePairDTOList.add(labelValuePairDTO);

                }
               dataSegmentTypeReportDTO.setFieldLabelAndValueList(labelValuePairDTOList);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
        }
    }

    private void prepareSpcDataTypeDataSegment(CustomElementDTO element, DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                               SfeBatchRecords batchRecord) {
        SpcDataEntryTypeDTO spcDto = new SpcDataEntryTypeDTO();
        List<SpcDataEntryTypeDTO> spcDtoList = new ArrayList<>();
        String attributes = element.getAttributes();
        ObjectMapper mapper = new ObjectMapper();
        try {
            JsonNode attributesJson = mapper.readTree(attributes);
            spcDto.setSegmentName(element.getLabel());
            if (attributesJson != null) {
                spcDto.setMinimum(attributesJson.get("minimum") != null ? attributesJson.get("minimum").asText() : "");
                spcDto.setTarget(attributesJson.get("target") != null ? attributesJson.get("target").asText() : "");
                spcDto.setMaximum(attributesJson.get("maximum") != null ? attributesJson.get("maximum").asText() : "");
                spcDto.setSampleQty(attributesJson.get("sampleQty") != null ? attributesJson.get("sampleQty").asText() : "");
                spcDto.setCritCodeSeq(attributesJson.get("spcCritSn") != null ? attributesJson.get("spcCritSn").asText() : "");
                spcDto.setSampleMethod(attributesJson.get("sampleMethod") != null ? attributesJson.get("sampleMethod").asText() : "");
                spcDto.setSampleSize(attributesJson.get("sampleSize") != null ? attributesJson.get("sampleSize").asText() : "");
            }

            if (!isNull(batchRecord)) {
                BigDecimal sampleQty = batchRecord.getQuantity().multiply(StringUtils.isNumeric(spcDto.getSampleSize()) ? 
                        BigDecimal.valueOf(Long.parseLong(spcDto.getSampleSize())) : BigDecimal.valueOf(0L));
                spcDto.setSampleQty(sampleQty.toString());
            }

            spcDtoList.add(spcDto);
            dataSegmentTypeReportDTO.setSpcDataEntryList(spcDtoList);
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
        }
    }

    private void prepareTimeControlledTypeDataSegment(CustomElementDTO element, DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                      SnCustomData customData) {
        TimeDurationTypeDTO timeDurationTypeDTO = new TimeDurationTypeDTO();
        List<TimeDurationTypeDTO> timeDurationTypeDTOList = new ArrayList<>();
        String attributes = element.getAttributes();
        ObjectMapper mapper = new ObjectMapper();
        try {
            JsonNode attributesJson = mapper.readTree(attributes);
            timeDurationTypeDTO.setTimeDurationLabel(element.getLabel());
            if (attributesJson != null) {
                timeDurationTypeDTO.setStartTime(attributesJson.get("startTime") != null ? attributesJson.get("startTime").asText() : "");
                timeDurationTypeDTO.setEndTime(attributesJson.get("endTime") != null ? attributesJson.get("endTime").asText() : "");
                timeDurationTypeDTO.setElapsedTime(attributesJson.get("elapsedTime") != null ? attributesJson.get("elapsedTime").asText() : "");
                timeDurationTypeDTO.setDuration(attributesJson.get("duration") != null ? attributesJson.get("duration").asText() : "");
                timeDurationTypeDTO.setMinDuration(attributesJson.get("minDuration") != null ? attributesJson.get("minDuration").asText() : "");
                timeDurationTypeDTO.setMaxDuration(attributesJson.get("maxDuration") != null ? attributesJson.get("maxDuration").asText() : "");

                if (!isNull(customData)) {
                    timeDurationTypeDTO.setStartTime(isNull(customData.getStartTime()) ? "" : customData.getStartTime().toString());
                    timeDurationTypeDTO.setEndTime(isNull(customData.getEndTime()) ? "" : customData.getEndTime().toString());
                    timeDurationTypeDTO.setElapsedTime(isNull(customData.getElapsedTime()) ? "" : customData.getElapsedTime().toString());
                }
            }
            timeDurationTypeDTOList.add(timeDurationTypeDTO);
            dataSegmentTypeReportDTO.setTimeDurationList(timeDurationTypeDTOList);
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
        }
    }

    private void prepareRadioGroupTypeDataSegment(CustomElementDTO element, DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                  SnCustomData customData) {
        List<RadioSelectTypeDTO> radioSelectTypeDtoList = new ArrayList<>();
        String attributes = element.getAttributes();
        ObjectMapper mapper = new ObjectMapper();
        String selectedOption = getValueForSingleValueCustomElement(customData, element.getElementType());
        try {
            List<RadioOptionsSubReportDTO> radioOptionList = new ArrayList<>();
            JsonNode attributesJson = mapper.readTree(attributes);
            if(attributesJson != null) {
                radioOptionList = getRadioOptions(attributesJson, selectedOption);
            }
            RadioSelectTypeDTO radioSelectTypeDto = new RadioSelectTypeDTO();
            radioSelectTypeDto.setRadioSelectLabel(element.getLabel());
            radioSelectTypeDto.setRadioOptionList(radioOptionList);
            radioSelectTypeDtoList.add(radioSelectTypeDto);
            dataSegmentTypeReportDTO.setRadioSelectList(radioSelectTypeDtoList);
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
        }
    }

    private List<RadioOptionsSubReportDTO> getRadioOptions(JsonNode attributesJson, String selectedOption) {
        List<RadioOptionsSubReportDTO> radioOptionList = new ArrayList<>();
        JsonNode optionsList = attributesJson.get("radioGroupOptions");
        if (optionsList != null) {
            for (int i = 0; i < optionsList.size(); i++) {
                JsonNode option = optionsList.get(i);
                RadioOptionsSubReportDTO radioOption = new RadioOptionsSubReportDTO();
                radioOption.setRadioOptionValue(option != null ? option.asText() : "");
                radioOption.setRadioOptionCheckedBool(selectedOption.trim().equals(radioOption.getRadioOptionValue().trim()));
                radioOptionList.add(radioOption);
            }
        }
        return radioOptionList;
    }

    private void preparecustomDataCalTypeDataSegment(CustomElementDTO element, DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                     SnCustomData customData, String batchNumber) {
        List<CustomDataCalculationTypeDTO> customDataCalDtoList = new ArrayList<>();

        String attributes = "";
        if (!isNull(customData) && !StringHelper.isNullorEmpty(batchNumber)) {
            try {
                GetCustomDataCalcRunTimeDataForSnRequestDTO customDataCalcDataRequest = new GetCustomDataCalcRunTimeDataForSnRequestDTO(customData.getSnsn(),
                        element.getElementId(), batchNumber, customData.getBusinessUnit());
                GetCustomDataCalcRunTimeDataForSnResponseDTO customDataCalcDataRequestResponse = customDataCaptureService.getCustomDataCalcRunTimeDataForSn(customDataCalcDataRequest);
                attributes = customDataCalcDataRequestResponse.getCustomData().getCustomDataCalc();
            } catch (Exception ex) {
                logger.error(ex.getMessage(), ex);
            }
        } else {
            attributes = element.getAttributes();
        }

        ObjectMapper mapper = new ObjectMapper();
        try {
            JsonNode attributesJson = mapper.readTree(attributes);
            if(attributesJson != null) {
                JsonNode customGrid = attributesJson.get("customGrid");
                for (int i = 0; i < customGrid.size(); i++) {
                    JsonNode gridRow = customGrid.get(i);
                    CustomDataCalculationTypeDTO customDataCalDto = new CustomDataCalculationTypeDTO();
                    customDataCalDto.setIdentifier(gridRow.get("identifier") != null ? gridRow.get("identifier").asText() : "");
                    customDataCalDto.setDisplayOrder(gridRow.get("displayOrder") != null ? gridRow.get("displayOrder").asText() : "");
                    customDataCalDto.setFinalChekbox(gridRow.get("finalChekbox") != null ? gridRow.get("finalChekbox").asText() : "");
                    customDataCalDto.setValueDesc(gridRow.get("valueDesc") != null ? gridRow.get("valueDesc").asText() : "");
                    customDataCalDto.setRetrievalMethod(gridRow.get("retrievalMethod") != null ? gridRow.get("retrievalMethod").asText() : "");
                    customDataCalDto.setToleranceMax(gridRow.get("toleranceMax") != null ? gridRow.get("toleranceMax").asText() : "");
                    customDataCalDto.setDeviceId(gridRow.get("deviceId") != null ? gridRow.get("deviceId").asText() : "");
                    customDataCalDto.setToleranceMin(gridRow.get("toleranceMin") != null ? gridRow.get("toleranceMin").asText() : "");
                    customDataCalDto.setFormula(gridRow.get("formula") != null ? gridRow.get("formula").asText() : "");
                    customDataCalDto.setMeasure(gridRow.get("measure") != null ? gridRow.get("measure").asText() : "");
                    customDataCalDtoList.add(customDataCalDto);
                }
            }
            dataSegmentTypeReportDTO.setCustomDataCalList(customDataCalDtoList);
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
        }
    }

    private void prepareTimeLapseEventTypeDataSegment(CustomElementDTO element,
                                                      DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                      long operationPkForOperationTimeLapse, Long modulePk) {
        List<TimeLapseEventTypeDTO> timeLapseEventTypeDtoList = new ArrayList<>();
            String attributes = element.getAttributes();
            ObjectMapper mapper = new ObjectMapper();
            try {
                JsonNode attributesJson = mapper.readTree(attributes);
                if (attributesJson != null) {
                    for(int i = 0; i < attributesJson.size(); i++) {
                        TimeLapseEventTypeDTO timeLapseDto = new TimeLapseEventTypeDTO();
                        timeLapseDto.setTimeLapseEventLabel(element.getLabel());
                        JsonNode gridRow = attributesJson.get(i);
                        if (gridRow != null) {
                            populateTimeLapseGridRow(timeLapseDto, gridRow, operationPkForOperationTimeLapse, element.getGUiElementsPk(), modulePk);
                        }
                        timeLapseDto.setShowFrameBool(false);
                        timeLapseEventTypeDtoList.add(timeLapseDto);
                    }
                }
                dataSegmentTypeReportDTO.setTimeLapseEventList(timeLapseEventTypeDtoList);
            } catch (Exception ex) {
                logger.error(ex.getMessage(), ex);
            }
    }

    private void setValuesFromAttributesForTimeLepas(TimeLapseEventTypeDTO timeLapseDto, JsonNode gridRow, GUiElements uiElement) {
        timeLapseDto.setSegmentName(uiElement.getLabel());
        timeLapseDto.setSegmentType(uiElement.getElementType());
        timeLapseDto.setMaxDuration(gridRow.get("maxDuration") != null ? gridRow.get("maxDuration").asText() : null);
        timeLapseDto.setMinDuration(gridRow.get("minDuration") != null ? gridRow.get("minDuration").asText() : null);
        timeLapseDto.setWarnMinutes(gridRow.get("warnMinutes") != null ? gridRow.get("warnMinutes").asText() : null);
        timeLapseDto.setWarnPriorToFailure(gridRow.get("warnPriorToFailure") != null ? gridRow.get("warnPriorToFailure").asText() : null);
    }

    private void setValuesForTimeLepasFromOperationTimeLepas(TimeLapseEventTypeDTO timeLapseDto, OperationTimeLapseData operationTimeLapseRecord) {
        GOperation operation = null;
        if (operationTimeLapseRecord != null) {
            operation = operationDAO.getOperation(operationTimeLapseRecord.getOperationCodeCollectionPk());
        }
        timeLapseDto.setStepOrder(operationTimeLapseRecord != null ? String.valueOf(operationTimeLapseRecord.getStepOrder()) : "0");
        timeLapseDto.setSubStepOrder(operationTimeLapseRecord != null ? String.valueOf(operationTimeLapseRecord.getSubStepOrder()) : "0");
        timeLapseDto.setOperationCodeCollectionPk(operation != null ? operation.getOperationCode() : "");
    }

    public String getValueForSingleValueCustomElement(SnCustomData snCustomData, String elementType) {
        if (isNull(snCustomData)) {
            return "";
        } else {
            switch (elementType) {
                case "number":
                    return isNull(snCustomData.getNumberValue()) ? "" : snCustomData.getNumberValue().stripTrailingZeros().toPlainString();
                case "date":
                    SimpleDateFormat dateFormat= new SimpleDateFormat("yyyy-MM-dd");
                    return isNull(snCustomData.getDateValue()) ? "" : dateFormat.format(snCustomData.getDateValue());
                case "datetime":
                    return isNull(snCustomData.getDateValue()) ? "" : snCustomData.getDateValue().toString();
                case "input":
                case "dropdown":
                case "checkbox":
                case "radiogroup":
                    return snCustomData.getTextValue();
                default:
                    return "";
            }
        }
    }

    public DataSegmentTypeReportDTO getFormattedCustomDataForReport(CustomElementDTO element, long operationPkForOperationTimeLapse,
                                                                        String reportFrom, SnCustomData customData,
                                                                        List <SnAssetCustomData> assetCustomData, SfeBatchRecords batchRecord,
                                                                        TimeLapseOperationDataResponseDTO timeLapseOperationData, Long modulePk) {
        DataSegmentTypeReportDTO dataSegmentTypeReportDTO = new DataSegmentTypeReportDTO();

        if (isOnlyLabelValueTypeDataSegment(element.getElementType())) {
            prepareLabelValueTypeDataSegment(element, dataSegmentTypeReportDTO, customData);
        } else if ("textarea".equals(element.getElementType()) || "attachmentbarWithTextarea".equals(element.getElementType())) {
            prepareTextBoxAndAttachmentTypeDataSegment(element, dataSegmentTypeReportDTO, customData);
        } else if ("checkbox".equals(element.getElementType()) || "sectionHeader".equals(element.getElementType())) {
            prepareCheckboxAndSectionHeaderTypeDataSegment(element, dataSegmentTypeReportDTO, customData);
        } else if ("recordAsset".equals(element.getElementType())) {
            prepareRecordAssetTypeDataSegment(element, dataSegmentTypeReportDTO, assetCustomData);
        } else if ("spcDataEntry".equals(element.getElementType())) {
            prepareSpcDataTypeDataSegment(element, dataSegmentTypeReportDTO, batchRecord);
        } else if ("timeControlled".equals(element.getElementType())) {
            prepareTimeControlledTypeDataSegment(element, dataSegmentTypeReportDTO, customData);
        } else if ("radiogroup".equals(element.getElementType())) {
            prepareRadioGroupTypeDataSegment(element, dataSegmentTypeReportDTO, customData);
        } else if ("customDataCalculation".equals(element.getElementType())) {
            preparecustomDataCalTypeDataSegment(element, dataSegmentTypeReportDTO, customData,
                    isNull(batchRecord) ? null : batchRecord.getBatchNumber());
        } else if ("timeLapseEvent".equals(element.getElementType())) {
            if ("workOrderTravelerReport".equals(reportFrom)) {
                List<TimeLapseEventTypeDTO> timeLapseEventTypeDtoList = new ArrayList<>();
                TimeLapseEventTypeDTO timeLapseDto = new TimeLapseEventTypeDTO();
                timeLapseDto.setShowFrameBool(true);
                timeLapseEventTypeDtoList.add(timeLapseDto);
                dataSegmentTypeReportDTO.setTimeLapseEventList(timeLapseEventTypeDtoList);
            } else if ("shopData".equals(reportFrom)) {
                prepareTimeLapseEventTypeDataSegmentForShopData(element, dataSegmentTypeReportDTO, operationPkForOperationTimeLapse,
                        timeLapseOperationData, customData, modulePk);
            } else {
                prepareTimeLapseEventTypeDataSegment(element, dataSegmentTypeReportDTO, operationPkForOperationTimeLapse, modulePk);
            }
        }
        return dataSegmentTypeReportDTO;
    }

    private void prepareTimeLapseEventTypeDataSegmentForShopData(CustomElementDTO element,
                                                                 DataSegmentTypeReportDTO dataSegmentTypeReportDTO,
                                                                 long operationPkForOperationTimeLapse,
                                                                 TimeLapseOperationDataResponseDTO timeLapseOperationData,
                                                                 SnCustomData customData, Long modulePK) {
        List<TimeLapseEventTypeDTO> timeLapseEventTypeDtoList = new ArrayList<>();
        String attributes = element.getAttributes();
        ObjectMapper mapper = new ObjectMapper();
        try {
            JsonNode attributesJson = mapper.readTree(attributes);
            TimeLapseEventTypeDTO timeLapseDto = new TimeLapseEventTypeDTO();
            timeLapseDto.setTimeLapseEventLabel(element.getLabel());
            if (attributesJson != null && attributesJson.size() > 1) {
                    JsonNode gridRow = attributesJson.get(1);
                    if (gridRow != null) {
                        populateTimeLapseGridRow(timeLapseDto, gridRow, operationPkForOperationTimeLapse, element.getGUiElementsPk(), modulePK);
                    }
                    if (!isNull(timeLapseOperationData)) {
                        populateTimeLapseValuesFromSavedData(timeLapseDto, timeLapseOperationData);
                    }
                    timeLapseDto.setShowFrameBool(true);
                    timeLapseDto.setEndTime(!isNull(customData) ? customData.getDateValue().toString() : null);
                    timeLapseEventTypeDtoList.add(timeLapseDto);
            }
            dataSegmentTypeReportDTO.setTimeLapseEventList(timeLapseEventTypeDtoList);
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
        }
    }

    private void populateTimeLapseValuesFromSavedData(TimeLapseEventTypeDTO timeLapseEvent, TimeLapseOperationDataResponseDTO timeLapseOperationData) {
        TimeLapseOperationDataRowDTO dateTimeRow = timeLapseOperationData.getDateTimeRow();
        timeLapseEvent.setCollectOperationCode(dateTimeRow.getSegmentName());
        timeLapseEvent.setCollectSegmentName(dateTimeRow.getSegmentType());
        timeLapseEvent.setCollectStepOrder(Long.toString(dateTimeRow.getStepOrder()));
        timeLapseEvent.setCollectSubStepOrder(Long.toString(dateTimeRow.getSubStepOrder()));
        timeLapseEvent.setOperationCodeCollectionPk(dateTimeRow.getOperationCode());
        timeLapseEvent.setCompletionDate(!isNull(timeLapseOperationData.getCompletionDate()) ? timeLapseOperationData.getCompletionDate().toString() : "");
        timeLapseEvent.setBatchNumber(timeLapseOperationData.getBatchNumber());
    }

    private void populateTimeLapseGridRow(TimeLapseEventTypeDTO timeLapseDto, JsonNode gridRow, long operationPkForOperationTimeLapse, long timeLapseElementPk, Long modulePk) {
        GUiElements uiElement = customElementDAO.getUiElementByPk(gridRow.get("elementsPk").asLong());
        List<OperationTimeLapseData> operationTimeLapseList = customElementDAO.getOperationTimeLapseList(operationPkForOperationTimeLapse, timeLapseElementPk, modulePk);
        if(operationTimeLapseList == null || operationTimeLapseList.isEmpty()) {
            operationTimeLapseList = customElementDAO.getOperationTimeLapseList(operationPkForOperationTimeLapse, timeLapseElementPk, null);
        }
        OperationTimeLapseData operationTimeLapseRecord = operationTimeLapseList.stream()
                .filter(item -> item.getDataSegmentPk() == uiElement.getGUiElementsPk())
                .findFirst().orElse(null);
        setValuesFromAttributesForTimeLepas(timeLapseDto, gridRow, uiElement);
        setValuesForTimeLepasFromOperationTimeLepas(timeLapseDto, operationTimeLapseRecord);
    }

    public List<UiElemRecDTO> getCustomElementsWithoutDrawerElements( String screenName, String drawerView, String typeCode, long typeRev, String businessUnit, List<UiElemRecDTO> custRec) {

        List<Long> excludeCustom = new ArrayList<Long>();
        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject(screenName, typeCode, typeRev, businessUnit);

        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            LayoutViewDTO excludeView = layoutObject.getLayoutViewByName(drawerView);
            excludeCustom = getCustomId(excludeView);
        }

        List<Long> finalExcludeCustom = excludeCustom;
        List<UiElemRecDTO> temp = custRec.stream().filter(item -> ((item.getScreenName().equals(screenName)) && (!finalExcludeCustom.contains(item.getElementId())))).collect(
                Collectors.toList());
        return temp;
    }

    public List<DataSegmentForReportDTO> getDataSegmentFieldsListForReport(CustomElementGetResponseDTO customElementResponse,
                                                                           long moduleSn, String moduleName, String screenName, String businessUnit, List <Long> attachmentList) throws Exception {
        List<Long> elementIdList = customElementResponse.getElements().stream()
                .map(object -> object.getElementId())
                .collect(Collectors.toList());
        GenericCustomDataGetRequestDTO requestDTO = new GenericCustomDataGetRequestDTO();
        requestDTO.setElementIdList(elementIdList);
        requestDTO.setBusinessUnit(businessUnit);
        requestDTO.setModuleSn(moduleSn);
        requestDTO.setModuleName(moduleName);
        requestDTO.setScreenName(screenName);
        GenericCustomDataGetResponseDTO genericCustomDataResponse = customDataCaptureService.getGenericCustomElementsData(requestDTO);
        if (!isNull(genericCustomDataResponse) && !isNull(genericCustomDataResponse.getCustomElementsData()) && genericCustomDataResponse.getCustomElementsData().size() > 0) {
            return fillDataSegmentData(customElementResponse.getElements(), genericCustomDataResponse.getInterfaceCustomData(), attachmentList, moduleName);
        }
        return new ArrayList<>();
    }

    public String getConvertedStatusForReport(String status) {
        switch (status) {
            case "NEW":
                return "New";
            case "VD":
                return "Void";
            case "WP":
                return "Processing";
            case "WA":
                return "Waiting Approval";
            case "WCL":
                return "Waiting Closure";
            case "CLS":
                return "Closed";
            default:
                return status;
        }
    }

    private List<GanttChartDataDTO> prepareTasksForNoScheduleBar(List<GanttChartDataDTO> taskData) {
        taskData.forEach(task -> task.handleNullValeusInTaskData());
        return taskData;
    }

    public LabelValuePairDTO prepareLabelValuePairDTO (String assetType, JsonNode recordAssetGroup, SnAssetCustomData assetRecord) {
        LabelValuePairDTO labelValuePairDTO = new LabelValuePairDTO();
        String label = "";
        if ("assetNumber".equals(assetType)) {
            label = PropertyUtil.getString("RECORD_ASSET_NUMBER_WHEN_USED");
        } else if ("assetFamily".equals(assetType)) {
            label = PropertyUtil.getString("RECORD_ASSET_FAMILY_WHEN_USED");
        }
        String groupName = recordAssetGroup.get("groupName") != null ? recordAssetGroup.get("groupName").textValue() : "";
        label = label.replace("%1%", groupName);
        labelValuePairDTO.setFieldLabel(label);
        labelValuePairDTO.setFieldValue(isNull(assetRecord) ? "" : assetRecord.getAssetValue());
        return labelValuePairDTO;
    }

    public void writeToOutputStream(String filePath, byte[] data) throws IOException {
        OutputStream outputStream = null;
        try {
            outputStream = new FileOutputStream(filePath);
            if (!isNull(data)) {
                outputStream.write(data);
            }
            outputStream.close();
        } catch (FileNotFoundException fnfe) {
            fnfe.printStackTrace(); //File does not exist
            if (outputStream != null) {
                outputStream.close();
            }
            outputStream = null;
        }
    }

    public void setJasperReportPageNumber(List<JasperPrint> jasperPrintList, String pageNumberMarker, String pageCountMarker) {
        int totPageNumber=0;
        for (JasperPrint jp : jasperPrintList) {
            totPageNumber += jp.getPages().size();
        }
        int currentPage = 1;
        for (JasperPrint jp : jasperPrintList) {
            List<JRPrintPage> pages = jp.getPages();
            for (JRPrintPage jpp : pages) {
                List<JRPrintElement> elements = jpp.getElements();
                for (JRPrintElement jpe : elements) {
                    if (jpe instanceof JRPrintText){
                        JRPrintText jpt = (JRPrintText) jpe;
                        if (pageNumberMarker.equals(jpt.getValue())){
                            jpt.setText("Page " + currentPage + " of");
                            continue;
                        }
                        if (pageCountMarker.equals(jpt.getValue())){
                            jpt.setText(" " + totPageNumber);
                        }
                    }
                }
                currentPage++;
            }
        }
    }

    /**
     * Retrieves memo text as plain HTML string with images removed for PDF reports.
     * Filters content for PDF compatibility and strips image tags.
     *
     * @param moduleType TIP module type (e.g., "NC", "RI")
     * @param businessUnit business unit context
     * @param mtsn memo text serial number (nullable)
     * @return filtered HTML string without images, or empty string if mtsn is null/0
     */
    public String getPrintableTextFromMtsn(String moduleType, String businessUnit, Long mtsn) {
        if(isNull(mtsn) || mtsn == 0) {
            return "";
        }
        MemoRequestDTO memoDto = new MemoRequestDTO(moduleType, "A", mtsn);
        MemoResponseDTO memoResponse = memoService.getMemoText(memoDto, businessUnit);
        String text = StringHelper.filterMemoTextForPdf(memoResponse.getText());
        return utilService.removeImageTagFromHtml(text);
    }

    /**
     * Retrieves memo text as structured rich content with images and formatting preserved.
     * Returns list of DTOs suitable for JasperReports subreports with rich text support.
     * This is a wrapper method that always fetches latest record.
     *
     * @param moduleType TIP module type (e.g., "NC", "RI")
     * @param businessUnit business unit context
     * @param mtsn memo text serial number (nullable)
     * @return list of rich content DTOs, or empty list if mtsn is null/0
     */
    public List<MemoTextForReportDTO> getPrintableMemoTextDtoFromMtsn(String moduleType, String businessUnit, Long mtsn) {
        return this.getPrintableMemoTextDtoFromMtsn(moduleType, businessUnit, mtsn, "F");
    }

    /**
     * Retrieves memo text as structured rich content with images and formatting preserved.
     * Returns list of DTOs suitable for JasperReports subreports with rich text support.
     *
     * @param moduleType TIP module type (e.g., "NC", "RI")
     * @param businessUnit business unit context
     * @param mtsn memo text serial number (nullable)
     * @param useHistory "T" to use historical memo text, "F" for current text
     * @return list of rich content DTOs, or empty list if mtsn is null/0
     */
    public List<MemoTextForReportDTO> getPrintableMemoTextDtoFromMtsn(String moduleType, String businessUnit, Long mtsn, String useHistory) {
        if(isNull(mtsn) || mtsn.equals(0L)) {
            return new ArrayList<>();
        }
        MemoRequestDTO memoDto = new MemoRequestDTO(moduleType, "A", mtsn, businessUnit, useHistory);
        MemoResponseDTO memoResponse = memoService.getMemoText(memoDto, businessUnit);
        return this.getPrintableMemoTextDtoFromText(memoResponse.getText());
    }

    public List<MemoTextForReportDTO> getPrintableMemoTextDtoFromText(String memoText) {
        memoText = this.formatMemoTextForReport(memoText);
        String text = StringHelper.filterMemoTextForPdf(memoText);
        return utilService.getMemoTextForReportDTO(StringHelper.removeTrailingBrTagsFromText(text));
    }

    public String formatMemoTextForReport(String text) {
        if (!isNull(text) && text.startsWith("{\\rtf1")) {
            text = MemoService.convertRTFToHTMLText(text);
            /*
                ScroogeXHTML converter replace \tab tag with 8 consecutive &nbsp (normal space) while converting RTF Text to HTML format.
                For better formatting in report we are replacing that 8 consecutive &nbsp(space) with only 4 consecutive &nbsp(space).
            */
            text = text.replaceAll("(&nbsp;){8}", "&nbsp;&nbsp;&nbsp;&nbsp;");
        }
        return text;
    }


    private SnCustomData getCustomData(Long stepSn, long elementId, String businessUnit, String screenName) {
        if (stepSn == null || stepSn <= 0) {
            return null;
        }

        List<SnCustomData> customDataList = customElementDAO.getSnCustomElementsData(
                stepSn,
                0L,
                List.of(elementId),
                businessUnit,
                screenName,
                null
        );

        return (customDataList != null && !customDataList.isEmpty()) ? customDataList.get(0) : null;
    }

    /**
     * Loads properties from a file and converts them to a String key-value map.
     * Used primarily for loading language/localization properties for report generation.
     */
    public Map<String, String> getProcessReportProperties(String filePath) throws IOException {
        logger.info("Loading language properties from: {}", filePath);

        File file = new File(filePath);
        if (!file.exists()) {
            throw new FileNotFoundException("Properties file not found: " + filePath);
        }
        if (!file.canRead()) {
            throw new IOException("Cannot read properties file: " + filePath);
        }
        
        Properties properties = new Properties();
        try (FileInputStream fileInput = new FileInputStream(file)) {
            properties.load(fileInput);
        }

        Map<String, String> propertyMap = new HashMap<>();
        for (String key : properties.stringPropertyNames()) {
            propertyMap.put(key, properties.getProperty(key));
        }

        return propertyMap;
    }

    // Custom data attachment collection is now handled by CustomDataAttachmentCollector utility class
    public void startCollectingCustomDataAttachments() {
        CustomDataAttachmentCollector.initializeCollection();
    }

    public void setCurrentStepForCustomDataCollection(Long stepOrder) {
        CustomDataAttachmentCollector.setCurrentStep(stepOrder);
    }

    public List<AttachmentRequestDTO> getCollectedCustomDataAttachmentsForStep(Long stepOrder) {
        return CustomDataAttachmentCollector.getAttachmentsForStep(stepOrder);
    }

    public void clearCollectedCustomDataAttachments() {
        CustomDataAttachmentCollector.clearAll();
    }

    private void collectCustomDataAttachmentGroup(AttachmentRequestDTO attachmentRequest) {
        CustomDataAttachmentCollector.collectAttachment(attachmentRequest);
    }
}
