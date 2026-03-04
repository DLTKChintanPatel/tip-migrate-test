// LINT_TAG 3CA4415692D9A15BA4EC625D66CD393BDBCD24C3656E0617BBE40E1AC14AC2C0
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.ApqProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessingReportDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessreportHeaderContentDTO;
import com.tiptech.tipqadatamodel.dto.ApqReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqTaskPlanDataSourceDTO;
import com.tiptech.tipqadatamodel.dto.ApqTaskPlanReportDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.ApqClosureReportDTO;
import com.tiptech.tipqaservices.dto.ApqCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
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

import jakarta.servlet.ServletContext;
import java.io.File;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;


@Service(value = "AdvProductQualityReportService")
@Scope("singleton")
public class AdvProductQualityReportService extends BaseDAO {

    @Autowired
    private ApqProcessReportDAO apqProcessReportDAO;

    @Autowired
    private AdvProductQualityDAO advProductQualityDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    @Autowired
    GVendorDAO gVendorDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private AccessControlDAO accessConterolDAO;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    public BaseDTO deleteApqProcessReportRecord(ApqProcessReportDeleteRequestDTO request){
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        ApqProcessReport apqProcessReport = apqProcessReportDAO.getApqProcessReportRecordData(request.getApqRptType(),
                businessUnits);
        if (!isNull(apqProcessReport)) {
            apqTypeDAO.deleteApqTypeRelations(businessUnits, request.getApqRptType(), "apqRptType", ApqTypeRptTypeRel.class);
            apqProcessReportDAO.deleteObject(apqProcessReport);
        } else {
            response.setMessage("APQ_PROCESS_REPORT_NOT_FOUND");
        }
        return response;
    }

    public ApqProcessReportListResponseDTO getApqProcessReportList(BaseRequestDTO request) {
        ApqProcessReportListResponseDTO response = new ApqProcessReportListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<ApqProcessReport> apqProcessReportList = apqProcessReportDAO.getApqProcessReportTypeRecordsList(businessUnitList);
        response.setApqProcessReportList(apqProcessReportList);
        return response;
    }

    public ApqProcessReportUpdateSaveResponseDTO updateSaveApqProcessReportRecord(
            ApqProcessReportUpdateSaveRequestDTO request) {
        ApqProcessReportUpdateSaveResponseDTO response = new ApqProcessReportUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getApqProcessReportRecord().getBusinessUnit());
        List<ApqProcessReport> apqProcessReportRecords = apqProcessReportDAO.getApqProcessReportRecordList(
                request.getApqProcessReportRecord().getApqRptType(), businessUnits);
        ApqProcessReport newApqProcessReportRecord = new ApqProcessReport();
        if (request.isIsNew()) {
            if (!apqProcessReportRecords.isEmpty()) {
                response.setMessage("DUPLICATE_APQ_PROCESS_REPORT");
                return response;
            }
        } else if (apqProcessReportRecords.isEmpty()) {
            response.setMessage("APQ_PROCESS_REPORT_NOT_FOUND");
            return response;
        }

        copyProperties(request.getApqProcessReportRecord(), newApqProcessReportRecord);
        if (request.getApqProcessReportRecord().isIntroTextUpdated()) {
            newApqProcessReportRecord.setIntroMtsn(memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
                    request.getApqProcessReportRecord().getIntroText(), newApqProcessReportRecord.getIntroMtsn()));
        }
        if (request.getApqProcessReportRecord().isCloseTextUpdated()) {
            newApqProcessReportRecord.setCloseMtsn(memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
                    request.getApqProcessReportRecord().getCloseText(), newApqProcessReportRecord.getCloseMtsn()));
        }
        if (request.getApqProcessReportRecord().isPageHeaderTextUpdated()) {
            newApqProcessReportRecord.setPageHeaderMtsn(
                    memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
                            request.getApqProcessReportRecord().getPageHeaderText(), newApqProcessReportRecord.getPageHeaderMtsn()));
        }
        if (request.getApqProcessReportRecord().isPageFooterTextUpdated()) {
            newApqProcessReportRecord.setPageFooterMtsn(
                    memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
                            request.getApqProcessReportRecord().getPageFooterText(), newApqProcessReportRecord.getPageFooterMtsn()));
        }
        apqProcessReportDAO.saveOrUpdate(newApqProcessReportRecord);
        ApqProcessReport apqProcessReportRecord = apqProcessReportDAO.getApqProcessReportRecordData(
                request.getApqProcessReportRecord().getApqRptType(), Arrays.asList(request.getApqProcessReportRecord().getBusinessUnit()));
        response.setApqProcessReportRecord(apqProcessReportRecord);
        return response;
    }

    public ReportResponseDTO generateApqReportFromUI(ApqReportRequestDTO request) throws Throwable {
        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
        ReportResponseDTO response = new ReportResponseDTO();

        if ("listOfAllApq".equals(request.getReportOption())) {
            response = fillJasperReportForAllApq(request.getApqsnList(), request.getBusinessUnit());
            reportToWriteList.add(new ReportRequestToWriteDTO(response, null));
        } else {
            String webAppContextPath = context.getRealPath("");
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"apqProcessReport" + File.separator + "apqProcessReport.jasper";
            List<Long> apqsnList = request.getApqsnList();
            for(Long apqsn : apqsnList) {
                List <Long> attachmentList = new ArrayList<>();
                ApqReportRequestDTO req = new ApqReportRequestDTO();
                PropertyHelper.copyProperties(request, req);
                req.setApqsn(apqsn);
                ReportResponseDTO responsePdf =  this.fillJasperReportFromUI(compiledReportFilePath, req, attachmentList);
                List<AttachmentRequestDTO> attachmentRequestDTOList = new ArrayList<>();
                for (Long attachmentGroup : attachmentList) {
                    AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
                    attachmentRequest.setAttachmentGrp(attachmentGroup);
                    attachmentRequest.setBusinessUnit(request.getBusinessUnit());
                    attachmentRequest.setrStatus("A");
                    attachmentRequest.setModuleType("APQ");
                    attachmentRequestDTOList.add(attachmentRequest);
                }
                reportToWriteList.add(new ReportRequestToWriteDTO(responsePdf, request.isPrintRelatedAttachments() && attachmentRequestDTOList.size() > 0 ? attachmentRequestDTOList : null));
            }
        }
        response = reportService.generateZipReport(reportToWriteList, "ApqProcessReport", request.getBusinessUnit(), request.isPrintRelatedAttachments());
        return response;
    }

    public ReportResponseDTO fillJasperReportForAllApq(List<Long> apqsnList, String businessUnit) throws JRException, IllegalArgumentException, Exception {
        /* Fetching All APQ Records */
        List<ApqListResultDTO> apqDataList = new ArrayList<>();

        if(!apqsnList.isEmpty()){
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
            apqDataList = advProductQualityDAO.getApqList(null, null, null,
                    businessUnit, businessUnitList, null, new QueryOptionsDTO(), 0, 0L, apqsnList, false);
            for (ApqListResultDTO item : apqDataList) {
                timeZoneConvertService.convertTimeZoneForApqListResultDTO(item);
            }
        }

        /* Convert List to JRBeanCollectionDataSource */
        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(apqDataList);

        /* Map to hold Jasper report Parameters */
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ItemDataSource", itemsJRBean);

        /* Using compiled version(.jasper) of Jasper report to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "apqProcessReport" + File.separator + "apqProcessReportForAllApq.jasper";
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "APQ_Process_Report_For_All_APQ.pdf");

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private ReportResponseDTO fillJasperReportFromUI(String compiledReportFilePath, ApqReportRequestDTO request, List<Long> attachmentList) throws IOException, JRException, IllegalArgumentException, SQLException, Exception{
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(request.getApqsn(), request.getBusinessUnit());
        apqRecord = timeZoneConvertService.convertTimeZoneForApqRecord(apqRecord);
        ApqListResultDTO apqData = new ApqListResultDTO();

        copyProperties(apqRecord, apqData);
        apqData.setWhoModified(apqRecord.getWhoModified() + "  " + getLoginIdFullName(apqRecord.getWhoModified()));
        apqData.setApqWhoResp(apqRecord.getApqWhoResp() + "  " + getLoginIdFullName(apqRecord.getApqWhoResp()));

        GItemMaster itemMaster = itemDAO.getItemMaster(apqRecord.getApqPn(), buList);
        if(itemMaster != null) {
            apqData.setPartDescription(itemMaster.getPartDesc());
        }

        if(!isNullorEmpty(apqRecord.getApqSupplier())){
            GVendor vendor = gVendorDAO.getGVendor(apqRecord.getApqSupplier(), buList);
            if(vendor != null) {
                apqData.setSupplierName(vendor.getVName());
            }
        }

        ApqTypeHist apqTypeHist = new ApqTypeHist();
        if (!isNull(apqRecord)) {
            apqTypeHist = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), buList);
            if(isNull(apqTypeHist)){
                apqTypeHist = new ApqTypeHist();
            }
            apqTypeHist = timeZoneConvertService.convertTimeZoneForApqTypeHist(apqTypeHist);
        }

        ArrayList<ApqProcessreportHeaderContentDTO> headerContents = new ArrayList<>();
        List <ApqProcessReport> apqProcessReportTypeDataSource = new ArrayList<>();
        ArrayList<ApqListResultDTO> apqIdentificationData = new ArrayList<>();
        List <DataSegmentForReportDTO> identificationDataSegmentList = new ArrayList<>();
        ArrayList<ApqProcessingReportDTO> apqProcessingData = new ArrayList<>();
        ArrayList<ApqTaskPlanDataSourceDTO> apqTaskPlanData = new ArrayList<>();
        List<String> approvalAttachments = new ArrayList<>();
        List<ApqAppr> approvalRows = new ArrayList<>();
        List<MemoTextForReportDTO> approvalComments = new ArrayList<>();
        ArrayList<ApqClosureReportDTO> apqClosureData = new ArrayList<>();
        ArrayList<ApqAging> apqHistoryData = new ArrayList<>();

        ApqProcessReport apqProcessReport = advProductQualityDAO.getApqProcessReportRecordData(request.getReportType(), request.getReportBusinessUnit());
        fillHeaderContents(headerContents, apqRecord);

        //APQ Identification Data
        fillIdentificationData(apqIdentificationData, apqData, apqTypeHist.getApqTypePk(), apqTypeHist.getTypeRev(),
                identificationDataSegmentList, attachmentList);
        JRBeanCollectionDataSource apqIdentificationDataSource = new JRBeanCollectionDataSource(apqIdentificationData);

        //APQ Processing Data
        fillProcessingData(apqProcessingData, apqRecord, apqTypeHist.getApqTypePk(), attachmentList);
        JRBeanCollectionDataSource apqProcessingDataSource = new JRBeanCollectionDataSource(apqProcessingData);

        //APQ Task Plan Data
        fillTaskPlanData(apqTaskPlanData, apqRecord, request.isIncludeTaskPlanning(), attachmentList);
        JRBeanCollectionDataSource apqTaskPlanDataSource = !apqTaskPlanData.isEmpty() ? new JRBeanCollectionDataSource(apqTaskPlanData) : null;

        //APQ Approval
        fillApprovalData(approvalRows, apqRecord, "T".equals(apqProcessReport.getShowBlankApproval()),
                approvalComments, approvalAttachments, attachmentList);
        JRBeanCollectionDataSource apqApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);

        //APQ Closure Data
        fillApqClosureDataFromUI(apqClosureData, apqRecord, "T".equals(apqProcessReport.getShowBlankClosure()),
                "T".equals(apqProcessReport.getShowCloseMtsn()), attachmentList, apqTypeHist.getApqTypePk());
        JRBeanCollectionDataSource apqClosureDataSource = new JRBeanCollectionDataSource(apqClosureData);

        //APQ Action History Data
        fillApqActionHistory(apqHistoryData, apqRecord, attachmentList);
        JRBeanCollectionDataSource apqActionHistoryDataSource = new JRBeanCollectionDataSource(apqHistoryData);

        Map<String, Object> parameters = new HashMap<>();
        parameters.put("companyLogo", reportService.getCompanyLogo());
        parameters.put("showGraphicHeader", request.isHeaderImage() ? "T": "F");
        parameters.put("identificationDataSegmentList", identificationDataSegmentList);
        parameters.put("introText", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqProcessReport.getBusinessUnit(), apqProcessReport.getIntroMtsn()));
        parameters.put("attentionText", apqProcessReport.getAttention());
        parameters.put("headerText",
                reportService.getBlankLines(apqProcessReport.getDfltLinesHeader()) +
                reportService.getPrintableTextFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqProcessReport.getBusinessUnit(), apqProcessReport.getPageHeaderMtsn()));
        parameters.put("bodyLines", reportService.getBlankLines(apqProcessReport.getDfltLinesBody()));
        parameters.put("footerText",
                reportService.getPrintableTextFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqProcessReport.getBusinessUnit(), apqProcessReport.getPageFooterMtsn()) +
                reportService.getBlankLines(apqProcessReport.getDfltLinesFooter()));
        parameters.put("closingText", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqProcessReport.getBusinessUnit(), apqProcessReport.getCloseMtsn()));
        parameters.put("author", "T".equals(apqProcessReport.getShowAuthor()) ? apqProcessReport.getAuthor() : null);
        parameters.put("authTitle", "T".equals(apqProcessReport.getShowAuthTitle()) ? apqProcessReport.getAuthTitle() : null);
        parameters.put("reportHeader", "APQ Process Report");
        parameters.put("apqNumber", apqRecord.getApqnumber());
        parameters.put("revision", String.valueOf(apqRecord.getApqRev()));
        parameters.put("assignedTo", apqRecord.getApqWhoResp());
        parameters.put("createdBy", apqRecord.getApqInspector());
        parameters.put("status", getConvertedApqStatus(apqRecord.getApqStatus()));
        parameters.put("businessUnit", apqRecord.getBusinessUnit());
        parameters.put("headerDataSource", headerContents);
        parameters.put("apqIdentificationDataSource", apqIdentificationDataSource);
        parameters.put("apqProcessingDataSource", apqProcessingDataSource);
        parameters.put("apqApprovalsDataSource", apqApprovalDataSource);
        parameters.put("apqApprovalComments", approvalComments);
        parameters.put("apqApprovalAttachments", approvalAttachments);
        parameters.put("apqClosureDataSource", apqClosureDataSource);
        parameters.put("apqActionHistoryDataSource", apqActionHistoryDataSource);
        parameters.put("apqTaskPlanDataSource", apqTaskPlanDataSource);

        apqProcessReportTypeDataSource.add(apqProcessReport);
        JRBeanCollectionDataSource apqProcessReportTypeDataSourceForReport = new JRBeanCollectionDataSource(apqProcessReportTypeDataSource);
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, apqProcessReportTypeDataSourceForReport);
            System.out.println(apqRecord.getApqnumber()+"_"+"APQ Process Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, apqRecord.getApqnumber()+"_"+"APQ Process Report.pdf");

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private void fillIdentificationData(List<ApqListResultDTO> apqIdentificationData, ApqListResultDTO apqData, long apqTypePk, long typeRev,
                                       List <DataSegmentForReportDTO> identificationDataSegmentList, List<Long> attachmentList) throws SQLException {
        apqIdentificationData.add(apqData);
        identificationDataSegmentList.addAll(getCustomDataForApqScreen(apqTypePk, typeRev,
                EnumTypes.APQ_SCREEN_NAME.APQ_IDENTIFICATION.getValue(), apqData.getApqsn(), apqData.getBusinessUnit(), attachmentList));
    }

    private void fillHeaderContents(List<ApqProcessreportHeaderContentDTO> headerContentDataSource, ApqRecord apqRecord) {
        ApqProcessreportHeaderContentDTO headerContent = new ApqProcessreportHeaderContentDTO();
        headerContent.setApqNumber(apqRecord.getApqnumber());
        headerContent.setRevision(apqRecord.getApqRev());
        headerContent.setBusinessUnit(apqRecord.getBusinessUnit());
        if(!isNullorEmpty(apqRecord.getApqStatus())) {
            headerContent.setApqStatus(getConvertedApqStatus(apqRecord.getApqStatus()));
        }
        if(!isNullorEmpty(apqRecord.getApqWhoResp())){
            headerContent.setAssignedTo(apqRecord.getApqWhoResp() + "  " + getLoginIdFullName(apqRecord.getApqWhoResp()));
        }
        if(!isNullorEmpty(apqRecord.getApqInspector())){
            headerContent.setCreatedBy(apqRecord.getApqInspector() + "  " + getLoginIdFullName(apqRecord.getApqInspector()));
        }
        headerContentDataSource.add(headerContent);
    }

    private String getConvertedApqStatus(String status){
        switch(status) {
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

    private void fillApprovalData(List<ApqAppr> approvalRows, ApqRecord apqRecord, boolean showBlankApproval,
                                  List<MemoTextForReportDTO> approvalCommentDataSource, List<String> attachmentNames,
                                  List<Long> attachments) throws SQLException, Exception {
        approvalRows.addAll(advProductQualityDAO.getApqApprovals(apqRecord.getApqsn(), apqRecord.getBusinessUnit()));
        for (ApqAppr item : approvalRows) {
            item = timeZoneConvertService.convertTimeZoneForApqAppr(item);
        }

        if(showBlankApproval && approvalRows.isEmpty()) {
            approvalRows.add(new ApqAppr());
        }

        approvalCommentDataSource.addAll(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqRecord.getBusinessUnit(), apqRecord.getApprovalMtsn()));

        //attachments
        if(apqRecord.getAttachGrpAppr() > 0) {
            attachments.add(apqRecord.getAttachGrpAppr());
            attachmentNames.addAll(reportService.getAttachmentFileNameList(apqRecord.getAttachGrpAppr(), apqRecord.getBusinessUnit(), "A","APQ"));
        }
    }

    private void fillProcessingData(List<ApqProcessingReportDTO> apqProcessingData, ApqRecord apqRecord, long apqTypePk,
                                    List<Long> attachmentList) throws SQLException {
        ApqProcessingReportDTO apqProcess = new ApqProcessingReportDTO();
        copyProperties(apqRecord, apqProcess);

        apqProcess.setProcessingText(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqRecord.getBusinessUnit(), apqRecord.getProcessingMtsn()));
        apqProcess.setRiskAssessmentText(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqRecord.getBusinessUnit(), apqRecord.getRiskMtsn()));

        if(apqRecord.getRiskAttachmentGrp() > 0) {
            attachmentList.add(apqRecord.getRiskAttachmentGrp());
        }
        if(apqRecord.getProcessingAttachGrp() > 0) {
            attachmentList.add(apqRecord.getProcessingAttachGrp());
        }

        List<DataSegmentForReportDTO> dataSegmentList = getCustomDataForApqScreen(apqTypePk, apqRecord.getTypeRev(),
                EnumTypes.APQ_SCREEN_NAME.APQ_CLOSURE.getValue(), apqRecord.getApqsn(), apqRecord.getBusinessUnit(), attachmentList);
        apqProcess.setDataSegmentList(dataSegmentList);
        apqProcessingData.add(apqProcess);

    }

    private void fillApqClosureDataFromUI(List<ApqClosureReportDTO> closureData, ApqRecord apqRecord, boolean printIfNoData, boolean printClosureText,
                                          List<Long> attachmentList, long apqTypePk) throws IllegalArgumentException, SQLException {
        ApqClosureReportDTO closure = new ApqClosureReportDTO();
        closure.setDateRev(apqRecord.getDateModified());
        closure.setRevision(apqRecord.getRevision());
        closure.setRevisedBy(apqRecord.getWhoModified() + "  "+getLoginIdFullName(apqRecord.getWhoModified()));
        closure.setApqDocumentCompleted(apqRecord.getApqDocumentCompleted());
        if(printClosureText) {
            closure.setClosCom(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqRecord.getBusinessUnit(), apqRecord.getClosureMtsn()));
        }
        //attachments
        if(apqRecord.getClosureAttachmentGrp() > 0) {

            List<String> attachments = reportService.getAttachmentFileNameList(apqRecord.getClosureAttachmentGrp(), apqRecord.getBusinessUnit(), "A","APQ");
            String closureAttachments = "";
            for(String attachment : attachments) {
                closureAttachments += attachment + "  ";
            }
            closure.setAttachment(isNullorEmpty(closureAttachments) ? null: closureAttachments);
            attachmentList.add(apqRecord.getClosureAttachmentGrp());
        }
        List <DataSegmentForReportDTO> dataSegmentList = getCustomDataForApqScreen(apqTypePk, apqRecord.getTypeRev(),
                EnumTypes.APQ_SCREEN_NAME.APQ_CLOSURE.getValue(), apqRecord.getApqsn(), apqRecord.getBusinessUnit(), attachmentList);
        closure.setDataSegmentList(dataSegmentList);
        closureData.add(closure);
        if(printIfNoData && closureData.isEmpty()) {
            ApqClosureReportDTO emptyRecord = new ApqClosureReportDTO();
            closureData.add(emptyRecord);
        }

    }

    private String getLoginIdFullName(String loginId) {
        if(loginId == null) {
            return "";
        }
        AcIds acIds = accessConterolDAO.getLoginId(loginId);
        if(acIds != null) {
            return formatObjectToString(acIds.getFirstname()) + " " + formatObjectToString(acIds.getLastname());
        }
        return "";
    }

    private String formatObjectToString(Object obj) {
        if(obj == null) {
            return "";
        }
        return String.valueOf(obj);
    }

    private void fillApqActionHistory(List<ApqAging> response, ApqRecord apqRecord, List<Long> attachmentList) throws Exception{
        response.addAll(advProductQualityDAO.getApqActionHistory(apqRecord.getApqsn(), apqRecord.getBusinessUnit()));
        for(ApqAging actionHistory : response){
            actionHistory = timeZoneConvertService.convertTimeZoneForApqAging(actionHistory);
            if(!isNull(actionHistory.getAttachmentGrp()) && actionHistory.getAttachmentGrp() > 0){
                attachmentList.add(actionHistory.getAttachmentGrp());
            }
        }
    }

    private void fillTaskPlanData(List<ApqTaskPlanDataSourceDTO> apqTaskPlanData,ApqRecord apqRecord, boolean includeDetail, List<Long> attachmentList) throws SQLException, Exception {
        ApqTaskPlanDataSourceDTO response = new ApqTaskPlanDataSourceDTO();
        List<ApqTaskPlan> apqTaskPlansFromDb = advProductQualityDAO.getApqTaskPlansFromDb(apqRecord.getBusinessUnit(), apqRecord.getApqsn());
        for (ApqTaskPlan item : apqTaskPlansFromDb) {
            item = timeZoneConvertService.convertTimeZoneForApqTaskPlan(item);
        }

        Comparator comparator = (arg0, arg1) -> {
            ApqTaskPlan apqTaskPlan1 = (ApqTaskPlan)arg0;
            ApqTaskPlan apqTaskPlan2 = (ApqTaskPlan)arg1;

            int result = apqTaskPlan1.getTaskSequence().compareTo(apqTaskPlan2.getTaskSequence());
            if(result == 0) {
                if(isNull(apqTaskPlan1.getScheduledStartDate()) && isNull(apqTaskPlan2.getScheduledStartDate())
                || isNull(apqTaskPlan2.getScheduledStartDate())){
                    result = 0;
                }
                else if(isNull(apqTaskPlan1.getScheduledStartDate())){
                    result = 1;
                }else{
                    result = apqTaskPlan1.getScheduledStartDate().compareTo(apqTaskPlan2.getScheduledStartDate());
                }

            }
            return result;
        };
        Collections.sort(apqTaskPlansFromDb, comparator);
        response.setApqSummaryList(getApqSummary(apqTaskPlansFromDb));
        if(includeDetail){
            response.setApqTreeList(getApqTaskPlanTreelist(apqTaskPlansFromDb, apqRecord, attachmentList));
        }else{
            response.setApqTreeList(null);
        }
        apqTaskPlanData.add(response);
    }

    List<ApqTaskPlanReportDTO> getApqSummary(List<ApqTaskPlan> apqTaskPlansFromDb ){
        List<ApqTaskPlan> apqHeaderList = apqTaskPlansFromDb.stream().filter(x->"T".equals(x.getIsHeader())).collect(Collectors.toList());
        List<ApqTaskPlanReportDTO> apqSummaryList = new ArrayList<>();
        for(ApqTaskPlan apqTaskPlan : apqHeaderList){
            ApqTaskPlanReportDTO row = new ApqTaskPlanReportDTO();
            copyProperties(apqTaskPlan, row);
            row.setTaskStatus(getTaskStatus(apqTaskPlansFromDb, apqTaskPlan));
            apqSummaryList.add(row);
        }
        return apqSummaryList;
    }

    List<ApqTaskPlanReportDTO> getApqTaskPlanTreelist(List<ApqTaskPlan> apqTaskPlansFromDb,
                                                      ApqRecord apqRecord, List<Long> attachmentList) throws SQLException {
        List<ApqTaskPlanReportDTO> response = new ArrayList<>();

        for (ApqTaskPlan apqTaskPlan : apqTaskPlansFromDb) {
            ApqTaskPlanReportDTO row = new ApqTaskPlanReportDTO();
            copyProperties(apqTaskPlan, row);
            row.setTaskPlanText(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqRecord.getBusinessUnit(), apqTaskPlan.getTaskPlanMtsn()));
            row.setResultsText(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.APQ.name(), apqRecord.getBusinessUnit(), apqTaskPlan.getResultMtsn()));

            // attachments
            if (apqTaskPlan.getAttachGrpResult() > 0) {
                attachmentList.add(apqTaskPlan.getAttachGrpResult());
                row.setResultsAttachmentsNames(reportService.getAttachmentFileNameList(apqTaskPlan.getAttachGrpResult(), apqTaskPlan.getBusinessUnit(), "A", "APQ"));
            }
            if (apqTaskPlan.getAttachGrpTaskPlan() > 0) {
                attachmentList.add(apqTaskPlan.getAttachGrpTaskPlan());
                row.setInstructionAttachmentsNames(reportService.getAttachmentFileNameList(apqTaskPlan.getAttachGrpTaskPlan(), apqTaskPlan.getBusinessUnit(), "A", "APQ"));
            }
            response.add(row);
        }

        return response;
    }

    private String getTaskStatus(List<ApqTaskPlan> apqTaskPlansFromDb, ApqTaskPlan headerTask){
        int index = apqTaskPlansFromDb.indexOf(headerTask);
        boolean late = false;
        Date currentDate = dateUtils.getCurrentUTCDate();
        for(int i=index + 1; i< apqTaskPlansFromDb.size() && !"T".equals(apqTaskPlansFromDb.get(i).getIsHeader()); i++){
            ApqTaskPlan subTask = apqTaskPlansFromDb.get(i);
            if("F".equals(subTask.getTaskComplete()) && !isNull(subTask.getDateActionDue()) && currentDate.after(subTask.getDateActionDue())
                    && (isNull(subTask.getDateExtended()) || currentDate.after(subTask.getDateExtended()))){
                late = true;
                break;
            }
        }
        return late ? "Late" : "Ontime";
    }

    private List<DataSegmentForReportDTO> getCustomDataForApqScreen(long apqTypePk, long typeRev, String screenName, long apqSn,
                                                                    String businessUnit, List<Long> attachmentList) throws SQLException {
        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                new CustomElementGetRequestDTO(apqTypePk, typeRev, "APQ",
                        screenName, apqSn, businessUnit));
        if (!isNull(customElementResponse) && !isNull(customElementResponse.getElements()) && !customElementResponse.getElements().isEmpty()) {
            return getDataSegmentFieldsList(customElementResponse, apqSn, screenName, businessUnit, attachmentList);
        }
        return new ArrayList<>();
    }

    private List<DataSegmentForReportDTO> getDataSegmentFieldsList(CustomElementGetResponseDTO customElementResponse, long apqsn, String screenName, String businessUnit, List <Long> attachmentList) throws SQLException {
        List<Long> elementIdList = customElementResponse.getElements().stream()
                .map(CustomElementDTO::getElementId)
                .collect(Collectors.toList());
        ApqCustomDataGetRequestDTO apqCustomDataGetRequestDTO = new ApqCustomDataGetRequestDTO();
        apqCustomDataGetRequestDTO.setElementIdList(elementIdList);
        apqCustomDataGetRequestDTO.setBusinessUnit(businessUnit);
        apqCustomDataGetRequestDTO.setApqsn(apqsn);
        apqCustomDataGetRequestDTO.setScreenName(screenName);
        ApqCustomDataGetResponseDTO apqCustomDataResponse = customDataCaptureService.getApqCustomElementsData(apqCustomDataGetRequestDTO);
        if (!isNull(apqCustomDataResponse) && !isNull(apqCustomDataResponse.getCustomElementsData()) && !apqCustomDataResponse.getCustomElementsData().isEmpty()) {
            return reportService.fillDataSegmentData(customElementResponse.getElements(), apqCustomDataResponse.getInterfaceCustomData(), attachmentList, "APQ");
        }
        return new ArrayList<>();
    }
}
