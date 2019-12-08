package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.IpNumResult;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpResultToolUsage;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.IPLotResultSubReportDTO;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.IpCriteriaSubReportDTO;
import com.tiptech.tipqadatamodel.dto.IpMeasurementDetailSubReportDTO;
import com.tiptech.tipqadatamodel.dto.IpReportRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.IPInspectDetailRequestDTO;
import com.tiptech.tipqaservices.dto.IPInspectionResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.*;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "IpInspectionReportService")
@Scope("singleton")
public class IpInspectionReportService {

    @Autowired
    private ServletContext context;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private ReportService reportService;

    @Autowired
    private InspectionService inspectionService;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private UserInfo userInfo;

    public ReportResponseDTO generateIpReportFormUI(IpReportRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        if("listOfAllIp".equals(request.getReportOption())) {
            response = fillJasperReportForAllIp(request.getIpsnList(), request.getBusinessUnit(), request.isShowSqlQuery(), request.isIncludeGraphicImage());
        } else {
            String webAppContextPath = context.getRealPath("");
          //  String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ipInspectionReport" + File.separator + "ipInspectionReport.jasper";
            String reportTempFolder = webAppContextPath + "WEB-INF"+File.separator+"reports"+File.separator+"ipInspectionReport";
            File parentFolder = new File(webAppContextPath + "WEB-INF"+File.separator+"reports");
            String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
            String zipFileName = "IpInspectionReports";
            String folderName = zipFileName+ "_" +strDate;
            String actualFolderPath = reportTempFolder + File.separator + folderName;
            File file = new File(actualFolderPath);


            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"ipInspectionReport" + File.separator + "IPInProcessInspectionReport.jasper";

//            List<Long> attachmentList = new ArrayList<>();
//            IpReportRequestDTO req = new IpReportRequestDTO();
//            PropertyHelper.copyProperties(request, req);
//            req.setIpsn(req.getIpsnList().get(0));
//            ReportResponseDTO responsePdf = this.fillJasperReportFromUI(compiledReportFilePath, req, attachmentList);
            if(file.mkdir() && parentFolder.exists() && parentFolder.canWrite()) {
                List<Long> ipSnList = request.getIpsnList();
                for(Long ipSn : ipSnList) {
                    List<Long> attachmentList = new ArrayList<>();
                    IpReportRequestDTO req = new IpReportRequestDTO();
                    PropertyHelper.copyProperties(request, req);
                    req.setIpsn(ipSn);
                    ReportResponseDTO responsePdf = this.fillJasperReportFromUI(compiledReportFilePath, req, attachmentList);
                    if(ipSnList.size() == 1 && ((!request.isPrintAttachment() || (request.isPrintAttachment() && attachmentList.isEmpty() )))) {
                        response = responsePdf;
                        return  response;
                    }
                    String insideFolderName = responsePdf.getFilename().replace(".pdf","");
                    File insideFolder = new File(actualFolderPath + File.separator + insideFolderName);
                    if(insideFolder.mkdir()) {
                        OutputStream pdfOutStream = new FileOutputStream(actualFolderPath+ File.separator + insideFolderName
                                +File.separator + responsePdf.getFilename());
                        pdfOutStream.write(responsePdf.getAttachment());
                        pdfOutStream.close();
                    }
                    if(request.isPrintAttachment()) {
                        for(Long attachmentGroup : attachmentList) {
                            AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
                            attachmentRequest.setAttachmentGrp(attachmentGroup);
                            attachmentRequest.setBusinessUnit(request.getBusinessUnit());
                            attachmentRequest.setrStatus("A");
                            attachmentRequest.setModuleType("IP");
                            List <AttachmentResponseDTO> attachmentResponseList = getAttachmentListForIpReport(attachmentRequest);
                            for (AttachmentResponseDTO attachmentResponse : attachmentResponseList) {
                                OutputStream attachmentOutputStream = new FileOutputStream(actualFolderPath+ File.separator + insideFolderName
                                        +File.separator + attachmentResponse.getFilename());
                                attachmentOutputStream.write(attachmentResponse.getAttachment());
                                attachmentOutputStream.close();
                            }
                        }
                    }
                }
            }

        }
        return  response;
    }

    public ReportResponseDTO fillJasperReportForAllIp(List<Long> ipSnList, String businessUnit, boolean isShowSqlString, boolean showGraphicHeader) throws  Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        List<String> buList = new ArrayList<>();
        buList.add(businessUnit);
        List<IpRecord> ipRecords = inspectionDAO.getIpRecords(ipSnList, buList);
        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(ipRecords);
        Map<String, Object> parameters = new HashMap<String, Object>();
        parameters.put("ItemDataSource", itemsJRBean);
        String sqlString = isShowSqlString? inspectionDAO.getAllIpRecordSql() : null ;
        parameters.put("sqlString", sqlString);
        byte imageHeader[] = userInfo.getReportHeaderImage();
        if(imageHeader != null){
            InputStream companyLogoStream = new ByteArrayInputStream(imageHeader);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        parameters.put("showGraphicHeader", showGraphicHeader ? "T" : "F");
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "ipInspectionReport" + File.separator + "ipInspectionReportForAllIp.jasper";  // confrim
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        reportService.exportToPdf(jasperPrint, response, "IP Inspection Report For All IP.pdf");
        return response;
    }

    private ReportResponseDTO fillJasperReportFromUI(String compiledReportFilepath, IpReportRequestDTO request, List<Long> attachmentList) throws Exception {
        Map parameters = new HashMap();
        List<IPInspectRecord> ipRecordDataSource = new ArrayList<>();
        this.fillDataSourceAndParameters(request.getIpsn(), request.getBusinessUnit(), ipRecordDataSource, parameters);

        parameters.put("reportHeader","In-Process Inspection");
        parameters.put("includeCriteria", request.isIncludeCriteria());
        parameters.put("measurementDetailsWithCriteria", request.isMeasurementInCriteria());
        parameters.put("includeMeasurement", request.isIncludeMeasurement());
        parameters.put("sqlString", request.isShowSqlQuery() ? inspectionDAO.getIpInspectionReportSql() : null );

        JRBeanCollectionDataSource ipReportDataSource = new JRBeanCollectionDataSource(ipRecordDataSource);


        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilepath, parameters, ipReportDataSource);
        System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "Receiving Inspection " + request.getIpsn()+  ".pdf");
        return response;
    }


    public void fillDataSourceAndParameters(Long ipsn, String businessUnit, List<IPInspectRecord> ipRecordDataSource, Map parameters) throws Exception {
        IPInspectDetailRequestDTO request = new IPInspectDetailRequestDTO();
        request.setIpsn(ipsn);
        request.setBusinessunit(businessUnit);
        request.setLockRecord(false);
        this.fillRiReport(request, ipRecordDataSource, parameters);
    }

    public void fillRiReport(IPInspectDetailRequestDTO request, List<IPInspectRecord> ipRecordDataSource, Map parameters) throws Exception {
        IPInspectionResponseDTO ipRecordDetail = inspectionService.getIPInspectDetail(request);
//        BigDecimal ipsn = null;
//        String receiverNu=null;
        if(!isNull(ipRecordDetail)){
            List <String> attachmentFileNames = new ArrayList<>();
            String inspectorRemarks = "";
            List <IpCriteriaSubReportDTO> ipCriteriaSubReportList = new ArrayList<>();
            IPInspectRecord ipRecord = ipRecordDetail.getIpRec();
            ipRecordDataSource.add(ipRecord);
            AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
            attachmentRequest.setAttachmentGrp(ipRecord.getAttachmentGrp());
            attachmentRequest.setModuleType("IP");
            attachmentRequest.setrStatus("A");
            attachmentRequest.setBusinessUnit(ipRecord.getBusinessUnit());
            List<AttachmentResponseDTO> attachments= attachmentsDAO.getAttachmentList(attachmentRequest);
            for (AttachmentResponseDTO attachment : attachments) {
                attachmentFileNames.add(attachment.getFilename());
            }
            if (!isNull(ipRecord.getLotResultMtsn())) {
                MemoRequestDTO memoRequest = new MemoRequestDTO();
                memoRequest.setModuleType("IP");
                memoRequest.setMtsn(ipRecord.getLotResultMtsn());
                memoRequest.setrStatus("A");
                memoRequest.setBusinessUnit(ipRecord.getBusinessUnit());
                MemoResponseDTO memoResponseDTO = memoService.getMemoText( memoRequest, ipRecord.getBusinessUnit(), false );
                if (!isNull(memoResponseDTO) && !isNullorEmpty(memoResponseDTO.getText())) {
                    inspectorRemarks = memoResponseDTO.getText();
                }
            }
            for (InspectionCriteriaDTO ipCriteria : ipRecordDetail.getSpecificCriteriaDTOList()) {
                IpCriteriaSubReportDTO ipCriteriaRecord = new IpCriteriaSubReportDTO();
                BeanUtils.copyProperties( ipCriteriaRecord, ipCriteria );
                attachmentRequest.setAttachmentGrp(ipCriteria.getAttachmentGrp());
                attachmentRequest.setModuleType("IP");
                attachmentRequest.setrStatus("A");
                attachmentRequest.setBusinessUnit(ipRecord.getBusinessUnit());
                attachments= attachmentsDAO.getAttachmentList(attachmentRequest);
                List <String> attachmentFileNamesForCriteriaSubReport = new ArrayList<>();
                for (AttachmentResponseDTO attachment : attachments) {
                    attachmentFileNamesForCriteriaSubReport.add(attachment.getFilename());
                }
                ipCriteriaRecord.setAttachmentList(attachmentFileNamesForCriteriaSubReport);
                List<IpNumResult> ipNumResultRecords = inspectionDAO.getIpNumResultByCrit(ipRecord.getIpsn(),
                        ipRecord.getBusinessUnit(), ipCriteria.getCritCode(), ipCriteria.getCritSN(), ipCriteria.getCritType());
                List <IpMeasurementDetailSubReportDTO> measurementDetailDataSource = new ArrayList<>();
                for (IpNumResult ipNumResult : ipNumResultRecords) {
                    IpMeasurementDetailSubReportDTO measurementDetail = new IpMeasurementDetailSubReportDTO();
                    measurementDetail.setCritCode(ipCriteria.getCritCode());
                    measurementDetail.setMeasure(ipNumResult.getMeasure());
                    measurementDetail.setPiece(ipNumResult.getPiece());
                    measurementDetail.setSerialNum(ipNumResult.getSerialNum());
                    measurementDetail.setMin(ipCriteria.getSpecMin());
                    measurementDetail.setMax(ipCriteria.getSpecMax());
                    measurementDetail.setTarget(ipCriteria.getTarget());
                    measurementDetailDataSource.add(measurementDetail);
                }
                ipCriteriaRecord.setIpMeasurementDetailRecords(measurementDetailDataSource);
                ipCriteriaSubReportList.add(ipCriteriaRecord);
            }

            List <IPLotResultSubReportDTO> ipLotResultRecords = new ArrayList<>();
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
            for(IpCriteriaSubReportDTO criteRia : ipCriteriaSubReportList) {
                if(criteRia.getIpMeasurementDetailRecords() != null) {
                    ipMeasurementDetailRecords.addAll(criteRia.getIpMeasurementDetailRecords());
                }
            }

            List<IpResultToolUsage> ipResultToolUsageList = inspectionDAO.getIpResultToolUsageList(request.getIpsn());

            JRBeanCollectionDataSource ipCriteriaSubReportDataSource = new JRBeanCollectionDataSource(ipCriteriaSubReportList);
            JRBeanCollectionDataSource ipLotResultSubReportDataSource = new JRBeanCollectionDataSource(ipLotResultRecords);
            JRBeanCollectionDataSource ipTraceabilityDataSource = new JRBeanCollectionDataSource(ipRecordDetail.getSerialList());
            JRBeanCollectionDataSource ipMeasurementDetailDataSource = new JRBeanCollectionDataSource(ipMeasurementDetailRecords);
            JRBeanCollectionDataSource ipResultToolUsageDataSource = new JRBeanCollectionDataSource(ipResultToolUsageList);

            byte dearr[] = userInfo.getReportHeaderImage();
            if(dearr != null){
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
        }
    }


    public List<AttachmentResponseDTO> getAttachmentListForIpReport(AttachmentRequestDTO aRequest) throws SQLException {
        List <AttachmentResponseDTO> responseList = new ArrayList<>();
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
