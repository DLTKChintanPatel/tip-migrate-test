// LINT_TAG E07510C22880E248DBFD999B1F5750E9800E9EFB854D7D59254D54B8021261B6
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.FailureModeEffectsDAO;
import com.tiptech.tipqadatamodel.dao.FmeProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.FmeAging;
import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.FmeListResultDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessingReportDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessreportHeaderContentDTO;
import com.tiptech.tipqadatamodel.dto.FmeReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDataSourceDTO;
import com.tiptech.tipqadatamodel.dto.FmeTaskPlanReportDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.FmeClosureReportDTO;
import com.tiptech.tipqaservices.dto.FmeCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.FmeCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.FmeProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FmeProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.FmeProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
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
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;


@Service(value = "FailureModeEffectsReportService")
@Scope("singleton")
public class FailureModeEffectsReportService extends BaseDAO {

    @Autowired
    private FmeProcessReportDAO fmeProcessReportDAO;

    @Autowired
    private FailureModeEffectsDAO failureModeEffectsDAO;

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
    private FmeTypeDAO fmeTypeDAO;

    @Autowired
    private AccessControlDAO accessConterolDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    public BaseDTO deleteFmeProcessReportRecord(FmeProcessReportDeleteRequestDTO request){
        BaseDTO response = new BaseDTO();
        FmeProcessReport fmeProcessReport = fmeProcessReportDAO.getFmeProcessReportRecordData(request.getFmeRptType(),
                request.getBusinessUnit());
        if (!isNull(fmeProcessReport)) {
            deleteFmeTypeRptTypeRelRecords(request.getFmeRptType(), request.getBusinessUnit());
            fmeProcessReportDAO.deleteObject(fmeProcessReport);
        } else {
            response.setMessage("FME_PROCESS_REPORT_NOT_FOUND");
        }
        return response;
    }

    public FmeProcessReportListResponseDTO getFmeProcessReportList(BaseRequestDTO request) {
        FmeProcessReportListResponseDTO response = new FmeProcessReportListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<FmeProcessReport> fmeProcessReportList = fmeProcessReportDAO.getFmeProcessReportTypeRecordsList(businessUnits);
        response.setFmeProcessReportList(fmeProcessReportList);
        return response;
    }

    public FmeProcessReportUpdateSaveResponseDTO updateSaveFmeProcessReportRecord(
            FmeProcessReportUpdateSaveRequestDTO request) {
        FmeProcessReportUpdateSaveResponseDTO response = new FmeProcessReportUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getFmeProcessReportRecord().getBusinessUnit());
        FmeProcessReport fmeProcessReportRecord = fmeProcessReportDAO.getFmeProcessReportRecordData(
                request.getFmeProcessReportRecord().getFmeRptType(), businessUnits);
        FmeProcessReport newFmeProcessReportRecord = new FmeProcessReport();
        if (request.isIsNew()) {
            if (!isNull(fmeProcessReportRecord)) {
                response.setMessage("DUPLICATE_FME_PROCESS_REPORT");
                return response;
            }
        } else if (isNull(fmeProcessReportRecord)) {
            response.setMessage("FME_PROCESS_REPORT_NOT_FOUND");
            return response;
        }

        copyProperties(request.getFmeProcessReportRecord(), newFmeProcessReportRecord);
        if (request.getFmeProcessReportRecord().isIntroTextUpdated()) {
            newFmeProcessReportRecord.setIntroMtsn(memoService.saveMemo("FME", newFmeProcessReportRecord.getBusinessUnit(),
                    request.getFmeProcessReportRecord().getIntroText(), newFmeProcessReportRecord.getIntroMtsn()));
        }
        if (request.getFmeProcessReportRecord().isCloseTextUpdated()) {
            newFmeProcessReportRecord.setCloseMtsn(memoService.saveMemo("FME", newFmeProcessReportRecord.getBusinessUnit(),
                    request.getFmeProcessReportRecord().getCloseText(), newFmeProcessReportRecord.getCloseMtsn()));
        }
        if (request.getFmeProcessReportRecord().isPageHeaderTextUpdated()) {
            newFmeProcessReportRecord.setPageHeaderMtsn(
                    memoService.saveMemo("FME", newFmeProcessReportRecord.getBusinessUnit(),
                            request.getFmeProcessReportRecord().getPageHeaderText(), newFmeProcessReportRecord.getPageHeaderMtsn()));
        }
        if (request.getFmeProcessReportRecord().isPageFooterTextUpdated()) {
            newFmeProcessReportRecord.setPageFooterMtsn(
                    memoService.saveMemo("FME", newFmeProcessReportRecord.getBusinessUnit(),
                            request.getFmeProcessReportRecord().getPageFooterText(), newFmeProcessReportRecord.getPageFooterMtsn()));
        }
        fmeProcessReportDAO.saveOrUpdate(newFmeProcessReportRecord);
        fmeProcessReportRecord = fmeProcessReportDAO.getFmeProcessReportRecordData(
                request.getFmeProcessReportRecord().getFmeRptType(), request.getFmeProcessReportRecord().getBusinessUnit());
        response.setFmeProcessReportRecord(fmeProcessReportRecord);
        return response;
    }

    public ReportResponseDTO generateFmeReportFromUI(FmeReportRequestDTO request) throws Throwable {
        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
        ReportResponseDTO response = new ReportResponseDTO();

        if ("listOfAllFme".equals(request.getReportOption())) {
            response = fillJasperReportForAllFme(request, request.getFmesnList(), request.getBusinessUnit());
            reportToWriteList.add(new ReportRequestToWriteDTO(response, null));
        } else {
            String webAppContextPath = context.getRealPath("");
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"fmeProcessReport" + File.separator + "fmeProcessReport.jasper";
            List<Long> fmesnList = request.getFmesnList();
            for(Long fmesn : fmesnList) {
                List <Long> attachmentList = new ArrayList<>();
                FmeReportRequestDTO req = new FmeReportRequestDTO();
                PropertyHelper.copyProperties(request, req);
                req.setFmesn(fmesn);
                ReportResponseDTO responsePdf =  this.fillJasperReportFromUI(compiledReportFilePath, req, attachmentList);
                List<AttachmentRequestDTO> attachmentRequestDTOList = new ArrayList<>();
                for (Long attachmentGroup : attachmentList) {
                    AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
                    attachmentRequest.setAttachmentGrp(attachmentGroup);
                    attachmentRequest.setBusinessUnit(request.getBusinessUnit());
                    attachmentRequest.setrStatus("A");
                    attachmentRequest.setModuleType("FME");
                    attachmentRequestDTOList.add(attachmentRequest);
                }
                reportToWriteList.add(new ReportRequestToWriteDTO(responsePdf, request.isPrintRelatedAttachments() && attachmentRequestDTOList.size() > 0 ? attachmentRequestDTOList : null));
            }
        }
        response = reportService.generateZipReport(reportToWriteList, "FmeProcessReport", request.getBusinessUnit(), request.isPrintRelatedAttachments());
        return response;
    }

    public ReportResponseDTO fillJasperReportForAllFme(FmeReportRequestDTO request, List<Long> fmesnList, String businessUnit) throws Exception {
        /* Fetching All FME Records */
        List<FmeListResultDTO> fmeDataList = new ArrayList<>();

        if(!fmesnList.isEmpty()){
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
            fmeDataList = failureModeEffectsDAO.getFmeList(null, null, null,
                    businessUnit, businessUnitList, null, new QueryOptionsDTO(), 0, 0L, fmesnList);
        }

        /* Convert List to JRBeanCollectionDataSource */
        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(fmeDataList);

        /* Map to hold Jasper report Parameters */
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("ItemDataSource", itemsJRBean);

        parameters.put("companyLogo", reportService.getCompanyLogo());
        parameters.put("showGraphicHeader", request.isHeaderImage() ? "T": "F");

        /* Using compiled version(.jasper) of Jasper report to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "fmeProcessReport" + File.separator + "fmeProcessReportForAllFme.jasper";
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "FME_Process_Report_For_All_FME.pdf");

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private ReportResponseDTO fillJasperReportFromUI(String compiledReportFilePath, FmeReportRequestDTO request, List<Long> attachmentList) throws Exception {
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(request.getFmesn(), request.getBusinessUnit());
        fmeRecord = timeZoneConvertService.convertTimeZoneForFME(fmeRecord);
        FmeListResultDTO fmeData = new FmeListResultDTO();

        copyProperties(fmeRecord, fmeData);
        fmeData.setFmeInspector(fmeRecord.getFmeInspector() + " " + getLoginIdFullName(fmeRecord.getFmeInspector()));
        fmeData.setWhoModified(fmeRecord.getWhoModified() + "  " + getLoginIdFullName(fmeRecord.getWhoModified()));
        fmeData.setFmeWhoResp(fmeRecord.getFmeWhoResp() + "  " + getLoginIdFullName(fmeRecord.getFmeWhoResp()));

        GItemMaster itemMaster = itemDAO.getItemMaster(fmeRecord.getFmePn(), buList);
        if(itemMaster != null) {
            fmeData.setPartDescription(itemMaster.getPartDesc());
        }

        if(!isNullorEmpty(fmeRecord.getFmeSupplier())){
            GVendor vendor = gVendorDAO.getGVendor(fmeRecord.getFmeSupplier(), buList);
            if(vendor != null) {
                fmeData.setSupplierName(vendor.getVName());
            }
        }

        FmeTypeHist fmeTypeHist = new FmeTypeHist();
        if (!isNull(fmeRecord)) {
            fmeTypeHist = fmeTypeDAO.getFmeTypeHist(fmeRecord.getFmeType(), fmeRecord.getTypeRev(), buList);
            if(isNull(fmeTypeHist)){
                fmeTypeHist = new FmeTypeHist();
            }
        }

        ArrayList<FmeProcessreportHeaderContentDTO> headerContents = new ArrayList<>();
        List <FmeProcessReport> fmeProcessReportTypeDataSource = new ArrayList<>();
        ArrayList<FmeListResultDTO> fmeIdentificationData = new ArrayList<>();
        List <DataSegmentForReportDTO> identificationDataSegmentList = new ArrayList<>();
        ArrayList<FmeProcessingReportDTO> fmeProcessingData = new ArrayList<>();
        ArrayList<FmeTaskPlanDataSourceDTO> fmeTaskPlanData = new ArrayList<>();
        List<String> approvalAttachments = new ArrayList<>();
        List<FmeAppr> approvalRows = new ArrayList<>();
        ArrayList<FmeClosureReportDTO> fmeClosureData = new ArrayList<>();
        List <FmeAging> fmeHistoryData = new ArrayList<>();

        FmeProcessReport fmeProcessReport = failureModeEffectsDAO.getFmeProcessReportRecordData(request.getReportType(), request.getReportBusinessUnit());
        fillHeaderContents(headerContents, fmeRecord);

        //FME Identification Data
        fillIdentificationData(fmeIdentificationData, fmeData, fmeTypeHist.getFmeTypePk(), fmeTypeHist.getTypeRev(),
                identificationDataSegmentList, attachmentList);
        JRBeanCollectionDataSource fmeIdentificationDataSource = new JRBeanCollectionDataSource(fmeIdentificationData);

        //FME Processing Data
        fillProcessingData(fmeProcessingData, fmeRecord, fmeTypeHist.getFmeTypePk(), attachmentList);
        JRBeanCollectionDataSource fmeProcessingDataSource = new JRBeanCollectionDataSource(fmeProcessingData);

        //FME Task Plan Data
        fillTaskPlanData(fmeTaskPlanData, fmeRecord, request.isIncludeTaskPlanning(), attachmentList);
        JRBeanCollectionDataSource fmeTaskPlanDataSource = !fmeTaskPlanData.isEmpty() ? new JRBeanCollectionDataSource(fmeTaskPlanData) : null;

        //FME Approval
        fillApprovalData(approvalRows, fmeRecord, "T".equals(fmeProcessReport.getShowBlankApproval()),
                approvalAttachments, attachmentList);
        approvalRows = timeZoneConvertService.convertTimeZoneForFMEApprovals(approvalRows);
        JRBeanCollectionDataSource fmeApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);

        //FME Closure Data
        fillFmeClosureDataFromUI(fmeClosureData, fmeRecord, "T".equals(fmeProcessReport.getShowBlankClosure()),
                "T".equals(fmeProcessReport.getShowCloseMtsn()), attachmentList, fmeTypeHist.getFmeTypePk());
        JRBeanCollectionDataSource fmeClosureDataSource = new JRBeanCollectionDataSource(fmeClosureData);

        //FME Action History Data
        fillFmeActionHistory(fmeHistoryData, fmeRecord, attachmentList);
        fmeHistoryData = timeZoneConvertService.convertTimeZoneForFMEAging(fmeHistoryData);
        JRBeanCollectionDataSource fmeActionHistoryDataSource = new JRBeanCollectionDataSource(fmeHistoryData);

        Map parameters = new HashMap();
        parameters.put("companyLogo", reportService.getCompanyLogo());

        parameters.put("showGraphicHeader", request.isHeaderImage() ? "T": "F");
        parameters.put("identificationDataSegmentList", identificationDataSegmentList);

        parameters.put("introductionContent", reportService.getPrintableMemoTextDtoFromMtsn("FME", fmeProcessReport.getBusinessUnit(), fmeProcessReport.getIntroMtsn()));
        parameters.put("attentionText", fmeProcessReport.getAttention());
        parameters.put("headerText",
                reportService.getBlankLines(fmeProcessReport.getDfltLinesHeader()) +
                getTextForFmeReport(fmeProcessReport.getPageHeaderMtsn(), fmeProcessReport.getBusinessUnit(), !isNull(fmeProcessReport.getPageHeaderMtsn())));
        parameters.put("bodyLines", reportService.getBlankLines(fmeProcessReport.getDfltLinesBody()));
        parameters.put("footerText",
                getTextForFmeReport(fmeProcessReport.getPageFooterMtsn(), fmeProcessReport.getBusinessUnit(), !isNull(fmeProcessReport.getPageFooterMtsn())) +
                reportService.getBlankLines(fmeProcessReport.getDfltLinesFooter()));
        parameters.put("closingContent", reportService.getPrintableMemoTextDtoFromMtsn("FME", fmeProcessReport.getBusinessUnit(), fmeProcessReport.getCloseMtsn()));

        parameters.put("author", "T".equals(fmeProcessReport.getShowAuthor()) ? fmeProcessReport.getAuthor() : null);
        parameters.put("authTitle", "T".equals(fmeProcessReport.getShowAuthTitle()) ? fmeProcessReport.getAuthTitle() : null);

        parameters.put("reportHeader", "FME Process Report");
        parameters.put("fmeNumber", fmeRecord.getFmenumber());
        parameters.put("revision", String.valueOf(fmeRecord.getFmeRev()));
        parameters.put("assignedTo", fmeRecord.getFmeWhoResp());
        parameters.put("createdBy", fmeRecord.getFmeInspector());
        parameters.put("status", getConvertedFmeStatus(fmeRecord.getFmeStatus()));
        parameters.put("businessUnit", fmeRecord.getBusinessUnit());

        parameters.put("headerDataSource", headerContents);
        parameters.put("fmeIdentificationDataSource", fmeIdentificationDataSource);
        parameters.put("fmeProcessingDataSource", fmeProcessingDataSource);

        parameters.put("fmeApprovalsDataSource", fmeApprovalDataSource);
        parameters.put("fmeApprovalCommentsContent", reportService.getPrintableMemoTextDtoFromMtsn("FME", fmeRecord.getBusinessUnit(), fmeRecord.getApprovalMtsn()));
        parameters.put("fmeApprovalAttachments", approvalAttachments);

        parameters.put("fmeClosureDataSource", fmeClosureDataSource);
        parameters.put("fmeActionHistoryDataSource", fmeActionHistoryDataSource);
        parameters.put("fmeTaskPlanDataSource", fmeTaskPlanDataSource);

        fmeProcessReportTypeDataSource.add(fmeProcessReport);
        JRBeanCollectionDataSource fmeProcessReportTypeDataSourceForReport = new JRBeanCollectionDataSource(fmeProcessReportTypeDataSource);
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, fmeProcessReportTypeDataSourceForReport);
            System.out.println(fmeRecord.getFmenumber()+"_"+"FME Process Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, fmeRecord.getFmenumber()+"_"+"FME Process Report.pdf");

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private void fillIdentificationData(List<FmeListResultDTO> fmeIdentificationData, FmeListResultDTO fmeData, long fmeTypePk, long typeRev,
                                       List <DataSegmentForReportDTO> identificationDataSegmentList, List<Long> attachmentList) throws SQLException {
        fmeIdentificationData.add(fmeData);
        identificationDataSegmentList.addAll(getCustomDataForFmeScreen(fmeTypePk, typeRev,
                EnumTypes.FME_SCREEN_NAME.FME_IDENTIFICATION.getValue(), fmeData.getFmesn(), fmeData.getBusinessUnit(), attachmentList));
    }

    private void fillHeaderContents(List<FmeProcessreportHeaderContentDTO> headerContentDataSource, FmeRecord fmeRecord) {
        FmeProcessreportHeaderContentDTO headerContent = new FmeProcessreportHeaderContentDTO();
        headerContent.setFmeNumber(fmeRecord.getFmenumber());
        headerContent.setRevision(fmeRecord.getFmeRev());
        headerContent.setBusinessUnit(fmeRecord.getBusinessUnit());
        if(!isNullorEmpty(fmeRecord.getFmeStatus())) {
            headerContent.setFmeStatus(getConvertedFmeStatus(fmeRecord.getFmeStatus()));
        }
        if(!isNullorEmpty(fmeRecord.getFmeWhoResp())){
            headerContent.setAssignedTo(fmeRecord.getFmeWhoResp() + "  " + getLoginIdFullName(fmeRecord.getFmeWhoResp()));
        }
        if(!isNullorEmpty(fmeRecord.getFmeInspector())){
            headerContent.setCreatedBy(fmeRecord.getFmeInspector() + "  " + getLoginIdFullName(fmeRecord.getFmeInspector()));
        }
        headerContentDataSource.add(headerContent);
    }

    private String getConvertedFmeStatus(String status){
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

    private void fillApprovalData(List<FmeAppr> approvalRows, FmeRecord fmeRecord, boolean showBlankApproval,
                                  List<String> attachmentNames, List<Long> attachments) throws SQLException{
        approvalRows.addAll(failureModeEffectsDAO.getFmeApprovals(fmeRecord.getFmesn(), fmeRecord.getBusinessUnit()));
        if(showBlankApproval && approvalRows.isEmpty()) {
            approvalRows.add(new FmeAppr());
        }

        //attachments
        if(!isNull(fmeRecord.getAttachGrpAppr())  && (fmeRecord.getAttachGrpAppr() > 0)){
            attachments.add(fmeRecord.getAttachGrpAppr());
            attachmentNames.addAll(reportService.getAttachmentFileNameList(fmeRecord.getAttachGrpAppr(), fmeRecord.getBusinessUnit(), "A","FME"));
        }
    }

    private void fillProcessingData(List<FmeProcessingReportDTO> fmeProcessingData, FmeRecord fmeRecord, long fmeTypePk,
                                    List<Long> attachmentList) throws SQLException {
        FmeProcessingReportDTO fmeProcess = new FmeProcessingReportDTO();
        copyProperties(fmeRecord, fmeProcess);

        fmeProcess.setProcessingTextContent(reportService.getPrintableMemoTextDtoFromMtsn("FME", fmeRecord.getBusinessUnit(), fmeRecord.getProcessingMtsn()));

//        if(!isNull(fmeRecord.getRiskAttachmentGrp())  && (fmeRecord.getRiskAttachmentGrp() > 0)){
//            attachmentList.add(fmeRecord.getRiskAttachmentGrp());
//        }
        if(!isNull(fmeRecord.getProcessingAttachGrp())  && (fmeRecord.getProcessingAttachGrp() > 0)){
            attachmentList.add(fmeRecord.getProcessingAttachGrp());
        }

        List <DataSegmentForReportDTO> dataSegmentList = getCustomDataForFmeScreen(fmeTypePk, fmeRecord.getTypeRev(),
                EnumTypes.FME_SCREEN_NAME.FME_PROCESSING.getValue(), fmeRecord.getFmesn(), fmeRecord.getBusinessUnit(), attachmentList);
        fmeProcess.setDataSegmentList(dataSegmentList);
        fmeProcessingData.add(fmeProcess);

    }

    private void fillFmeClosureDataFromUI(List<FmeClosureReportDTO> closureData, FmeRecord fmeRecord, boolean printIfNoData, boolean printClosureText,
                                          List<Long> attachmentList, long fmeTypePk) throws IllegalArgumentException, SQLException {
        FmeClosureReportDTO closure = new FmeClosureReportDTO();
        closure.setDateRev(fmeRecord.getDateModified());
        closure.setRevision(fmeRecord.getRevision());
        closure.setRevisedBy(fmeRecord.getWhoModified() + "  "+getLoginIdFullName(fmeRecord.getWhoModified()));
        closure.setFmeDocumentCompleted(fmeRecord.getFmeDocumentCompleted());
        closure.setClosureCommentContent(reportService.getPrintableMemoTextDtoFromMtsn("FME", fmeRecord.getBusinessUnit(), fmeRecord.getClosureMtsn()));
        //attachments
        if(!isNull(fmeRecord.getClosureAttachmentGrp()) && (fmeRecord.getClosureAttachmentGrp() > 0)){

            List<String> attachments = reportService.getAttachmentFileNameList(fmeRecord.getClosureAttachmentGrp(), fmeRecord.getBusinessUnit(), "A","FME");
            String closureAttachments = "";
            for(String attachment : attachments) {
                closureAttachments += attachment + "  ";
            }
            closure.setAttachment(isNullorEmpty(closureAttachments) ? null: closureAttachments);
            attachmentList.add(fmeRecord.getClosureAttachmentGrp());
        }
        List <DataSegmentForReportDTO> dataSegmentList = getCustomDataForFmeScreen(fmeTypePk, fmeRecord.getTypeRev(),
                EnumTypes.FME_SCREEN_NAME.FME_CLOSURE.getValue(), fmeRecord.getFmesn(), fmeRecord.getBusinessUnit(), attachmentList);
        closure.setDataSegmentList(dataSegmentList);
        closureData.add(closure);
        if(printIfNoData && closureData.isEmpty()) {
            FmeClosureReportDTO emptyRecord = new FmeClosureReportDTO();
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

    private List<FmeAging> fillFmeActionHistory(List<FmeAging> response, FmeRecord fmeRecord, List<Long> attachmentList) {
        response.addAll(failureModeEffectsDAO.getFmeActionHistory(fmeRecord.getFmesn(), fmeRecord.getBusinessUnit()));
        for(FmeAging actionHistory : response){
            if(!isNull(actionHistory.getAttachmentGrp()) && actionHistory.getAttachmentGrp() > 0){
                attachmentList.add(actionHistory.getAttachmentGrp());
            }
        }
        return response;
    }

    private void fillTaskPlanData(List<FmeTaskPlanDataSourceDTO> fmeTaskPlanData,FmeRecord fmeRecord, boolean includeDetail, List<Long> attachmentList) throws SQLException {
        FmeTaskPlanDataSourceDTO response = new FmeTaskPlanDataSourceDTO();
        List<FmeTaskPlan> fmeTaskPlansFromDb = failureModeEffectsDAO.getFmeTaskPlansFromDb(fmeRecord.getBusinessUnit(), fmeRecord.getFmesn());

        Comparator comparator = (arg0, arg1) -> {
            FmeTaskPlan fmeTaskPlan1 = (FmeTaskPlan)arg0;
            FmeTaskPlan fmeTaskPlan2 = (FmeTaskPlan)arg1;

            return fmeTaskPlan1.getTaskSequence().compareTo(fmeTaskPlan2.getTaskSequence());
        };
        Collections.sort(fmeTaskPlansFromDb, comparator);
        if(includeDetail){
            response.setFmeTreeList(getFmeTaskPlanTreelist(fmeTaskPlansFromDb, fmeRecord, attachmentList));
        }else{
            response.setFmeTreeList(null);
        }
        fmeTaskPlanData.add(response);
    }
    private List<FmeTaskPlanReportDTO> getFmeTaskPlanTreelist(List<FmeTaskPlan> fmeTaskPlansFromDb,
                                                              FmeRecord fmeRecord, List<Long> attachmentList) throws SQLException { //NOPMD
        List<FmeTaskPlanReportDTO> response = new ArrayList<>();
        FmeType fmeType = fmeTypeDAO.getFmeType(fmeRecord.getFmeType(), fmeRecord.getBusinessUnit());

        for (FmeTaskPlan fmeTaskPlan : fmeTaskPlansFromDb) {
            FmeTaskPlanReportDTO row = new FmeTaskPlanReportDTO();
            copyProperties(fmeTaskPlan, row);
            if(!isNull(fmeType)) {
                row.setRpnColor(getRpnColor(fmeTaskPlan.getRpn(), fmeType));
                row.setReEvalRpnColor(getRpnColor(fmeTaskPlan.getReEvalRpn(), fmeType));
            }
            if(!isNullorEmpty(fmeTaskPlan.getCanumber())) {
                Correct correct = correctiveActionDAO.getCaRecordByCaNumber(fmeRecord.getBusinessUnit(), fmeTaskPlan.getCanumber());
                row.setCaStatus(correct.getCaStatus());
            } else {
                row.setCaStatus(null);
            }
            response.add(row);
        }

        return response;
    }

    private String getRpnColor(Long rpn, FmeType fmeType) {
        if (!isNull(rpn)) {
            if (!isNull(fmeType.getRiskPriorityExtrThres()) && rpn >= fmeType.getRiskPriorityExtrThres()) {
                return fmeType.getRiskPriorityExtrColor();
            } else if (!isNull(fmeType.getRiskPriorityHighThres()) && !isNull(fmeType.getRiskPriorityExtrThres()) 
                    && rpn >= fmeType.getRiskPriorityHighThres() && rpn < fmeType.getRiskPriorityExtrThres()) {
                return fmeType.getRiskPriorityHighColor();
            } else if (!isNull(fmeType.getRiskPriorityMedThres()) && !isNull(fmeType.getRiskPriorityHighThres()) 
                    && rpn >= fmeType.getRiskPriorityMedThres() && rpn < fmeType.getRiskPriorityHighThres()) {
                return fmeType.getRiskPriorityMedColor();
            } else {
                return fmeType.getRiskPriorityLowColor();
            }
        } else {
            return null;
        }
    }

    private List<DataSegmentForReportDTO> getCustomDataForFmeScreen(long fmeTypePk, long typeRev, String screenName, long fmeSn,
                                                                    String businessUnit, List<Long> attachmentList) throws SQLException {
        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                new CustomElementGetRequestDTO(fmeTypePk, typeRev, "FME",
                        screenName, fmeSn, businessUnit));
        if (!isNull(customElementResponse) && !isNull(customElementResponse.getElements()) && customElementResponse.getElements().size() > 0) {
            return getDataSegmentFieldsList(customElementResponse, fmeSn,
                    screenName, businessUnit, attachmentList);
        }
        return new ArrayList<>();
    }

    private List<DataSegmentForReportDTO> getDataSegmentFieldsList(CustomElementGetResponseDTO customElementResponse, long fmesn, String screenName, String businessUnit, List <Long> attachmentList) throws SQLException {
        List<Long> elementIdList = customElementResponse.getElements().stream()
                .map(object -> object.getElementId())
                .collect(Collectors.toList());
        FmeCustomDataGetRequestDTO fmeCustomDataGetRequestDTO = new FmeCustomDataGetRequestDTO();
        fmeCustomDataGetRequestDTO.setElementIdList(elementIdList);
        fmeCustomDataGetRequestDTO.setBusinessUnit(businessUnit);
        fmeCustomDataGetRequestDTO.setFmesn(fmesn);
        fmeCustomDataGetRequestDTO.setScreenName(screenName);
        FmeCustomDataGetResponseDTO fmeCustomDataResponse = customDataCaptureService.getFmeCustomElementsData(fmeCustomDataGetRequestDTO);
        if (!isNull(fmeCustomDataResponse) && !isNull(fmeCustomDataResponse.getCustomElementsData()) && fmeCustomDataResponse.getCustomElementsData().size() > 0) {
            return reportService.fillDataSegmentData(customElementResponse.getElements(), fmeCustomDataResponse.getInterfaceCustomData(), attachmentList, "FME");
        }
        return new ArrayList<>();
    }

    private String getTextForFmeReport(Long mtsn, String businessUnit, boolean shouldPrint){
        return reportService.getTextForReport(mtsn, businessUnit, shouldPrint, "FME", "A");
    }

    public void deleteFmeTypeRptTypeRelRecords(String fmeRptType, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        fmeTypeDAO.deleteFmeTypeRelations(businessUnitList, fmeRptType, "fmeRptType", FmeTypeRptTypeRel.class);
    }
}
