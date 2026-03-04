// LINT_TAG 1DF724EF9A79BB869E44AAD8C261544556549D26D49098042B8410FCB86948D7
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.CmAging;
import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelDTO;
import com.tiptech.tipqadatamodel.domain.CmProcessReport;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.CmProcessingReportDTO;
import com.tiptech.tipqadatamodel.dto.CmProcessreportHeaderContentDTO;
import com.tiptech.tipqadatamodel.dto.CmReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CmClosureReportDTO;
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
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;

@Service(value = "ChangeManagementReportService")
@Scope("singleton")
public class ChangeManagementReportService extends BaseDAO {
    @Autowired
    private ServletContext context;

    @Autowired
    private ReportService reportService;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private CmProcessReportDAO cmProcessReportDAO;

    @Autowired
    private CustomDataCaptureService customDataCaptureService;

    public ReportResponseDTO generateCmReportFromUI(CmReportRequestDTO request) throws Throwable {
        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
        ReportResponseDTO response = new ReportResponseDTO();

        if ("listOfAllCm".equals(request.getReportOption())) {
            response = fillJasperReportForAllCm(request.getCmsnList(), request.getBusinessUnit(), request.isHeaderImage());
            reportToWriteList.add(new ReportRequestToWriteDTO(response, null));
        } else {
            String webAppContextPath = context.getRealPath("");
            String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"cmProcessReport" + File.separator + "cmProcessReport.jasper";
            List<Long> cmsnList = request.getCmsnList();
            for(Long cmsn : cmsnList) {
                List <Long> attachmentList = new ArrayList<>();
                CmReportRequestDTO req = new CmReportRequestDTO();
                PropertyHelper.copyProperties(request, req);
                req.setCmsn(cmsn);
                ReportResponseDTO responsePdf =  this.fillJasperReportFromUI(compiledReportFilePath, req, attachmentList);
                List<AttachmentRequestDTO> attachmentRequestDTOList = new ArrayList<>();
                for (Long attachmentGroup : attachmentList) {
                    AttachmentRequestDTO attachmentRequest = new AttachmentRequestDTO();
                    attachmentRequest.setAttachmentGrp(attachmentGroup);
                    attachmentRequest.setBusinessUnit(request.getBusinessUnit());
                    attachmentRequest.setrStatus("A");
                    attachmentRequest.setModuleType("CM");
                    attachmentRequestDTOList.add(attachmentRequest);
                }
                reportToWriteList.add(new ReportRequestToWriteDTO(responsePdf, request.isPrintRelatedAttachments() && attachmentRequestDTOList.size() > 0 ? attachmentRequestDTOList : null));
            }
        }
        response = reportService.generateZipReport(reportToWriteList, "CmProcessReport", request.getBusinessUnit(), request.isPrintRelatedAttachments());
        return response;
    }

    public ReportResponseDTO fillJasperReportForAllCm(List<Long> cmsnList, String businessUnit, boolean showHeaderImage) throws JRException, IllegalArgumentException, Exception {
        List<CmListResultDTO> cmDataList = new ArrayList<>();

        if(!cmsnList.isEmpty()) {
            List<String> businessUnitList = businessUnitService.getBusinessUnitList(businessUnit);
            List<CmListResultDTO> cmListResultDTOList = changeManagementDAO.getCmList(null, null, null,
                    businessUnit, businessUnitList, null, new QueryOptionsDTO(), 0, 0L, cmsnList, false, "", false, false);

            for (CmListResultDTO item : cmListResultDTOList) {
                CmListResultDTO cloneCmListResult = new CmListResultDTO();
                copyProperties(item, cloneCmListResult);
                timeZoneConvertService.convertTimeZoneForCmListResultDTO(cloneCmListResult);
                cmDataList.add(cloneCmListResult);
            }
        }

        JRBeanCollectionDataSource cmListDataSource = new JRBeanCollectionDataSource(cmDataList);
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("cmListDataSource", cmListDataSource);
        parameters.put("companyLogo", reportService.getCompanyLogo());
        parameters.put("showGraphicHeader", showHeaderImage);

        /* Using compiled version(.jasper) of Jasper to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "cmProcessReport" + File.separator + "cmProcessReportForAllCm.jasper";
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());

            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, "CM Process Report For CM LIST.pdf");

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private ReportResponseDTO fillJasperReportFromUI(String compiledReportFilePath, CmReportRequestDTO request, List<Long> attachmentList) throws IOException, JRException, IllegalArgumentException, SQLException, Exception{
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CmRecord cmRecordFromDb = changeManagementDAO.getCmRecordByCmsn(request.getCmsn(), request.getBusinessUnit());
        CmRecord cmRecord = new CmRecord();
        copyProperties(cmRecordFromDb, cmRecord);
        cmRecord = timeZoneConvertService.convertTimeZoneForCmRecord(cmRecord);
        CmListResultDTO cmData = new CmListResultDTO();

        copyProperties(cmRecord, cmData);
        if (!isNull(cmRecord)) {
            cmData.setWhoModified(cmRecord.getWhoModified() + "  " + accessControlDAO.getLoginIdFullName(cmRecord.getWhoModified()));
            cmData.setCmWhoResp(cmRecord.getCmWhoResp() + "  " + accessControlDAO.getLoginIdFullName(cmRecord.getCmWhoResp()));
        }

        GItemMaster itemMaster = itemDAO.getItemMaster(cmRecord.getCmPn(), buList);
        if (itemMaster != null) {
            cmData.setPartDescription(itemMaster.getPartDesc());
        }

        if(!isNullorEmpty(cmRecord.getCmSupplier())){
            GVendor vendor = gVendorDAO.getGVendor(cmRecord.getCmSupplier(), buList);
            if(vendor != null) {
                cmData.setSupplierName(vendor.getVName());
            }
        }

        CmTypeHist cmTypeHist = new CmTypeHist();
        if (!isNull(cmRecord)) {
            cmTypeHist = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), buList);
            if (isNull(cmTypeHist)) {
                cmTypeHist = new CmTypeHist();
            }
        }

        ArrayList<CmProcessreportHeaderContentDTO> headerContents = new ArrayList<>();
        List <CmProcessReport> cmProcessReportTypeDataSource = new ArrayList<>();
        ArrayList<CmListResultDTO> cmIdentificationData = new ArrayList<>();
        List <DataSegmentForReportDTO> identificationDataSegmentList = new ArrayList<>();
        ArrayList<CmProcessingReportDTO> cmProcessingData = new ArrayList<>();
        List<String> approvalAttachments = new ArrayList<>();
        List<CmAppr> approvalRows = new ArrayList<>();
        ArrayList<CmClosureReportDTO> cmClosureData = new ArrayList<>();
        ArrayList<CmAging> cmHistoryData = new ArrayList<>();

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        CmProcessReport cmProcessReportType = cmProcessReportDAO.getCmProcessReportRecordData(request.getReportType(), businessUnitList);
        fillHeaderContents(headerContents, cmRecord);

        //CM Identification Data
        fillIdentificationData(cmIdentificationData, cmData, cmTypeHist.getCmTypePk(), cmTypeHist.getTypeRev(),
                identificationDataSegmentList, attachmentList);
        JRBeanCollectionDataSource cmIdentificationDataSource = new JRBeanCollectionDataSource(cmIdentificationData);

        //CM Processing Data
        fillProcessingData(cmProcessingData, cmRecord, cmTypeHist.getCmTypePk(),
                EnumTypes.CM_TYPE_STYLE.ENGINEERING_CHANGE_REQUEST.getValue().equals(cmTypeHist.getCmStyle()), attachmentList);
        JRBeanCollectionDataSource cmProcessingDataSource = new JRBeanCollectionDataSource(cmProcessingData);

        //CM Approval
        fillApprovalData(approvalRows, cmRecord, "T".equals(cmProcessReportType.getShowBlankApproval()), approvalAttachments, attachmentList);
        JRBeanCollectionDataSource cmApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);

        //CM Closure Data
        fillCmClosureDataFromUI(cmClosureData, cmRecord, "T".equals(cmProcessReportType.getShowBlankClosure()), attachmentList, cmTypeHist.getCmTypePk());
        JRBeanCollectionDataSource cmClosureDataSource = new JRBeanCollectionDataSource(cmClosureData);

        //CM Action History Data
        fillCmActionHistory(cmHistoryData, cmRecord, attachmentList);
        JRBeanCollectionDataSource cmActionHistoryDataSource = new JRBeanCollectionDataSource(cmHistoryData);

        Map<String, Object> parameters = new HashMap<>();
        parameters.put("companyLogo", reportService.getCompanyLogo());
        parameters.put("showGraphicHeader", request.isHeaderImage() ? "T": "F");
        parameters.put("identificationDataSegmentList", identificationDataSegmentList);
        parameters.put("introText", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmProcessReportType.getBusinessUnit(), cmProcessReportType.getIntroMtsn()));
        parameters.put("attentionText", cmProcessReportType.getAttention());
        parameters.put("headerText",
                        reportService.getBlankLines(cmProcessReportType.getDfltLinesHeader()) +
                        reportService.getPrintableTextFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmProcessReportType.getBusinessUnit(), cmProcessReportType.getPageHeaderMtsn()));
        parameters.put("bodyLines", reportService.getBlankLines(cmProcessReportType.getDfltLinesBody()));
        parameters.put("footerText",
                        reportService.getPrintableTextFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmProcessReportType.getBusinessUnit(), cmProcessReportType.getPageFooterMtsn()) +
                        reportService.getBlankLines(cmProcessReportType.getDfltLinesFooter()));
        parameters.put("closingText", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmProcessReportType.getBusinessUnit(), cmProcessReportType.getCloseMtsn()));
        parameters.put("author", "T".equals(cmProcessReportType.getShowAuthor()) ? cmProcessReportType.getAuthor() : null);
        parameters.put("authTitle", "T".equals(cmProcessReportType.getShowAuthTitle()) ? cmProcessReportType.getAuthTitle() : null);
        parameters.put("cmNumber", cmRecord.getCmnumber());
        parameters.put("headerDataSource", headerContents);
        parameters.put("cmIdentificationDataSource", cmIdentificationDataSource);
        parameters.put("cmProcessingDataSource", cmProcessingDataSource);
        parameters.put("cmApprovalsDataSource", cmApprovalDataSource);
        parameters.put("cmApprovalComments", reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmRecord.getBusinessUnit(), cmRecord.getApprovalMtsn()));
        parameters.put("cmApprovalAttachments", approvalAttachments);
        parameters.put("cmClosureDataSource", cmClosureDataSource);
        parameters.put("cmActionHistoryDataSource", cmActionHistoryDataSource);
        parameters.put("showApprovalSection", isEligibleToShowApproval(approvalRows, cmProcessReportType));
        parameters.put("showClosureSection", isEligibleToShowClosure(cmProcessReportType));

        cmProcessReportTypeDataSource.add(cmProcessReportType);
        JRBeanCollectionDataSource cmProcessReportTypeDataSourceForReport = new JRBeanCollectionDataSource(cmProcessReportTypeDataSource);
        JRFileVirtualizer virtualizer = reportService.createVirtualizer();
        try {
            parameters.put(JRParameter.REPORT_VIRTUALIZER, virtualizer);
            long start = System.currentTimeMillis();
            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, cmProcessReportTypeDataSourceForReport);
            System.out.println(cmRecord.getCmnumber()+"_"+"CM Process Report filling time : "+ (System.currentTimeMillis() - start));
            ReportResponseDTO response = new ReportResponseDTO();
            reportService.exportToPdf(jasperPrint, response, cmRecord.getCmnumber()+"_"+"CM Process Report.pdf");

            return response;
        } finally {
            virtualizer.cleanup();
        }
    }

    private void fillIdentificationData(List<CmListResultDTO> cmIdentificationData, CmListResultDTO cmData, long cmTypePk, long typeRev,
                                        List <DataSegmentForReportDTO> identificationDataSegmentList, List<Long> attachmentList) throws Exception {
        cmIdentificationData.add(cmData);
        identificationDataSegmentList.addAll(getCustomDataForCmScreen(cmTypePk, typeRev,
                EnumTypes.CM_SCREEN_NAME.CM_IDENTIFICATION.getValue(), cmData.getCmsn(), cmData.getBusinessUnit(), attachmentList));
    }

    private void fillProcessingData(List<CmProcessingReportDTO> cmProcessingData, CmRecord cmRecord, long cmTypePk, boolean isCmStyleEngChng,
                                    List<Long> attachmentList) throws Exception {
        CmProcessingReportDTO cmProcess = new CmProcessingReportDTO();
        copyProperties(cmRecord, cmProcess);

        cmProcess.setChangeDesc( reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmRecord.getBusinessUnit(), cmRecord.getChangeDescMtsn()));
        cmProcess.setProcessingText(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmRecord.getBusinessUnit(), cmRecord.getProcessingMtsn()));
        cmProcess.setReasonForChange(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmRecord.getBusinessUnit(), cmRecord.getReasonChangeMtsn()));

        if (cmRecord.getChangeDescAttachGrp() > 0) {
            attachmentList.add(cmRecord.getChangeDescAttachGrp());
        }
        if (cmRecord.getProcessingAttachGrp() > 0) {
            attachmentList.add(cmRecord.getProcessingAttachGrp());
        }
        if (cmRecord.getReasonChangeAttachGrp() > 0) {
            attachmentList.add(cmRecord.getReasonChangeAttachGrp());
        }

        List<CmEngChngReqRelDTO> cmEngChngReqRelList = new ArrayList<>();
        if (isCmStyleEngChng) {
            cmEngChngReqRelList = changeManagementDAO.getCmEngChngReqRelList(cmRecord.getCmsn(), cmRecord.getBusinessUnit());
        }
        cmProcess.setCmProcessingEngChangeList(cmEngChngReqRelList);
        List <DataSegmentForReportDTO> dataSegmentList = getCustomDataForCmScreen(cmTypePk, cmRecord.getTypeRev(),
                EnumTypes.CM_SCREEN_NAME.CM_PROCESSING.getValue(), cmRecord.getCmsn(), cmRecord.getBusinessUnit(), attachmentList);
        cmProcess.setDataSegmentList(dataSegmentList);
        cmProcessingData.add(cmProcess);
    }

    private void fillHeaderContents(List<CmProcessreportHeaderContentDTO> headerContentDataSource, CmRecord cmRecord) {
        CmProcessreportHeaderContentDTO headerContent = new CmProcessreportHeaderContentDTO();
        headerContent.setCmNumber(cmRecord.getCmnumber());
        headerContent.setRevision(cmRecord.getCmRev());
        headerContent.setBusinessUnit(cmRecord.getBusinessUnit());
        if (!isNullorEmpty(cmRecord.getCmStatus())) {
            headerContent.setCmStatus(reportService.getConvertedStatusForReport(cmRecord.getCmStatus()));
        }
        if (!isNullorEmpty(cmRecord.getCmWhoResp())) {
            headerContent.setAssignedTo(cmRecord.getCmWhoResp() + "  " + accessControlDAO.getLoginIdFullName(cmRecord.getCmWhoResp()));
        }
        if (!isNullorEmpty(cmRecord.getCmInspector())) {
            headerContent.setCreatedBy(cmRecord.getCmInspector() + "  " + accessControlDAO.getLoginIdFullName(cmRecord.getCmInspector()));
        }
        headerContentDataSource.add(headerContent);
    }

    private void fillApprovalData(List<CmAppr> approvalRows, CmRecord cmRecord, boolean showBlankApproval,
                                  List<String> attachmentNames, List<Long> attachments) throws Exception {
        List<CmAppr> cmApprList = changeManagementDAO.getCmApprovalsList(cmRecord.getCmsn(), cmRecord.getBusinessUnit());
        for (CmAppr item : cmApprList) {
            CmAppr cloneCmAppr = new CmAppr();
            copyProperties(item, cloneCmAppr);
            cloneCmAppr = timeZoneConvertService.convertTimeZoneForCmAppr(cloneCmAppr);
            approvalRows.add(cloneCmAppr);
        }

        if (showBlankApproval && approvalRows.isEmpty()) {
            approvalRows.add(new CmAppr());
        }

        if (cmRecord.getAttachGrpAppr() > 0) {
            attachments.add(cmRecord.getAttachGrpAppr());
            attachmentNames.addAll(reportService.getAttachmentFileNameList(cmRecord.getAttachGrpAppr(), cmRecord.getBusinessUnit(), "A","CM"));
        }
    }

    private void fillCmClosureDataFromUI(List<CmClosureReportDTO> closureData, CmRecord cmRecord, boolean printIfNoData,
                                         List<Long> attachmentList, long cmTypePk) throws Exception {
        CmClosureReportDTO closure = new CmClosureReportDTO();
        closure.setDateRev(cmRecord.getDateModified());
        closure.setRevision(cmRecord.getRevision());
        closure.setRevisedBy(cmRecord.getWhoModified() + "  " + accessControlDAO.getLoginIdFullName(cmRecord.getWhoModified()));
        closure.setCmDocumentCompleted(cmRecord.getCmDocumentCompleted());
        closure.setClosCom(reportService.getPrintableMemoTextDtoFromMtsn(EnumTypes.MODULE_NAME.CM.name(), cmRecord.getBusinessUnit(), cmRecord.getClosureMtsn()));

        //attachments
        if (cmRecord.getClosureAttachmentGrp() > 0) {
            List<String> attachments = reportService.getAttachmentFileNameList(cmRecord.getClosureAttachmentGrp(), cmRecord.getBusinessUnit(), "A","CM");
            StringBuilder closureAttachments = new StringBuilder();
            for(String attachment : attachments) {
                closureAttachments.append(attachment).append("  ");
            }
            closure.setAttachment(StringHelper.isNullorEmpty(closureAttachments.toString()) ? null : closureAttachments.toString());
            attachmentList.add(cmRecord.getClosureAttachmentGrp());
        }
        List<DataSegmentForReportDTO> dataSegmentList = getCustomDataForCmScreen(cmTypePk, cmRecord.getTypeRev(),
                EnumTypes.CM_SCREEN_NAME.CM_CLOSURE.getValue(), cmRecord.getCmsn(), cmRecord.getBusinessUnit(), attachmentList);
        closure.setDataSegmentList(dataSegmentList);
        closureData.add(closure);
        if (printIfNoData && closureData.isEmpty()) {
            CmClosureReportDTO emptyRecord = new CmClosureReportDTO();
            closureData.add(emptyRecord);
        }
    }

    private void fillCmActionHistory(List<CmAging> cmHistoryData, CmRecord cmRecord, List<Long> attachmentList) throws Exception {
        List<CmAging> cmAgingList = changeManagementDAO.getCmActionHistoryList(cmRecord.getCmsn(), cmRecord.getBusinessUnit());
        for (CmAging actionHistory : cmAgingList) {
            CmAging cloneActionHistory = new CmAging();
            copyProperties(actionHistory, cloneActionHistory);
            cloneActionHistory = timeZoneConvertService.convertTimeZoneForCmAging(cloneActionHistory);
            cmHistoryData.add(cloneActionHistory);
            if (!isNull(actionHistory.getAttachmentGrp()) && actionHistory.getAttachmentGrp() > 0) {
                attachmentList.add(actionHistory.getAttachmentGrp());
            }
        }
    }

    private List<DataSegmentForReportDTO> getCustomDataForCmScreen(long cmTypePk, long typeRev, String screenName, long cmSn,
                                                                    String businessUnit, List<Long> attachmentList) throws Exception {
        CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(
                new CustomElementGetRequestDTO(cmTypePk, typeRev, "CM",
                        screenName, cmSn, businessUnit));
        if (!isNull(customElementResponse) && !isNull(customElementResponse.getElements()) && customElementResponse.getElements().size() > 0) {
            return reportService.getDataSegmentFieldsListForReport(customElementResponse, cmSn, "CM", screenName, businessUnit, attachmentList);
        }
        return new ArrayList<>();
    }

    private boolean isEligibleToShowApproval(List<CmAppr> approvalRows, CmProcessReport cmProcessReportType) {
        return ("T".equals(cmProcessReportType.getShowApprovals()) && !approvalRows.isEmpty()) || "T".equals(cmProcessReportType.getShowBlankApproval());
    }

    private boolean isEligibleToShowClosure(CmProcessReport cmProcessReportType) {
        return "T".equals(cmProcessReportType.getShowClosure()) || "T".equals(cmProcessReportType.getShowBlankClosure());
    }
}
