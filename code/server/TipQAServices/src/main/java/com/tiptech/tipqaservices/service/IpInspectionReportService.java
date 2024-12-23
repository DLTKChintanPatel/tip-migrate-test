// LINT_TAG 231C00A396D78ADC1EA6B1AF617C38AC69D533344857AB7162081F7DF7B847D
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.IPLotResultSubReportDTO;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.IpCriteriaSubReportDTO;
import com.tiptech.tipqadatamodel.dto.IpMeasurementDetailSubReportDTO;
import com.tiptech.tipqadatamodel.dto.IpReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpResultToolUsageDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.IPInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectionResponseDTO;
import com.tiptech.tipqaservices.dto.IpAbbreviatedCriteriaDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.StringUtils;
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
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "IpInspectionReportService")
@Scope("singleton")
public class IpInspectionReportService {

    final static Logger logger = LogManager.getLogger(IpInspectionReportService.class);

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private InspectionService inspectionService;

    @Autowired
    private MemoService memoService;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ServletContext context;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private DateUtils dateUtils;

    public ReportResponseDTO generateIpReportFormUI(IpReportRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        if ("listOfAllIp".equals(request.getReportOption())) {
            response = fillJasperReportForAllIp(request.getIpsnList(), request.getBusinessUnit(),
                    request.isShowSqlQuery(), request.isIncludeGraphicImage());
        } else {
            String webAppContextPath = context.getRealPath("");
            String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator +
                    "ipInspectionReport";
            File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
            String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
            String zipFileName = "IpInspectionReports";
            String folderName = zipFileName + "_" + strDate;
            String actualFolderPath = reportTempFolder + File.separator + folderName;
            File file = new File(actualFolderPath);
            String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator +
                    "reports" + File.separator + "ipInspectionReport" + File.separator;//
            // "IPInProcessInspectionReport.jasper";
            if ("abbreviatedSummeryReport".equals(request.getReportLayout())) {
                compiledReportFilePath += "IPInProcessInspectionAbbreviatedReport.jasper";
                request.setIncludeCriteria(true);
            } else {
                compiledReportFilePath += "IPInProcessInspectionReport.jasper";
            }
            if (file.mkdir() && parentFolder.exists() && parentFolder.canWrite()) {
                List<Long> ipSnList = request.getIpsnList();
                for (Long ipSn : ipSnList) {
                    AttachmentManager attachMgr = new AttachmentManager();
                    //List<Long> attachmentList = new ArrayList<>();
                    IpReportRequestDTO req = new IpReportRequestDTO();
                    PropertyHelper.copyProperties(request, req);
                    req.setIpsn(ipSn);
                    ReportResponseDTO responsePdf = this.fillJasperReportFromUI(compiledReportFilePath, req, attachMgr);
                    if (ipSnList.size() == 1 && (!request.isPrintAttachment() || attachMgr.size() == 0)) {
                        response = responsePdf;
                        return response;
                    }
                    String insideFolderName = responsePdf.getFilename().replace(".pdf", "");
                    File insideFolder = new File(actualFolderPath + File.separator + insideFolderName);
                    if (insideFolder.mkdir()) {
                        OutputStream pdfOutStream = new FileOutputStream(
                                actualFolderPath + File.separator + insideFolderName + File.separator + responsePdf.getFilename());
                        if (responsePdf.getAttachment() != null) {
                            pdfOutStream.write(responsePdf.getAttachment());
                        }
                        pdfOutStream.close();
                    }
                    if (request.isPrintAttachment()) {
                        for (int i = 0; i < attachMgr.size(); i++) {
                            AttachmentResponseDTO att = attachMgr.getAttachment(i);
                            OutputStream attachmentOutputStream = new FileOutputStream(
                                    actualFolderPath + File.separator + insideFolderName + File.separator + attachMgr.getNewName(i));
                            if (att.getAttachment() != null) {
                                attachmentOutputStream.write(att.getAttachment());
                            }
                            attachmentOutputStream.close();
                        }
                    }
                }

                ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualFolderPath + ".zip"));
                reportService.convertToZipIncludingSubFolders(file, reportZip, actualFolderPath);
                reportZip.close();
                File zipFile = new File(actualFolderPath + ".zip");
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
        return response;
    }

    public ReportResponseDTO fillJasperReportForAllIp(List<Long> ipSnList, String businessUnit, boolean isShowSqlString,
                                                      boolean showGraphicHeader) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        List<IpRecord> ipRecords = inspectionDAO.getIpRecords(ipSnList, buList);
        ipRecords = timeZoneConvertService.convertTimeZoneForIpRecords(ipRecords);
        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(ipRecords);
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ItemDataSource", itemsJRBean);
        String sqlString = isShowSqlString ? inspectionDAO.getAllIpRecordSql() : null;
        parameters.put("sqlString", sqlString);
        byte imageHeader[] = userInfo.getReportHeaderImage();
        if (imageHeader != null) {
            InputStream companyLogoStream = new ByteArrayInputStream(imageHeader);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        parameters.put("showGraphicHeader", showGraphicHeader ? "T" : "F");
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
                webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
                        "ipInspectionReport" + File.separator + "ipInspectionReportForAllIp.jasper";  // confrim
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());
        reportService.exportToPdf(jasperPrint, response, "IP Inspection Report For All IP.pdf");
        return response;
    }

    private ReportResponseDTO fillJasperReportFromUI(String compiledReportFilepath, IpReportRequestDTO request,
                                                     AttachmentManager attachMgr) throws Exception {
        Map parameters = new HashMap();
        List<IPInspectRecord> ipRecordDataSource = new ArrayList<>();
        this.fillDataSourceAndParametersForIpReport(request, ipRecordDataSource, parameters, attachMgr);

        String reportHeader = "abbreviatedSummeryReport".equals(
                request.getReportLayout()) ? "Production Inspection Record" : "In-Process Inspection";
        parameters.put("reportHeader", reportHeader);
        parameters.put("includeCriteria", request.isIncludeCriteria());
        parameters.put("measurementDetailsWithCriteria", request.isMeasurementInCriteria());
        parameters.put("includeMeasurement", request.isIncludeMeasurement());
        parameters.put("sqlString", request.isShowSqlQuery() ? inspectionDAO.getIpInspectionReportSql() : null);
        parameters.put("showGraphicHeader", request.isIncludeGraphicImage() ? "T" : "F");
        parameters.put("includeToolNumer", request.isIncludeToolNumberList());
        JRBeanCollectionDataSource ipReportDataSource = new JRBeanCollectionDataSource(ipRecordDataSource);
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilepath, parameters, ipReportDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Ip Inspection " + request.getIpsn() + ".pdf");
        return response;
    }

    private void fillDataSourceAndParametersForIpReport(IpReportRequestDTO request,
                                                        List<IPInspectRecord> ipRecordDataSource, Map parameters,
                                                        AttachmentManager attachMgr) throws Exception {
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        IPInspectDetailRequestDTO requestDTO = new IPInspectDetailRequestDTO();
        requestDTO.setIpsn(request.getIpsn());
        requestDTO.setBusinessUnit(request.getBusinessUnit());
        requestDTO.setLockRecord(false);
        IPInspectionResponseDTO ipRecordDetail = inspectionService.getIPInspectDetail(requestDTO);

        String addPageHeader = "F";
        String addPageFooter = "F";
        String pageHeaderText = "";
        String pageFooterText = "";

        if (!isNull(ipRecordDetail)) {
            List<File> cleanupList = new ArrayList<>();
            String inspectorRemarks = "";
            List<IpCriteriaSubReportDTO> ipCriteriaSubReportList = new ArrayList<>();
            IPInspectRecord ipRecord = ipRecordDetail.getIpRec();
            ipRecord.setDateCompleted(dateUtils.convertToBuTimeZone(ipRecord.getDateCompleted(), buTimeZoneId));
            ipRecord.setDateInsp(dateUtils.convertToBuTimeZone(ipRecord.getDateInsp(), buTimeZoneId));
            ipRecord.setDateModified(dateUtils.convertToBuTimeZone(ipRecord.getDateModified(), buTimeZoneId));
            ipRecordDataSource.add(ipRecord);

            //for the report settings, we need to use the latest IP Type revision instead of the revision used when
            //the inspection was created.
            IpType ipType = inspectionDAO.retrieveLatestIpTypeRevision(ipRecord.getTypeCode(), ipRecord.getBusinessUnit());
            if(!isNull(ipType)) {
                addPageHeader = ipType.getAddPageHeader();
                addPageFooter = ipType.getAddPageFooter();
                if (!isNull(ipType.getPageHeaderMtsn())) {
                    MemoRequestDTO memoRequest = new MemoRequestDTO();
                    memoRequest.setModuleType("IP");
                    memoRequest.setMtsn(ipType.getPageHeaderMtsn());
                    memoRequest.setrStatus("A");
                    memoRequest.setBusinessUnit(ipRecord.getBusinessUnit());
                    MemoResponseDTO memoResponseDTO = memoService.getMemoText(memoRequest, ipRecord.getBusinessUnit(),
                            false);
                    if (!isNull(memoResponseDTO) && !isNullorEmpty(memoResponseDTO.getText())) {
                        pageHeaderText = memoResponseDTO.getText();
                    }
                }
                if (!isNull(ipType.getPageFooterMtsn())) {
                    MemoRequestDTO memoRequest = new MemoRequestDTO();
                    memoRequest.setModuleType("IP");
                    memoRequest.setMtsn(ipType.getPageFooterMtsn());
                    memoRequest.setrStatus("A");
                    memoRequest.setBusinessUnit(ipRecord.getBusinessUnit());
                    MemoResponseDTO memoResponseDTO = memoService.getMemoText(memoRequest, ipRecord.getBusinessUnit(),
                            false);
                    if (!isNull(memoResponseDTO) && !isNullorEmpty(memoResponseDTO.getText())) {
                        pageFooterText = memoResponseDTO.getText();
                    }
                }
            }

            List<String> attachmentFileNames = reportService.getAttachmentList(attachMgr,
                    new AttachmentRequestDTO("IP", "A", ipRecord.getAttachmentGrp(), ipRecord.getBusinessUnit()),
                    request.isPrintAttachment());
            ipRecord.setAttachFileNames(attachmentFileNames);
            if (!isNull(ipRecord.getLotResultMtsn())) {
                MemoRequestDTO memoRequest = new MemoRequestDTO();
                memoRequest.setModuleType("IP");
                memoRequest.setMtsn(ipRecord.getLotResultMtsn());
                memoRequest.setrStatus("A");
                memoRequest.setBusinessUnit(ipRecord.getBusinessUnit());
                MemoResponseDTO memoResponseDTO = memoService.getMemoText(memoRequest, ipRecord.getBusinessUnit(),
                        false);
                if (!isNull(memoResponseDTO) && !isNullorEmpty(memoResponseDTO.getText())) {
                    inspectorRemarks = memoResponseDTO.getText();
                    ipRecord.setLotResultText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(inspectorRemarks)));
                }
            }

            Map<String, List<IpCriteriaSubReportDTO>> inspectionCriteriaMap = new HashMap<>();
            List<IpAbbreviatedCriteriaDTO> abbreviatedCriteriaDTO = new ArrayList<>();

            for (InspectionCriteriaDTO ipCriteria : ipRecordDetail.getSpecificCriteriaDTOList()) {
                ipCriteria.setRevisionDate(dateUtils.convertToBuTimeZone(ipCriteria.getRevisionDate(), buTimeZoneId));
                ipCriteria.setDateModified(dateUtils.convertToBuTimeZone(ipCriteria.getDateModified(), buTimeZoneId));
                IpCriteriaSubReportDTO ipCriteriaRecord = new IpCriteriaSubReportDTO();
                BeanUtils.copyProperties(ipCriteriaRecord, ipCriteria);
                // Instructions
                List<String> attachmentFileNamesForInstructions = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("IP", "A", ipCriteria.getAttachmentGrp(), ipRecord.getBusinessUnit()),
                        request.isPrintAttachment());
                List<String> temp = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("IP", "A", ipCriteria.getAttachmentGrpViewable(), ipRecord.getBusinessUnit()),
                        request.isPrintAttachment());
                attachmentFileNamesForInstructions.addAll(temp);
                ipCriteriaRecord.setInstAttachmentList(attachmentFileNamesForInstructions);
                String memoTxt = null;
                if ("X".equalsIgnoreCase(ipCriteria.getCritType())) {
                    memoTxt = ipCriteria.getBlankInstructions();
                } else {
                    memoTxt = ipCriteria.getInstructions();
                }
                if ( StringUtils.isNotBlank(memoTxt)) {
                    memoTxt = StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(memoTxt));
                    ipCriteriaRecord.setInstructions(memoTxt);
                }
                // Results
                List<String> attachmentFileNamesForCriteriaSubReport = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("IP", "A", ipCriteria.getResultAttachmentGrp(), ipRecord.getBusinessUnit()),
                        request.isPrintAttachment());
                ipCriteriaRecord.setAttachmentList(attachmentFileNamesForCriteriaSubReport);
                memoTxt = ipCriteria.getResult();
                if ( StringUtils.isNotBlank(memoTxt)) {
                    memoTxt = StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(memoTxt));
                    ipCriteriaRecord.setResult(memoTxt);
                }
                // num results
                List<IpNumResult> ipNumResultRecords = inspectionDAO.getIpNumResultByCrit(ipRecord.getIpsn(),
                        ipRecord.getBusinessUnit(), ipCriteria.getCritCode(), ipCriteria.getCritSN(),
                        ipCriteria.getCritType());
                List<IpMeasurementDetailSubReportDTO> measurementDetailDataSource = new ArrayList<>();
                for (IpNumResult ipNumResult : ipNumResultRecords) {
                    IpMeasurementDetailSubReportDTO measurementDetail = new IpMeasurementDetailSubReportDTO();
                    measurementDetail.setCritCode(ipCriteria.getCritCode());
                    measurementDetail.setMeasure(ipNumResult.getMeasure());
                    measurementDetail.setPiece(ipNumResult.getPiece());
                    measurementDetail.setSerialNum(ipNumResult.getSerialNum());
                    measurementDetail.setMin(ipCriteria.getSpecMin());
                    measurementDetail.setMax(ipCriteria.getSpecMax());
                    measurementDetail.setTarget(ipCriteria.getTarget());
                    if(ipCriteria.getDateCapture() != null) {
                      String dateCapure = new SimpleDateFormat("MM/dd/yyyy").format(ipCriteria.getDateCapture());
                      measurementDetail.setDateCapture(dateCapure);
                    }
                    measurementDetail.setDataCollection(ipCriteria.getDataCollection());
                    measurementDetailDataSource.add(measurementDetail);
                }
                ipCriteriaRecord.setIpMeasurementDetailRecords(measurementDetailDataSource);
                ipCriteriaSubReportList.add(ipCriteriaRecord);
                inspectionCriteriaMap.computeIfAbsent(ipCriteriaRecord.getClassification(),
                        item -> new ArrayList<>()).add(ipCriteriaRecord);
            }

            for (String classification : inspectionCriteriaMap.keySet()) {
                IpAbbreviatedCriteriaDTO criteriaDTO = new IpAbbreviatedCriteriaDTO();
                criteriaDTO.setClassification(classification);
                criteriaDTO.setInspectionCriteriaDTO(inspectionCriteriaMap.get(classification));
                abbreviatedCriteriaDTO.add(criteriaDTO);
            }

            List<IPLotResultSubReportDTO> ipLotResultRecords = new ArrayList<>();
            IPLotResultSubReportDTO ipLotResultrecord = new IPLotResultSubReportDTO();
            ipLotResultrecord.setLotQty(ipRecord.getLotQty());
            ipLotResultrecord.setQtyAccepted(ipRecord.getQtyAccepted());
            ipLotResultrecord.setQtyScrap(ipRecord.getQtyScrap());
            ipLotResultrecord.setQtyMrb(ipRecord.getQtyMrb());
            ipLotResultrecord.setDateCompleted(ipRecord.getDateCompleted());
            ipLotResultrecord.setDateInsp(ipRecord.getDateInsp());
            ipLotResultrecord.setInspBy(ipRecord.getInspBy());
            ipLotResultrecord.setCountry(ipRecord.getCountry());
            ipLotResultrecord.setAdditionalChanges(ipRecord.getAdditionalChanges());
            ipLotResultrecord.setNcList(ipRecordDetail.getLinkedNcRecords());
            ipLotResultRecords.add(ipLotResultrecord);

            List<IpMeasurementDetailSubReportDTO> ipMeasurementDetailRecords = new ArrayList<>();
            for (IpCriteriaSubReportDTO criteRia : ipCriteriaSubReportList) {
                if (criteRia.getIpMeasurementDetailRecords() != null) {
                    ipMeasurementDetailRecords.addAll(criteRia.getIpMeasurementDetailRecords());
                }
            }
            List<IpResultToolUsageDTO> ipResultToolUsageList = new ArrayList<>();
            if (request.isIncludeToolNumberList()) {
                ipResultToolUsageList = inspectionDAO.getIpResultToolUsageList(request.getIpsn(),
                        request.getBusinessUnit());
            }

            JRBeanCollectionDataSource ipCriteriaSubReportDataSource = new JRBeanCollectionDataSource(
                    ipCriteriaSubReportList);
            JRBeanCollectionDataSource ipLotResultSubReportDataSource = new JRBeanCollectionDataSource(
                    ipLotResultRecords);
            JRBeanCollectionDataSource ipTraceabilityDataSource = new JRBeanCollectionDataSource(
                   convertDateTransactToBuTimeZone(ipRecordDetail.getSerialList(), buTimeZoneId));
            JRBeanCollectionDataSource ipMeasurementDetailDataSource = new JRBeanCollectionDataSource(
                    ipMeasurementDetailRecords);
            JRBeanCollectionDataSource ipResultToolUsageDataSource = new JRBeanCollectionDataSource(
                    ipResultToolUsageList);
            JRBeanCollectionDataSource ipAbbreviatedCriteriaDataSource = new JRBeanCollectionDataSource(
                    abbreviatedCriteriaDTO);

            byte dearr[] = userInfo.getReportHeaderImage();
            if (dearr != null && request.isIncludeGraphicImage()) {
                InputStream companyLogoStream = new ByteArrayInputStream(dearr);
                BufferedImage image = ImageIO.read(companyLogoStream);
                parameters.put("companyLogo", image);
            }
            parameters.put("ipInspectionCriteriaRecords", ipCriteriaSubReportDataSource);
            parameters.put("remarks", inspectorRemarks);
            parameters.put("attachmentList", attachmentFileNames);
            parameters.put("ipLotResultData", ipLotResultSubReportDataSource);
            parameters.put("ipTraceabilityRecords", ipTraceabilityDataSource);
            parameters.put("ipMeasurementDetails", ipMeasurementDetailDataSource);
            parameters.put("ipResultToolUsage", ipResultToolUsageDataSource);
            parameters.put("abbreviatedCriteria", ipAbbreviatedCriteriaDataSource);
            parameters.put("addPageHeader", addPageHeader);
            parameters.put("addPageFooter", addPageFooter);
            parameters.put("pageHeaderText", pageHeaderText);
            parameters.put("pageFooterText", pageFooterText);

            if ( !cleanupList.isEmpty() ) {
                for (File f : cleanupList) {
                    f.delete();
                }
            }
        }
    }

    public  List<SerialDTO> convertDateTransactToBuTimeZone(List<SerialDTO> serialList, String buTimeZoneId) {
        for(SerialDTO serial: serialList) {
            serial.setDateTransact(dateUtils.convertToBuTimeZone(serial.getDateTransact(), buTimeZoneId));
        }

        return  serialList;
    }


    public List<AttachmentResponseDTO> getAttachmentListForIpReport(AttachmentRequestDTO aRequest) throws SQLException {
        List<AttachmentResponseDTO> responseList = new ArrayList<>();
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
}
