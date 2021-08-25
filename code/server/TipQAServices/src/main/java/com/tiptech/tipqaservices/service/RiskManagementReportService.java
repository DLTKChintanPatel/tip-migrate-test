// LINT_TAG 5CFAC825A7C85EB809D96458DF987B6CA0D63A91326B384828706B3D371ABE3D
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.RskProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.RiskManagementDAO;
import com.tiptech.tipqadatamodel.dao.RskProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.RskAging;
import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.dto.RskListResultDTO;
import com.tiptech.tipqadatamodel.dto.RskProcessingReportDTO;
import com.tiptech.tipqadatamodel.dto.RskProcessreportHeaderContentDTO;
import com.tiptech.tipqadatamodel.dto.RskReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTaskPlanDataSourceDTO;
import com.tiptech.tipqadatamodel.dto.RskTaskPlanReportDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.RskClosureReportDTO;
import com.tiptech.tipqaservices.dto.RskCustomDataGetRequestDTO;
import com.tiptech.tipqaservices.dto.RskCustomDataGetResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.RskProcessReportListResponseDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.servlet.ServletContext;
import java.io.File;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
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


@Service(value = "RiskManagementReportService")
@Scope("singleton")
public class RiskManagementReportService extends BaseDAO {

    @Autowired
    private RskProcessReportDAO rskProcessReportDAO;

    @Autowired
    private RiskManagementDAO riskManagementDAO;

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
    private RskTypeDAO rskTypeDAO;

    @Autowired
    private AccessControlDAO accessConterolDAO;

    public BaseDTO deleteRskProcessReportRecord(RskProcessReportDeleteRequestDTO request){
        BaseDTO response = new BaseDTO();
        RskProcessReport rskProcessReport = rskProcessReportDAO.getRskProcessReportRecordData(request.getRskRptType(),
                request.getBusinessUnit());
        if (!isNull(rskProcessReport)) {
            rskProcessReportDAO.deleteObject(rskProcessReport);
        } else {
            response.setMessage("RSL_PROCESS_REPORT_NOT_FOUND");
        }
        return response;
    }

    public RskProcessReportListResponseDTO getRskProcessReportList(BaseRequestDTO request) {
        RskProcessReportListResponseDTO response = new RskProcessReportListResponseDTO();
        List<RskProcessReport> rskProcessReportList = rskProcessReportDAO.getRskProcessReportTypeRecordsList(request.getBusinessUnit());
        response.setRskProcessReportList(rskProcessReportList);
        return response;
    }



    public RskProcessReportUpdateSaveResponseDTO updateSaveRskProcessReportRecord(
            RskProcessReportUpdateSaveRequestDTO request) {
        RskProcessReportUpdateSaveResponseDTO response = new RskProcessReportUpdateSaveResponseDTO();
        RskProcessReport rskProcessReportRecord = rskProcessReportDAO.getRskProcessReportRecordData(
                request.getRskProcessReportRecord().getRskRptType(), request.getRskProcessReportRecord().getBusinessUnit());
        RskProcessReport newRskProcessReportRecord = new RskProcessReport();
        if (request.isIsNew()) {
            if (!isNull(rskProcessReportRecord)) {
                response.setMessage("DUPLICATE_RSL_PROCESS_REPORT");
                return response;
            }
        } else if (isNull(rskProcessReportRecord)) {
            response.setMessage("RSL_PROCESS_REPORT_NOT_FOUND");
            return response;
        }

        copyProperties(request.getRskProcessReportRecord(), newRskProcessReportRecord);
        if (request.getRskProcessReportRecord().isIntroTextUpdated()) {
            newRskProcessReportRecord.setIntroMtsn(memoService.saveMemo("RSK", newRskProcessReportRecord.getBusinessUnit(),
                    request.getRskProcessReportRecord().getIntroText(), newRskProcessReportRecord.getIntroMtsn()));
        }
        if (request.getRskProcessReportRecord().isCloseTextUpdated()) {
            newRskProcessReportRecord.setCloseMtsn(memoService.saveMemo("RSK", newRskProcessReportRecord.getBusinessUnit(),
                    request.getRskProcessReportRecord().getCloseText(), newRskProcessReportRecord.getCloseMtsn()));
        }
        if (request.getRskProcessReportRecord().isPageHeaderTextUpdated()) {
            newRskProcessReportRecord.setPageHeaderMtsn(
                    memoService.saveMemo("RSK", newRskProcessReportRecord.getBusinessUnit(),
                            request.getRskProcessReportRecord().getPageHeaderText(), newRskProcessReportRecord.getPageHeaderMtsn()));
        }
        if (request.getRskProcessReportRecord().isPageFooterTextUpdated()) {
            newRskProcessReportRecord.setPageFooterMtsn(
                    memoService.saveMemo("RSK", newRskProcessReportRecord.getBusinessUnit(),
                            request.getRskProcessReportRecord().getPageFooterText(), newRskProcessReportRecord.getPageFooterMtsn()));
        }
        rskProcessReportDAO.saveOrUpdate(newRskProcessReportRecord);
        rskProcessReportRecord = rskProcessReportDAO.getRskProcessReportRecordData(
                request.getRskProcessReportRecord().getRskRptType(), request.getRskProcessReportRecord().getBusinessUnit());
        response.setRskProcessReportRecord(rskProcessReportRecord);
        return response;
    }

//    public ReportResponseDTO generateRskReportFromUI(RskReportRequestDTO request) throws Throwable {
//        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
//        ReportResponseDTO response = new ReportResponseDTO();
//
//        if ("listOfAllRsk".equals(request.getReportOption())) {
//            response = fillJasperReportForAllRsk(request.getRsksnList(), request.getBusinessUnit());
//            reportToWriteList.add(new ReportRequestToWriteDTO(response, null));
//        } else {
//            String webAppContextPath = context.getRealPath("");
//            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"rskProcessReport" + File.separator + "rskProcessReport.jasper";
//            List<Long> rsksnList = request.getRsksnList();
//            for(Long rsksn : rsksnList) {
//                List <Long> attachmentList = new ArrayList<>();
//                RskReportRequestDTO req = new RskReportRequestDTO();
//                PropertyHelper.copyProperties(request, req);
//                req.setRsksn(rsksn);
//                ReportResponseDTO responsePdf =  this.fillJasperReportFromUI(compiledReportFilePath, req, attachmentList);
//                List<AttachmentRequestDTO> attachmentRequestDTOList = new ArrayList<>();
//                for (Long attachmentGroup : attachmentList) {
//                    AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
//                    attachmentRequest.setAttachmentGrp(attachmentGroup);
//                    attachmentRequest.setBusinessUnit(request.getBusinessUnit());
//                    attachmentRequest.setrStatus("A");
//                    attachmentRequest.setModuleType("RSL");
//                    attachmentRequestDTOList.add(attachmentRequest);
//                }
//                reportToWriteList.add(new ReportRequestToWriteDTO(responsePdf, request.isPrintRelatedAttachments() && attachmentRequestDTOList.size() > 0 ? attachmentRequestDTOList : null));
//            }
//        }
//        response = reportService.generateZipReport(reportToWriteList, "RskProcessReport", request.getBusinessUnit(), request.isPrintRelatedAttachments());
//        return response;
//    }

//    public ReportResponseDTO fillJasperReportForAllRsk(List<Long> rsksnList, String businessUnit) throws JRException, IllegalArgumentException {
//        /* Fetching All RSL Records */
//        List<RskListResultDTO> rskDataList = new ArrayList<>();
//
//        if(!rsksnList.isEmpty()){
//            List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
//            rskDataList = riskManagementDAO.getRskList(null, null, null,
//                    businessUnit, businessUnitList, null, new QueryOptionsDTO(), 0, 0L, rsksnList, false);
//        }
//
//        /* Convert List to JRBeanCollectionDataSource */
//        JRBeanCollectionDataSource itemsJRBean = new JRBeanCollectionDataSource(rskDataList);
//
//        /* Map to hold Jasper report Parameters */
//        Map<String, Object> parameters = new HashMap<>();
//        parameters.put("ItemDataSource", itemsJRBean);
//
//        /* Using compiled version(.jasper) of Jasper report to generate PDF */
//        String webAppContextPath = context.getRealPath("");
//        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "rskProcessReport" + File.separator + "rskProcessReportForAllRsk.jasper";
//        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
//
//        ReportResponseDTO response = new ReportResponseDTO();
//        reportService.exportToPdf(jasperPrint, response, "RSL_Process_Report_For_All_RSL.pdf");
//
//        return response;
//    }

    private ReportResponseDTO fillJasperReportFromUI(String compiledReportFilePath, RskReportRequestDTO request, List<Long> attachmentList) throws IOException, JRException, IllegalArgumentException, SQLException {
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(request.getRsksn(), request.getBusinessUnit());
        RskListResultDTO rskData = new RskListResultDTO();

        copyProperties(rskRecord, rskData);
        rskData.setWhoModified(rskRecord.getWhoModified() + "  " + getLoginIdFullName(rskRecord.getWhoModified()));
        rskData.setRskWhoResp(rskRecord.getRskWhoResp() + "  " + getLoginIdFullName(rskRecord.getRskWhoResp()));

        GItemMaster itemMaster = itemDAO.getItemMaster(rskRecord.getRskPn(), buList);
        if(itemMaster != null) {
            rskData.setPartDescription(itemMaster.getPartDesc());
        }

        if(!isNullorEmpty(rskRecord.getRskSupplier())){
            GVendor vendor = gVendorDAO.getGVendor(rskRecord.getRskSupplier(), buList);
            if(vendor != null) {
                rskData.setSupplierName(vendor.getVName());
            }
        }

        RskTypeHist rskTypeHist = new RskTypeHist();
        if (!isNull(rskRecord)) {
            rskTypeHist = rskTypeDAO.getRskTypeHist(rskRecord.getRskType(), rskRecord.getTypeRev(), buList);
            if(isNull(rskTypeHist)){
                rskTypeHist = new RskTypeHist();
            }
        }

        ArrayList<RskProcessreportHeaderContentDTO> headerContents = new ArrayList<>();
        List <RskProcessReport> rskProcessReportTypeDataSource = new ArrayList<>();
        ArrayList<RskListResultDTO> rskIdentificationData = new ArrayList<>();
        List <DataSegmentForReportDTO> identificationDataSegmentList = new ArrayList<>();
        ArrayList<RskProcessingReportDTO> rskProcessingData = new ArrayList<>();
        ArrayList<RskTaskPlanDataSourceDTO> rskTaskPlanData = new ArrayList<>();
        List<String> approvalAttachments = new ArrayList<>();
        List<RskAppr> approvalRows = new ArrayList<>();
        List<String> approvalComments = new ArrayList<>();
        ArrayList<RskClosureReportDTO> rskClosureData = new ArrayList<>();
        ArrayList<RskAging> rskHistoryData = new ArrayList<>();

        RskProcessReport rskProcessReport = riskManagementDAO.getRskProcessReportRecordData(request.getReportType(), request.getBusinessUnit());
        fillHeaderContents(headerContents, rskRecord);

//        //RSL Identification Data
//        fillIdentificationData(rskIdentificationData, rskData, rskTypeHist.getRskTypePk(), rskTypeHist.getTypeRev(),
//                identificationDataSegmentList, attachmentList);
//        JRBeanCollectionDataSource rskIdentificationDataSource = new JRBeanCollectionDataSource(rskIdentificationData);
//
//        //RSL Processing Data
//        fillProcessingData(rskProcessingData, rskRecord, rskTypeHist.getRskTypePk(), attachmentList);
//        JRBeanCollectionDataSource rskProcessingDataSource = new JRBeanCollectionDataSource(rskProcessingData);

//        //RSL Task Plan Data
//        fillTaskPlanData(rskTaskPlanData, rskRecord, request.isIncludeTaskPlanning(), attachmentList);
//        JRBeanCollectionDataSource rskTaskPlanDataSource = !rskTaskPlanData.isEmpty() ? new JRBeanCollectionDataSource(rskTaskPlanData) : null;

        //RSL Approval
        fillApprovalData(approvalRows, rskRecord, "T".equals(rskProcessReport.getShowBlankApproval()),
                approvalComments, approvalAttachments, attachmentList);
        JRBeanCollectionDataSource rskApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);

//        //RSL Closure Data
//        fillRskClosureDataFromUI(rskClosureData, rskRecord, "T".equals(rskProcessReport.getShowBlankClosure()),
//                "T".equals(rskProcessReport.getShowCloseMtsn()), attachmentList, rskTypeHist.getRskTypePk());
//        JRBeanCollectionDataSource rskClosureDataSource = new JRBeanCollectionDataSource(rskClosureData);

        //RSL Action History Data
        fillRskActionHistory(rskHistoryData, rskRecord, attachmentList);
        JRBeanCollectionDataSource rskActionHistoryDataSource = new JRBeanCollectionDataSource(rskHistoryData);

        Map parameters = new HashMap();
        parameters.put("companyLogo", reportService.getCompanyLogo());

        parameters.put("showGraphicHeader", request.isHeaderImage() ? "T": "F");
        parameters.put("identificationDataSegmentList", identificationDataSegmentList);

        parameters.put("introText", getTextForRskReport(rskProcessReport.getIntroMtsn(), rskProcessReport.getBusinessUnit(), !isNull(rskProcessReport.getIntroMtsn())));
        parameters.put("attentionText", rskProcessReport.getAttention());
        parameters.put("headerText",
                reportService.getBlankLines(rskProcessReport.getDfltLinesHeader()) +
                getTextForRskReport(rskProcessReport.getPageHeaderMtsn(), rskProcessReport.getBusinessUnit(), !isNull(rskProcessReport.getPageHeaderMtsn())));
        parameters.put("bodyLines", reportService.getBlankLines(rskProcessReport.getDfltLinesBody()));
        parameters.put("footerText",
                getTextForRskReport(rskProcessReport.getPageFooterMtsn(), rskProcessReport.getBusinessUnit(), !isNull(rskProcessReport.getPageFooterMtsn())) +
                reportService.getBlankLines(rskProcessReport.getDfltLinesFooter()));
        parameters.put("closingText", getTextForRskReport(rskProcessReport.getCloseMtsn(), rskProcessReport.getBusinessUnit(), !isNull(rskProcessReport.getCloseMtsn())));

        parameters.put("author", "T".equals(rskProcessReport.getShowAuthor()) ? rskProcessReport.getAuthor() : null);
        parameters.put("authTitle", "T".equals(rskProcessReport.getShowAuthTitle()) ? rskProcessReport.getAuthTitle() : null);

        parameters.put("reportHeader", "RSL Process Report");
        parameters.put("rskNumber", rskRecord.getRsknumber());
        parameters.put("revision", String.valueOf(rskRecord.getRskRev()));
        parameters.put("assignedTo", rskRecord.getRskWhoResp());
        parameters.put("createdBy", rskRecord.getRskInspector());
        parameters.put("status", getConvertedRskStatus(rskRecord.getRskStatus()));
        parameters.put("businessUnit", rskRecord.getBusinessUnit());

//        parameters.put("headerDataSource", headerContents);
//        parameters.put("rskIdentificationDataSource", rskIdentificationDataSource);
//        parameters.put("rskProcessingDataSource", rskProcessingDataSource);

        parameters.put("rskApprovalsDataSource", rskApprovalDataSource);
        parameters.put("rskApprovalComments", approvalComments.size() > 0 ? approvalComments.get(0) : null);
        parameters.put("rskApprovalAttachments", approvalAttachments);

       // parameters.put("rskClosureDataSource", rskClosureDataSource);
        parameters.put("rskActionHistoryDataSource", rskActionHistoryDataSource);
     //   parameters.put("rskTaskPlanDataSource", rskTaskPlanDataSource);

        rskProcessReportTypeDataSource.add(rskProcessReport);
        JRBeanCollectionDataSource rskProcessReportTypeDataSourceForReport = new JRBeanCollectionDataSource(rskProcessReportTypeDataSource);
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, rskProcessReportTypeDataSourceForReport);
        System.out.println(rskRecord.getRsknumber()+"_"+"RSL Process Report filling time : "+ (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, rskRecord.getRsknumber()+"_"+"RSL Process Report.pdf");

        return response;
    }

//    private void fillIdentificationData(List<RskListResultDTO> rskIdentificationData, RskListResultDTO rskData, long rskTypePk, long typeRev,
//                                       List <DataSegmentForReportDTO> identificationDataSegmentList, List<Long> attachmentList) throws SQLException {
//        rskIdentificationData.add(rskData);
//        identificationDataSegmentList.addAll(getCustomDataForRskScreen(rskTypePk, typeRev,
//                EnumTypes.RSL_SCREEN_NAME.RSL_IDENTIFICATION.getValue(), rskData.getRsksn(), rskData.getBusinessUnit(), attachmentList));
//    }

    private void fillHeaderContents(List<RskProcessreportHeaderContentDTO> headerContentDataSource, RskRecord rskRecord) {
        RskProcessreportHeaderContentDTO headerContent = new RskProcessreportHeaderContentDTO();
        headerContent.setRskNumber(rskRecord.getRsknumber());
        headerContent.setRevision(rskRecord.getRskRev());
        headerContent.setBusinessUnit(rskRecord.getBusinessUnit());
        if(!isNullorEmpty(rskRecord.getRskStatus())) {
            headerContent.setRskStatus(getConvertedRskStatus(rskRecord.getRskStatus()));
        }
        if(!isNullorEmpty(rskRecord.getRskWhoResp())){
            headerContent.setAssignedTo(rskRecord.getRskWhoResp() + "  " + getLoginIdFullName(rskRecord.getRskWhoResp()));
        }
        if(!isNullorEmpty(rskRecord.getRskInspector())){
            headerContent.setCreatedBy(rskRecord.getRskInspector() + "  " + getLoginIdFullName(rskRecord.getRskInspector()));
        }
        headerContentDataSource.add(headerContent);
    }

    private String getConvertedRskStatus(String status){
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

    private void fillApprovalData(List<RskAppr> approvalRows, RskRecord rskRecord, boolean showBlankApproval,
                                  List<String> approvalCommentDataSource, List<String> attachmentNames, List<Long> attachments) throws SQLException{
        approvalRows.addAll(riskManagementDAO.getRskApprovals(rskRecord.getRsksn(), rskRecord.getBusinessUnit()));
        if(showBlankApproval && approvalRows.isEmpty()) {
            approvalRows.add(new RskAppr());
        }

        String approvalComment = getTextForRskReport(rskRecord.getApprovalMtsn(), rskRecord.getBusinessUnit(), true);
        if(!isNullorEmpty(approvalComment)){
            approvalCommentDataSource.add(approvalComment);
        }

        //attachments
        if(!isNull(rskRecord.getAttachGrpAppr())  && (rskRecord.getAttachGrpAppr() > 0)){
            attachments.add(rskRecord.getAttachGrpAppr());
            attachmentNames.addAll(reportService.getAttachmentFileNameList(rskRecord.getAttachGrpAppr(), rskRecord.getBusinessUnit(), "A","RSL"));
        }
    }

//    private void fillProcessingData(List<RskProcessingReportDTO> rskProcessingData, RskRecord rskRecord, long rskTypePk,
//                                    List<Long> attachmentList) throws SQLException {
//        RskProcessingReportDTO rskProcess = new RskProcessingReportDTO();
//        copyProperties(rskRecord, rskProcess);
//
//        rskProcess.setProcessingText(getTextForRskReport(rskRecord.getProcessingMtsn(), rskRecord.getBusinessUnit(), true));
//
//        if(!isNull(rskRecord.getRiskAttachmentGrp())  && (rskRecord.getRiskAttachmentGrp() > 0)){
//            attachmentList.add(rskRecord.getRiskAttachmentGrp());
//        }
//        if(!isNull(rskRecord.getProcessingAttachGrp())  && (rskRecord.getProcessingAttachGrp() > 0)){
//            attachmentList.add(rskRecord.getProcessingAttachGrp());
//        }
//
//        List <DataSegmentForReportDTO> dataSegmentList = getCustomDataForRskScreen(rskTypePk, rskRecord.getTypeRev(),
//                EnumTypes.RSL_SCREEN_NAME.RSL_CLOSURE.getValue(), rskRecord.getRsksn(), rskRecord.getBusinessUnit(), attachmentList);
//        rskProcess.setDataSegmentList(dataSegmentList);
//        rskProcessingData.add(rskProcess);
//
//    }
//
//    private void fillRskClosureDataFromUI(List<RskClosureReportDTO> closureData, RskRecord rskRecord, boolean printIfNoData, boolean printClosureText,
//                                          List<Long> attachmentList, long rskTypePk) throws IllegalArgumentException, SQLException {
//        RskClosureReportDTO closure = new RskClosureReportDTO();
//        closure.setDateRev(rskRecord.getDateModified());
//        closure.setRevision(rskRecord.getRevision());
//        closure.setRevisedBy(rskRecord.getWhoModified() + "  "+getLoginIdFullName(rskRecord.getWhoModified()));
//        closure.setRskDocumentCompleted(rskRecord.getRskDocumentCompleted());
//        closure.setClosCom(getTextForRskReport(rskRecord.getClosureMtsn(), rskRecord.getBusinessUnit(), printClosureText));
//        closure.setClosCom(StringHelper.filterMemoTextForPdf(closure.getClosCom()));
//        //attachments
//        if(!isNull(rskRecord.getClosureAttachmentGrp()) && (rskRecord.getClosureAttachmentGrp() > 0)){
//
//            List<String> attachments = reportService.getAttachmentFileNameList(rskRecord.getClosureAttachmentGrp(), rskRecord.getBusinessUnit(), "A","RSL");
//            String closureAttachments = "";
//            for(String attachment : attachments) {
//                closureAttachments += attachment + "  ";
//            }
//            closure.setAttachment(isNullorEmpty(closureAttachments) ? null: closureAttachments);
//            attachmentList.add(rskRecord.getClosureAttachmentGrp());
//        }
//        List <DataSegmentForReportDTO> dataSegmentList = getCustomDataForRskScreen(rskTypePk, rskRecord.getTypeRev(),
//                EnumTypes.RSL_SCREEN_NAME.RSL_CLOSURE.getValue(), rskRecord.getRsksn(), rskRecord.getBusinessUnit(), attachmentList);
//        closure.setDataSegmentList(dataSegmentList);
//        closureData.add(closure);
//        if(printIfNoData && closureData.isEmpty()) {
//            RskClosureReportDTO emptyRecord = new RskClosureReportDTO();
//            closureData.add(emptyRecord);
//        }
//
//    }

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

    private List<RskAging> fillRskActionHistory(List<RskAging> response, RskRecord rskRecord, List<Long> attachmentList) {
        response.addAll(riskManagementDAO.getRskActionHistory(rskRecord.getRsksn(), rskRecord.getBusinessUnit()));
        for(RskAging actionHistory : response){
            if(!isNull(actionHistory.getAttachmentGrp()) && actionHistory.getAttachmentGrp() > 0){
                attachmentList.add(actionHistory.getAttachmentGrp());
            }
        }
        return response;
    }

//    private void fillTaskPlanData(List<RskTaskPlanDataSourceDTO> rskTaskPlanData,RskRecord rskRecord, boolean includeDetail, List<Long> attachmentList) throws SQLException {
//        RskTaskPlanDataSourceDTO response = new RskTaskPlanDataSourceDTO();
//        List<RskTaskPlan> rskTaskPlansFromDb = riskManagementDAO.getRskTaskPlansFromDb(rskRecord.getBusinessUnit(), rskRecord.getRsksn());
//
//        Comparator comparator = (arg0, arg1) -> {
//            RskTaskPlan rskTaskPlan1 = (RskTaskPlan)arg0;
//            RskTaskPlan rskTaskPlan2 = (RskTaskPlan)arg1;
//
//            int result = rskTaskPlan1.getTaskSequence().compareTo(rskTaskPlan2.getTaskSequence());
//            if(result == 0) {
//                if(isNull(rskTaskPlan1.getScheduledStartDate()) && isNull(rskTaskPlan2.getScheduledStartDate())
//                || isNull(rskTaskPlan2.getScheduledStartDate())){
//                    result = 0;
//                }
//                else if(isNull(rskTaskPlan1.getScheduledStartDate())){
//                    result = 1;
//                }else{
//                    result = rskTaskPlan1.getScheduledStartDate().compareTo(rskTaskPlan2.getScheduledStartDate());
//                }
//
//            }
//            return result;
//        };
//        Collections.sort(rskTaskPlansFromDb, comparator);
//        response.setRskSummaryList(getRskSummary(rskTaskPlansFromDb));
//        if(includeDetail){
//            response.setRskTreeList(getRskTaskPlanTreelist(rskTaskPlansFromDb, rskRecord, attachmentList));
//        }else{
//            response.setRskTreeList(null);
//        }
//        rskTaskPlanData.add(response);
//    }

//    List<RskTaskPlanReportDTO> getRskSummary(List<RskTaskPlan> rskTaskPlansFromDb ){
//        List<RskTaskPlan> rskHeaderList = rskTaskPlansFromDb.stream().filter(x->"T".equals(x.getIsHeader())).collect(Collectors.toList());
//        List<RskTaskPlanReportDTO> rskSummaryList = new ArrayList<>();
//        for(RskTaskPlan rskTaskPlan : rskHeaderList){
//            RskTaskPlanReportDTO row = new RskTaskPlanReportDTO();
//            copyProperties(rskTaskPlan, row);
//            row.setTaskStatus(getTaskStatus(rskTaskPlansFromDb, rskTaskPlan));
//            rskSummaryList.add(row);
//        }
//        return rskSummaryList;
//    }

//    List<RskTaskPlanReportDTO> getRskTaskPlanTreelist(List<RskTaskPlan> rskTaskPlansFromDb,
//                                                      RskRecord rskRecord, List<Long> attachmentList) throws SQLException {
//        List<RskTaskPlanReportDTO> response = new ArrayList<>();
//
//        for (RskTaskPlan rskTaskPlan : rskTaskPlansFromDb) {
//            RskTaskPlanReportDTO row = new RskTaskPlanReportDTO();
//            copyProperties(rskTaskPlan, row);
//            row.setTaskPlanText(getTextForRskReport(rskTaskPlan.getTaskPlanMtsn(), rskRecord.getBusinessUnit(), true));
//            row.setResultsText(getTextForRskReport(rskTaskPlan.getResultMtsn(), rskRecord.getBusinessUnit(), true));
//
//            // attachments
//            if (!isNull(rskTaskPlan.getAttachGrpResult()) && (rskTaskPlan.getAttachGrpResult() > 0)) {
//                attachmentList.add(rskTaskPlan.getAttachGrpResult());
//                row.setResultsAttachmentsNames(reportService.getAttachmentFileNameList(rskTaskPlan.getAttachGrpResult(), rskTaskPlan.getBusinessUnit(), "A", "RSL"));
//            }
//            if (!isNull(rskTaskPlan.getAttachGrpTaskPlan()) && (rskTaskPlan.getAttachGrpTaskPlan() > 0)) {
//                attachmentList.add(rskTaskPlan.getAttachGrpTaskPlan());
//                row.setInstructionAttachmentsNames(reportService.getAttachmentFileNameList(rskTaskPlan.getAttachGrpTaskPlan(), rskTaskPlan.getBusinessUnit(), "A", "RSL"));
//            }
//            response.add(row);
//        }
//
//        return response;
//    }

//    private String getTaskStatus(List<RskTaskPlan> rskTaskPlansFromDb, RskTaskPlan headerTask){
//        int index = rskTaskPlansFromDb.indexOf(headerTask);
//        boolean late = false;
//        Date currentDate = dateUtils.getCurrentUTCDate();
//        for(int i=index + 1; i< rskTaskPlansFromDb.size() && !"T".equals(rskTaskPlansFromDb.get(i).getIsHeader()); i++){
//            RskTaskPlan subTask = rskTaskPlansFromDb.get(i);
//            if("F".equals(subTask.getTaskComplete()) && !isNull(subTask.getDateActionDue()) && currentDate.after(subTask.getDateActionDue())
//                    && (isNull(subTask.getDateExtended()) || currentDate.after(subTask.getDateExtended()))){
//                late = true;
//                break;
//            }
//        }
//        return late ? "Late" : "Ontime";
//    }

    private List<DataSegmentForReportDTO> getCustomDataForRskScreen(long rskTypePk, long typeRev, String screenName, long rskSn,
                                                                    String businessUnit, List<Long> attachmentList) throws SQLException {
        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                new CustomElementGetRequestDTO(rskTypePk, typeRev, "RSL",
                        screenName, rskSn, businessUnit));
        if (!isNull(customElementResponse) && !isNull(customElementResponse.getElements()) && customElementResponse.getElements().size() > 0) {
            return getDataSegmentFieldsList(customElementResponse, rskSn,
                    screenName, businessUnit, attachmentList);
        }
        return new ArrayList<>();
    }

    private List<DataSegmentForReportDTO> getDataSegmentFieldsList(CustomElementGetResponseDTO customElementResponse, long rsksn, String screenName, String businessUnit, List <Long> attachmentList) throws SQLException {
        List<Long> elementIdList = customElementResponse.getElements().stream()
                .map(object -> object.getElementId())
                .collect(Collectors.toList());
        RskCustomDataGetRequestDTO rskCustomDataGetRequestDTO = new RskCustomDataGetRequestDTO();
        rskCustomDataGetRequestDTO.setElementIdList(elementIdList);
        rskCustomDataGetRequestDTO.setBusinessUnit(businessUnit);
        rskCustomDataGetRequestDTO.setRsksn(rsksn);
        rskCustomDataGetRequestDTO.setScreenName(screenName);
        RskCustomDataGetResponseDTO rskCustomDataResponse = customDataCaptureService.getRskCustomElementsData(rskCustomDataGetRequestDTO);
        if (!isNull(rskCustomDataResponse) && !isNull(rskCustomDataResponse.getCustomElementsData()) && rskCustomDataResponse.getCustomElementsData().size() > 0) {
            return reportService.fillDataSegmentData(customElementResponse.getElements(), rskCustomDataResponse.getInterfaceCustomData(), attachmentList, "RSL");
        }
        return new ArrayList<>();
    }

    private String getTextForRskReport(Long mtsn, String businessUnit, boolean shouldPrint){
        return reportService.getTextForReport(mtsn, businessUnit, shouldPrint, "RSL", "A");
    }
}
