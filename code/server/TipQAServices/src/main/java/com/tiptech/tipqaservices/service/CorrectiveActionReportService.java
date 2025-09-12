// LINT_TAG 8A63E2BD4E6B51BDE4196E1671671999AF61663E636403A4564D69713C188A95
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.CaTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CalineCaCoDAO;
import com.tiptech.tipqadatamodel.dao.CalineClsDAO;
import com.tiptech.tipqadatamodel.dao.CalineDDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.CAtoNCRelationDTO;
import com.tiptech.tipqadatamodel.domain.CaAging;
import com.tiptech.tipqadatamodel.domain.CaAppr;
import com.tiptech.tipqadatamodel.domain.CaConclusionPopup;
import com.tiptech.tipqadatamodel.domain.CaCustomData;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentPopup;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentWitness;
import com.tiptech.tipqadatamodel.domain.CaGenericPop1;
import com.tiptech.tipqadatamodel.domain.CaLetter;
import com.tiptech.tipqadatamodel.domain.CaMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAResponsePendingRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToAMRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToCHRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CAToNCRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaActionPendingReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.CaAgingGroupDTO;
import com.tiptech.tipqadatamodel.dto.CaAgingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaApprReportDTO;
import com.tiptech.tipqadatamodel.dto.CaConclusionPopupReportDTO;
import com.tiptech.tipqadatamodel.dto.CaEnvironmentPopupReportDTO;
import com.tiptech.tipqadatamodel.dto.CaGenericPop1ReportDTO;
import com.tiptech.tipqadatamodel.dto.CaHistoryReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.CaHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLateLetterRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaLetterDTO;
import com.tiptech.tipqadatamodel.dto.CaListingCaTypeDTO;
import com.tiptech.tipqadatamodel.dto.CaListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaMarineLocationPopupReportDTO;
import com.tiptech.tipqadatamodel.dto.CaParetoCountDTO;
import com.tiptech.tipqadatamodel.dto.CaParetoDTO;
import com.tiptech.tipqadatamodel.dto.CaParetoRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.CaProcessReportSetupRequest;
import com.tiptech.tipqadatamodel.dto.CaProcessReportSetupResponse;
import com.tiptech.tipqadatamodel.dto.CaReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportsActionPendingRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaResponsePendingResponseDTO;
import com.tiptech.tipqadatamodel.dto.CaToAmRelationDTO;
import com.tiptech.tipqadatamodel.dto.CaToChRelationDTO;
import com.tiptech.tipqadatamodel.dto.Common5WhyPopupResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomReportFieldDTO;
import com.tiptech.tipqadatamodel.dto.CustomResultsDTO;
import com.tiptech.tipqadatamodel.dto.Get5WhyPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.LayoutObjectDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.PopupReportDTO;
import com.tiptech.tipqadatamodel.dto.ProcessRepSectDTO;
import com.tiptech.tipqadatamodel.dto.ProcessReportDTO;
import com.tiptech.tipqadatamodel.dto.ProcessReportExpandDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestResponseDTO;
import com.tiptech.tipqadatamodel.dto.UiElemRecDTO;
import com.tiptech.tipqadatamodel.dto.WhyPopUpDTO;
import com.tiptech.tipqadatamodel.dto.CaGenericPop2ReportDTO;
import com.tiptech.tipqadatamodel.interfaces.PopupReportData;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.CaLetterListResponseDTO;
import com.tiptech.tipqaservices.dto.CaLetterRequestDTO;
import com.tiptech.tipqaservices.dto.CaLetterUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaLetterUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.CaProcessReportRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaProcessReportUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTaskPlanReportDTO;
import com.tiptech.tipqaservices.dto.CaTypesForReportResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.util.DeepCopyViaJackson;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.tuple.Triple;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.math.RoundingMode;
import java.nio.file.Files;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static java.util.Objects.isNull;

@Service(value = "CorrectiveActionReportService")
@Scope("singleton")
public class CorrectiveActionReportService {

    @Autowired
    private CustomElementDAO customElementDAO;
    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private ServletContext context;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private MemoService memoService;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private CalineDDAO calineDDAO;

    @Autowired
    private CalineCaCoDAO calineCaCoDAO;

    @Autowired
    private CalineClsDAO calineClsDAO;

    @Autowired
    private CaTaskPlanDAO caTaskPlanDAO;

    @Autowired
    private CaTypeDAO caTypeDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private ReportService reportService;

    @Autowired
    private SupplierMasterDAO supplierMasterDAO;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private UtilService utilService;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    @Transactional
    public ReportResponseDTO generateCorrectiveActionReport(
            CaReportRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(session,
                request.getCaBusinessUnit());
        //get report header dto
        List<String> reportBusinessUnitList = Arrays.asList(request.getReportBusinessUnit());
        CaProcessReportFullDTO reportType = correctiveActionDAO.getCaProcessReport(session, request.getReportType(),
                reportBusinessUnitList);
        if ("T".equals(reportType.getAddPageHeader())) {
            reportType.setPageHeaderText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A",
                            isNull(reportType.getPageHeaderMtsn()) ? 0 : reportType.getPageHeaderMtsn(),
                            reportType.getBusinessUnit()), reportType.getBusinessUnit(), false).getMemoHtml()));
        }
        if ("T".equals(reportType.getShowIntroMtsn())) {
            reportType.setIntroText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A", isNull(reportType.getIntroMtsn()) ? 0 : reportType.getIntroMtsn(),
                            reportType.getBusinessUnit()), reportType.getBusinessUnit(), false).getMemoHtml()));
        }
        if ("T".equals(reportType.getAddPageFooter())) {
            reportType.setPageFooterText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A",
                            isNull(reportType.getPageFooterMtsn()) ? 0 : reportType.getPageFooterMtsn(),
                            reportType.getBusinessUnit()), reportType.getBusinessUnit(), false).getMemoHtml()));
        }
        if ("T".equals(reportType.getShowCloseMtsn())) {
            reportType.setCloseText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A", isNull(reportType.getCloseMtsn()) ? 0 : reportType.getCloseMtsn(),
                            reportType.getBusinessUnit()), reportType.getBusinessUnit(), false).getMemoHtml()));
        }

        String webAppContextPath = context.getRealPath("");

        if (request.getReportOption().equals("selectedCurCa") || ((request.getReportOption().equals(
                "allCaInCq") && request.getCasnList().size() == 1) || (request.getReportOption().equals(
                "selectedCa") && request.getCasnList().size() == 1))) {
            String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator +
                    "reports" + File.separator + "caProcessReport" + File.separator + "caProcessReport.jasper";
            //Map<String, byte[]> attachmentsList = new HashMap<>();
            AttachmentManager attachMgr = new AttachmentManager();
            JasperPrint jasperPrint = this.fillJasperReport(session, compiledReportFilePath, request, reportType,
                    attachMgr);
            if (request.isPrintRelatedAttachments() && attachMgr.size() > 0) {
                ReportResponseDTO responseRelatedAttachments = new ReportResponseDTO();
                reportService.exportToPdf(jasperPrint, responseRelatedAttachments, "CA Process Report.pdf");

                String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "CaProcReport";
                File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
                String strDate = getCurrentLocalDateTimeStamp();
                String zipFileName = "CaProcessReport";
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
                            actualfolderPath + File.separator + responseRelatedAttachments.getFilename());
                    if (responseRelatedAttachments.getAttachment() != null) {
                        pdfOutStream.write(responseRelatedAttachments.getAttachment());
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

            } else {
                ReportResponseDTO responsePdf = new ReportResponseDTO();
                reportService.exportToPdf(jasperPrint, responsePdf, "CA Process Report.pdf");
                response = responsePdf;
            }

        } else if (request.getReportOption().equals("allCaInCq") || request.getReportOption().equals("selectedCa")) {
            String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator +
                    "reports" + File.separator + "caProcessReport" + File.separator + "caProcessReport.jasper";
            String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator +
            "CaProcReport";
            File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
            String strDate = getCurrentLocalDateTimeStamp();
            String zipFileName = "CaProcessReport";
            String folderName = zipFileName + "_" + strDate;
            String actualfolderPath = reportTempFolder + File.separator + folderName;
            File file = new File(actualfolderPath);
            if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                List<Triple<Long, ReportResponseDTO, AttachmentManager>> reports = new ArrayList<>();
                for (Long casn : request.getCasnList()) {
                    request.setCasn(casn);
//                    Map<String, byte[]> attachmentsList = new HashMap<>();
                    AttachmentManager attachMgr = new AttachmentManager();
                    JasperPrint jasperPrint = this.fillJasperReport(session, compiledReportFilePath, request,
                            reportType, attachMgr);
                    ReportResponseDTO responsePdf = new ReportResponseDTO();
                    reportService.exportToPdf(jasperPrint, responsePdf,
                            request.getCaNumber() + "_" + "CA Process Report.pdf");
                    reports.add(Triple.of(casn, responsePdf, attachMgr));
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
        } else if (request.getReportOption().equals("listOfAllCa")) {
            response = generateCorrtiveActionListingResultReport(session, request.getCasnList(), businessUnitList, request.isHeaderImage());
        }
        return response;
    }

    private ReportResponseDTO generateCorrtiveActionListingResultReport(Session session, List<Long> caSnList,
                                                                        List<String> businessUnitList, boolean isHeaderImage) throws JRException, Exception {
        List<Correct> caRecordList = correctiveActionDAO.getCorrectiveActionList(session, caSnList, businessUnitList);

        if(caRecordList.size() > 0) {
            for(Correct caRecord : caRecordList) {
                if(caRecord.getCaLotQty()!= null) {
                    caRecord.setCaLotQty(caRecord.getCaLotQty().setScale(0, RoundingMode.DOWN));
                }
            }
        }

        JRBeanCollectionDataSource caRecordListSource = new JRBeanCollectionDataSource(caRecordList);

        /* Map to hold Jasper report Parameters */
        Map<String, Object> parameters = new HashMap<String, Object>();
        parameters.put("ItemDataSource", caRecordListSource);
        parameters.put("companyLogo", reportService.getCompanyLogo());
        parameters.put("showGraphicHeader", isHeaderImage ? "T": "F");

        /* Using compiled version(.jasper) of Jasper report to generate PDF */
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
         webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
         "caProcessReport" + File.separator + "caProcessListReport.jasper";
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());

        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "CA Process Report For All CA.pdf");
        return response;
    }

    private void mergeCustDatatoCustRec(List<UiElemRecDTO> custRec, List<CaCustomData> custData) {
        if (custRec != null && !custRec.isEmpty() && custData != null && !custData.isEmpty()) {
            for (UiElemRecDTO elem : custRec) {
                List<CaCustomData> res = custData.stream().filter(data -> (data.getScreenName().equals(
                        elem.getScreenName()) || data.getScreenName().equals( "popup") ) && data.getElementId() == elem.getgUiElementsPk()).collect(
                        Collectors.toList());
                if (res != null && !res.isEmpty()) {
                    CustomResultsDTO cr = new CustomResultsDTO();
                    CaCustomData cd = res.get(0);
                    PropertyHelper.copyProperties(cd, cr);
                    cr.setPk(cd.getPk());
                    elem.setData(cr);
                }
            }
        }
    }

    private JasperPrint fillJasperReport(Session session, String compiledReportFilePath, CaReportRequestDTO request,
                                         CaProcessReportFullDTO reportType,
                                         AttachmentManager attachMgr) throws Exception {
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        // still need to check bu list for CA type that could be in MBU
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getCaBusinessUnit());
        Correct caRecord = correctiveActionDAO.getCaRecords(session, request.getCaBusinessUnit(), request.getCasn());
        caRecord = timeZoneConvertService.convertTimeZoneForCorrect(caRecord);
        CaType caType = caTypeDAO.getCaType(caRecord.getCaType(), caRecord.getTypeRev(), businessUnitList);
        request.setCaNumber(caRecord.getCanumber());
        String webAppContextPath = context.getRealPath("");
        String fileForLabels =
        webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
         "caProcessReport" + File.separator + "caProcessReport.properties";

        Map<String, String> reportLabels = reportService.getLabelsForReport(fileForLabels);

        // get assigned custom data elements

        List<UiElemRecDTO> custRec = customElementDAO.getCaCustomeElementsForAllScreens(session, caRecord.getBusinessUnit(),caType);

        List<Long> elementIdList= custRec.stream().map(rec -> rec.getgUiElementsPk()).collect(Collectors.toList());
        // get actual data provided, if any
        List<CaCustomData> custData = new ArrayList<>();
        if(elementIdList.size() > 0) {
            custData = customElementDAO.getCaCustomElementsData( caRecord.getCasn(),elementIdList,
                    caRecord.getBusinessUnit());
        }


        //CA Report Header Data
        ArrayList<LabelValuePairDTO> headerContents = new ArrayList<>();
        AcIds author = null;
        AcIds inspector = null;
        if(!StringHelper.isNullorEmpty((caRecord.getCaWhoResp()))) {
            author = accessControlDAO.getLoginId(caRecord.getCaWhoResp());
        }
        if(!StringHelper.isNullorEmpty((caRecord.getCaInspector()))) {
            inspector = accessControlDAO.getLoginId(caRecord.getCaInspector());
        }
        fillHeaderContents(headerContents, caRecord, author, inspector);
        JRBeanCollectionDataSource headerDataSource = new JRBeanCollectionDataSource(headerContents);

        DeepCopyViaJackson deepCopy = new DeepCopyViaJackson();

        //CA Identification Data
        List<UiElemRecDTO> identTemp = reportService.getCustomElementsWithoutDrawerElements("caIdentification","adminDrawerView",caRecord.getCaType(),caRecord.getTypeRev(),request.getCaBusinessUnit(),custRec);
        List<UiElemRecDTO> identCustRec = new ArrayList<>();
        for (UiElemRecDTO item : identTemp) {
            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
            identCustRec.add(copy);
        }
        mergeCustDatatoCustRec(identCustRec, custData);
        List<ProcessReportDTO> response = new ArrayList<>();
        fillIdentificationData(session, response, caRecord, reportLabels, attachMgr, request, identCustRec);
        List<ProcessReportExpandDTO> caIdentData = new ArrayList<>();
        for (ProcessReportDTO item : response) {
            ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
            caIdentData.add(exp);
        }
        JRBeanCollectionDataSource caIdentDataSource = new JRBeanCollectionDataSource(caIdentData);


        //CA Associated Part Numbers
        List<GItemMaster> caAssocParts = correctiveActionDAO.getCaAssociatedPartsForReport(caRecord.getCasn(), caRecord.getBusinessUnit());
        JRBeanCollectionDataSource caIdentAssocPartsDataSource = null;
        if (!caAssocParts.isEmpty()) {
            caIdentAssocPartsDataSource = new JRBeanCollectionDataSource(caAssocParts);
        }


        //CA Discrepancy Data
        JRBeanCollectionDataSource caDiscrepancyDataSource = null;
        if ("T".equals(reportType.getShowDiscrepancy())) {
            List<ProcessReportDTO> caDiscrepancyData = new ArrayList<>();
            List<UiElemRecDTO> discTemp = reportService.getCustomElementsWithoutDrawerElements("caDiscrepancy","adminDrawerView",caRecord.getCaType(),caRecord.getTypeRev(),request.getCaBusinessUnit(),custRec);
            List<UiElemRecDTO> discrepancyCustRec = new ArrayList<>();
            for (UiElemRecDTO item : discTemp) {
                UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
                discrepancyCustRec.add(copy);
            }
            fillCaDiscrepancyData(session, caDiscrepancyData, caRecord, reportLabels, attachMgr, request, discrepancyCustRec,
                    custData);
            List<ProcessReportExpandDTO> caDiscData = new ArrayList<>();
            for (ProcessReportDTO item : caDiscrepancyData) {
                ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
                caDiscData.add(exp);
            }
            caDiscrepancyDataSource = new JRBeanCollectionDataSource(caDiscData);
        }

        JRBeanCollectionDataSource ca5WhyPopUpDataSource = null;
        if (request.isIncludePopUpInformation()) {
            List<WhyPopUpDTO> ca5WhyPopUpData = new ArrayList<>();
            List<CalineD> calineList = calineDDAO.getCalineDForCa(session, caRecord.getBusinessUnit(), caRecord.getCasn());
            calineList = timeZoneConvertService.convertTimeZoneForCaLine(calineList);

            for (CalineD caLetter : calineList) {
                    Get5WhyPopupRequestDTO params = new Get5WhyPopupRequestDTO(caLetter.getCaLetter(), caLetter.getCasn(), "CA", caLetter.getBusinessUnit(), false, "A");
                    List<Common5WhyPopupResponseDTO> whyPopUPList = commonCodeMaintService.get5WhyPopupData(params).getWhyPopUPList();
                if(whyPopUPList.size() > 0) {
                    Common5WhyPopupResponseDTO common5WhyPopupResponseDTO = whyPopUPList.get(0);
                    WhyPopUpDTO whyPopUpDTO = commonCodeMaintService.fill5WhyPopupData(common5WhyPopupResponseDTO);
                    whyPopUpDTO.setLetter(caLetter.getCaLetter());
                    ca5WhyPopUpData.add(whyPopUpDTO);
                }
            }
            ca5WhyPopUpDataSource = new JRBeanCollectionDataSource(ca5WhyPopUpData);
        }




        //CA cause/corrective action Data
        ArrayList<ProcessReportDTO> caCauseCorrectiveData = new ArrayList<>();
        List<UiElemRecDTO> causeTemp = reportService.getCustomElementsWithoutDrawerElements("caCauseCorrectiveAction","adminDrawerView",caRecord.getCaType(),caRecord.getTypeRev(),request.getCaBusinessUnit(),custRec);
        List<UiElemRecDTO> causeCustRec = new ArrayList<>();
        for (UiElemRecDTO item : causeTemp) {
            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
            causeCustRec.add(copy);
        }
        fillCaCauseCorrectiveData(session, caCauseCorrectiveData, caRecord, reportLabels, attachMgr, request, causeCustRec, custData, caType);
        if ("T".equals(reportType.getShowBlankWca()) && (isNull(
                caCauseCorrectiveData) || caCauseCorrectiveData.size() == 0)) {
            ProcessReportDTO showBlankWca = new ProcessReportDTO();
            caCauseCorrectiveData.add(showBlankWca);
        }
        List<ProcessReportExpandDTO> caCauseData = new ArrayList<>();
        for (ProcessReportDTO item : caCauseCorrectiveData) {
            ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
            caCauseData.add(exp);
        }
        JRBeanCollectionDataSource caCauseCorrectiveDataSource = new JRBeanCollectionDataSource(caCauseData);

        //CA Followup data
        ArrayList<ProcessReportDTO> ncFollowupData = new ArrayList<>();
        List<UiElemRecDTO> followTemp = reportService.getCustomElementsWithoutDrawerElements("caFollowUp","adminDrawerView",caRecord.getCaType(),caRecord.getTypeRev(),request.getCaBusinessUnit(),custRec);
        List<UiElemRecDTO> followCustRec = new ArrayList<>();
        for (UiElemRecDTO item : followTemp) {
            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
            followCustRec.add(copy);
        }
        fillFollowUpData(session, ncFollowupData, caRecord, reportLabels, attachMgr, request, followCustRec, custData, caType);
        List<ProcessReportExpandDTO> caFollowData = new ArrayList<>();
        for (ProcessReportDTO item : ncFollowupData) {
            ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
            caFollowData.add(exp);
        }
        JRBeanCollectionDataSource caFollowupDataSource = new JRBeanCollectionDataSource(caFollowData);

        //CA Approval Data        
        CaApprReportDTO approvalData = new CaApprReportDTO();
        fillApprovalData(session, approvalData, caRecord, attachMgr, request);
        if ("T".equals(reportType.getShowBlankWa()) && (isNull(approvalData.getApprovalRows()) || approvalData.getApprovalRows().isEmpty())) {
            List<CaAppr> apprList = new ArrayList<>();
            apprList.add(new CaAppr());
            approvalData.setApprovalRows(apprList);
        }
        for(CaAppr appr: approvalData.getApprovalRows()) {
            if(appr.getApprRejectReason() == null) {
                appr.setApprRejectReason("");
            }
            if(appr.getApprRejectCommentMtsn() == null) {
                appr.setApprRejectCommentMtsn(0L);
            }
            if(appr.getLinkedApprGroup() == null) {
                appr.setLinkedApprGroup("");
            }
            appr.setDatetimeAppr(dateUtils.convertToBuTimeZone(appr.getDatetimeAppr(), buTimeZoneId));
        }
        JRBeanCollectionDataSource caApprovalRows = new JRBeanCollectionDataSource(approvalData.getApprovalRows());


        //CA Closure Data        
        ArrayList<ProcessReportDTO> caClosureData = new ArrayList<>();
        List<UiElemRecDTO> closeTemp = reportService.getCustomElementsWithoutDrawerElements("caClosure","adminDrawerView",caRecord.getCaType(),caRecord.getTypeRev(),request.getCaBusinessUnit(),custRec);
        List<UiElemRecDTO> closeCustRec = new ArrayList<>();
        for (UiElemRecDTO item : closeTemp) {
            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
            closeCustRec.add(copy);
        }
        fillCaClosure(session, caClosureData, caRecord, reportLabels, attachMgr, request, closeCustRec, custData);
        if ("T".equals(reportType.getShowBlankWcl()) && (isNull(caClosureData) || caClosureData.size() == 0)) {
            ProcessReportDTO showBlankCls = new ProcessReportDTO();
            caClosureData.add(showBlankCls);
        }
        List<ProcessReportExpandDTO> caCloseData = new ArrayList<>();
        for (ProcessReportDTO item : caClosureData) {
            ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
            caCloseData.add(exp);
        }
        JRBeanCollectionDataSource caClosureDataSource = new JRBeanCollectionDataSource(caCloseData);

        //CA Action History Data        
        List<CaAging> actionHistoryData = fillActionHistory(session, caRecord);
        actionHistoryData = fillActionHistoryComments(actionHistoryData);
        actionHistoryData = timeZoneConvertService.convertTimeZoneForCaActionHistory(actionHistoryData);
        JRBeanCollectionDataSource caActionHistoryDataSource = new JRBeanCollectionDataSource(actionHistoryData);

        //CA Task Plan Data        
        ArrayList<CaTaskPlanReportDTO> caTaskPlanData = new ArrayList<>();
        fillTaskPlanData(session, caTaskPlanData, caRecord, attachMgr, request);
        JRBeanCollectionDataSource caTaskPlanDataSource = caTaskPlanData.size() > 0 ? new JRBeanCollectionDataSource(
                caTaskPlanData) : null;


        Map parameters = new HashMap();
        byte dearr[] = userInfo.getReportHeaderImage();
        if (dearr != null && request.isHeaderImage()) {
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        //
        parameters.put("reportHeader", "T".equals(reportType.getAddPageHeader()) ? reportType.getPageHeaderText() : "");
        parameters.put("introductionTitle",
                "T".equals(reportType.getShowReportTitle()) ? reportType.getReportTitle() : "");
        parameters.put("introductionAttention",
                "T".equals(reportType.getShowAttention()) ? reportType.getAttention() : "");
        parameters.put("introduction", "T".equals(reportType.getShowIntroMtsn()) ? reportType.getIntroText() : "");
        if ("N".equals(reportType.getCaRptIntExt()) && !StringHelper.isNullorEmpty(caRecord.getCaSupplier())) {
            GVendor supplier = gVendorDAO.getGVendor(caRecord.getCaSupplier(), caRecord.getBusinessUnit());
            if (supplier != null) {
                parameters.put("supplierName", supplier.getVName());
            }
            if (!StringHelper.isNullorEmpty(caRecord.getSiteCode())) {
                SiteDetailsResultDTO site = supplierMasterDAO.getSiteDetails(session, businessUnitList,
                        caRecord.getCaSupplier(), caRecord.getSiteCode(), true);
                String address = "";
                if (site != null) {
                    if (!StringHelper.isNullorEmpty(site.getAdd1())) {
                        address = site.getAdd1();
                    }
                    if (!StringHelper.isNullorEmpty(site.getAdd2())) {
                        if (address.length() > 0) {
                            address = address.concat("<br>");
                        }
                        address = address.concat(site.getAdd2());
                    }
                    if (!StringHelper.isNullorEmpty(site.getAdd3())) {
                        if (address.length() > 0) {
                            address = address.concat("<br>");
                        }
                        address = address.concat(site.getAdd3());
                    }
                    parameters.put("supplierState", (StringHelper.isNullorEmpty(
                            site.getCity()) ? "" : site.getCity() + ", ") + (StringHelper.isNullorEmpty(
                            site.getState()) ? "" : site.getState() + " ") + (StringHelper.isNullorEmpty(
                            site.getZip()) ? "" : site.getZip()));
                }
                parameters.put("supplierAddress", address);
            }
        }
        //
        parameters.put("closingAuthor", "T".equals(reportType.getShowAuthor()) ? reportType.getAuthor() : "");
        parameters.put("closingTitle", "T".equals(reportType.getShowAuthTile()) ? reportType.getAuthTitle() : "");
        parameters.put("closingText", "T".equals(reportType.getShowCloseMtsn()) ? reportType.getCloseText() : "");
        parameters.put("reportFooter", "T".equals(reportType.getAddPageFooter()) ? reportType.getPageFooterText() : "");
        //
        parameters.put("caNumber", caRecord.getCanumber());
        parameters.put("revision", caRecord.getCaRev());  // not in report
        parameters.put("assignedTo", caRecord.getCaWhoResp());  // not in report
        parameters.put("initiatedBy", caRecord.getCaInspector());  // not in report
        parameters.put("status", caRecord.getCaStatus());  // not in report
        parameters.put("businessUnit", caRecord.getBusinessUnit());  // not in report
        parameters.put("caQty", caRecord.getCaLotQty());  // not in report

        parameters.put("printUseRiskAssessment", "T".equals(caType.getUseRiskAssessment()));
        parameters.put("printContainment", "T".equals(caType.getContainment()) && "D".equals(caType.getCaTypeExt().getTabOptForContainmentAction()));
        parameters.put("printEmergencyResponse", "T".equals(caType.getEmergencyResponse()));
        parameters.put("printEffectiveness", "T".equals(caType.getEffectiveness()));
        parameters.put("printContainmentCCA", "T".equals(caType.getContainment()) && "C".equals(caType.getCaTypeExt().getTabOptForContainmentAction()));
        //
        parameters.put("headerDataSource", headerDataSource);
        parameters.put("caIdentDataSource", caIdentDataSource);
        parameters.put("caIdentAssocPartsDataSource", caIdentAssocPartsDataSource);

        if ("T".equals(reportType.getShowDiscrepancy())) {
            parameters.put("caDiscrepancyDataSource", caDiscrepancyDataSource);
        }
        if ("T".equals(reportType.getShowCauseCa())) {
            parameters.put("caCauseCorrectiveDataSource", caCauseCorrectiveDataSource);
        }
        parameters.put("ca5WhyPopUpDataSource", ca5WhyPopUpDataSource);
        //Multiple ncApprovalData
        if ("T".equals(reportType.getShowApprovals())) {
            parameters.put("caApprovalsDataSource", caApprovalRows);
            parameters.put("caApprovalText", utilService.getMemoTextForReportDTO(approvalData.getCaApprovalText()));
            parameters.put("caApprovalAttachments", approvalData.getCaApprovalAttachments());
        }
        //
        if ("T".equals(reportType.getShowFollowup())) {
            parameters.put("caFollowupDataSource", caFollowupDataSource);
        }
        if ("T".equals(reportType.getShowClosure())) {
            parameters.put("caClosureDataSource", caClosureDataSource);
        }
        if ("T".equals(reportType.getShowActionHist())) {
            parameters.put("caActionHistoryDataSource", caActionHistoryDataSource);
        }
        parameters.put("caTaskPlanDataSource", caTaskPlanDataSource);
        //create blank lines -- Currently no other way to make blank lines other then subreports
        List<BaseDTO> headerLines = new ArrayList<>();
        if (reportType.getDfltLinesHeader() != null) {
            for (int i = 0; i < reportType.getDfltLinesHeader(); i++) {
                headerLines.add(new BaseDTO());
            }
        }
        JRBeanCollectionDataSource headerLinesDataSource = new JRBeanCollectionDataSource(headerLines);
        parameters.put("headerLines", headerLinesDataSource);
        List<BaseDTO> bodyLines = new ArrayList<>();
        if (reportType.getDfltLinesBody() != null) {
            for (int i = 0; i < reportType.getDfltLinesBody(); i++) {
                bodyLines.add(new BaseDTO());
            }
        }
        JRBeanCollectionDataSource bodyLinesDataSource = new JRBeanCollectionDataSource(bodyLines);
        parameters.put("bodyLines", bodyLinesDataSource);
        parameters.put("bodyLines1", bodyLinesDataSource.cloneDataSource());
        parameters.put("bodyLines2", bodyLinesDataSource.cloneDataSource());
        parameters.put("bodyLines3", bodyLinesDataSource.cloneDataSource());
        parameters.put("bodyLines4", bodyLinesDataSource.cloneDataSource());
        parameters.put("bodyLines5", bodyLinesDataSource.cloneDataSource());
        List<BaseDTO> footerLines = new ArrayList<>();
        if (reportType.getDfltLinesFooter() != null) {
            for (int i = 0; i < reportType.getDfltLinesFooter(); i++) {
                footerLines.add(new BaseDTO());
            }
        }
        JRBeanCollectionDataSource footerLinesDataSource = new JRBeanCollectionDataSource(footerLines);
        parameters.put("footerLines", footerLinesDataSource);
        parameters.put("summary", caRecord.getCaSummary());
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());

        return jasperPrint;
    }

    private static void fillHeaderContents(List<LabelValuePairDTO> headerContents, Correct correct, AcIds author, AcIds inspector) {
        headerContents.add(new LabelValuePairDTO("CA Number", correct.getCanumber()));
        headerContents.add(new LabelValuePairDTO("Revision", correct.getCaRev()));
        headerContents.add(new LabelValuePairDTO("CA Quantity",
                correct.getCaLotQty() != null ? correct.getCaLotQty().stripTrailingZeros().toPlainString() : null));
        headerContents.add(new LabelValuePairDTO("Status", correct.getCaStatus()));
        headerContents.add(new LabelValuePairDTO("barcode", correct.getCanumber()));
        if(!StringHelper.isNullorEmpty(correct.getCaWhoResp())) {
            headerContents.add(new LabelValuePairDTO("Assigned To", correct.getCaWhoResp()));
        } else {
            headerContents.add(new LabelValuePairDTO("Assigned To", ""));
        }
        if(author != null) {
            headerContents.add(new LabelValuePairDTO("Assigned Name", author.getFirstname() + " " + author.getLastname()));
        } else {
            headerContents.add(new LabelValuePairDTO("Assigned Name", ""));
        }
        if(!StringHelper.isNullorEmpty(correct.getCaInspector())) {
            headerContents.add(new LabelValuePairDTO("Initiated By", correct.getCaInspector()));
        } else {
            headerContents.add(new LabelValuePairDTO("Initiated By", ""));
        }
        if(inspector != null) {
            headerContents.add(new LabelValuePairDTO("Init. Name", inspector.getFirstname() + " " + inspector.getLastname()));
        } else {
            headerContents.add(new LabelValuePairDTO("Init. Name", ""));
        }
        headerContents.add(new LabelValuePairDTO("Business Unit", correct.getBusinessUnit()));
    }

    private void fillIdentificationData(Session session, List<ProcessReportDTO> response, Correct caRecord,
                                        Map<String, String> reportLabels, AttachmentManager attachMgr,
                                        CaReportRequestDTO request, List<UiElemRecDTO> custRec) throws IllegalAccessException,
            SQLException {
        Map<String,String> identMap = reportService.getLabels(reportLabels, "identification");

        ProcessReportDTO dto = new ProcessReportDTO();
        response.add(dto);
        ProcessRepSectDTO sect = new ProcessRepSectDTO();
        dto.setSectContent1(sect);

        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject(session, "caIdentification", caRecord.getCaType(),
                caRecord.getTypeRev(), caRecord.getBusinessUnit());
        List<LabelValuePairDTO> identificationData = new ArrayList<>();
        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            reportService.createLabelValuePairForReport(identificationData, caRecord, layoutObject, null, identMap, "adminDrawerView");
        } else {
            // no layout found, build it from properties
            reportService.createLableValuePairForReport(identificationData, caRecord, reportLabels, "identification");
        }

        sect.setContents(identificationData);

        List<CustomReportFieldDTO> caIdentCustomData = new ArrayList<>();
        reportService.buildCustFields(caRecord.getBusinessUnit(), custRec, caIdentCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
        sect.setCustomData(caIdentCustomData);
    }

    private void addDescriptionText(ProcessRepSectDTO sectDTO, String description) {
        List<MemoTextForReportDTO> memoTextForReportDtoData = utilService.getMemoTextForReportDTO(description);
        sectDTO.setDescText(memoTextForReportDtoData);
    }

    private void fillCaDiscrepancyData(Session session, List<ProcessReportDTO> response, Correct caRecord,
                                       Map<String, String> reportLabels, AttachmentManager attachMgr,
                                       CaReportRequestDTO request, List<UiElemRecDTO> custRec,
                                       List<CaCustomData> custData) throws Exception {

        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject(session, "caDiscrepancy", caRecord.getCaType(),
                caRecord.getTypeRev(), caRecord.getBusinessUnit());
        Map<String,String> discrepancyMap = reportService.getLabels(reportLabels, "discrepancy");

        /** Section1 - "General"
         *  Section2 - "ERA"
         *  Section3 - "Containment Action"
         *  Section4 - "Risk Assessment"
         */

        List<CalineD> calineList = calineDDAO.getCalineDForCa(session, caRecord.getBusinessUnit(), caRecord.getCasn());
        calineList = timeZoneConvertService.convertTimeZoneForCaLine(calineList);
        for (CalineD caLetter : calineList) {
            ProcessReportDTO letter = new ProcessReportDTO();
            letter.setLetter(caLetter.getCaLetter());

            List<CaCustomData> custLetterData = custData.stream().filter(cd -> letter.getLetter().equals(cd.getLetter())).collect(
                    Collectors.toList());

            // Section 1 (General)
            ProcessRepSectDTO sect = new ProcessRepSectDTO();
            letter.setSectContent1(sect);
            List<LabelValuePairDTO> letterContent = new ArrayList<>();

            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject, "generalView", discrepancyMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "generalView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "discrepancy");
            }
            sect.setContents(letterContent);
            //
            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A", isNull(caLetter.getDiscrepMtsn()) ? 0 : caLetter.getDiscrepMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            addDescriptionText(sect, sect.getDescriptionText());

            if (!isNull(caLetter.getAttachmentGrp()) && (caLetter.getAttachmentGrp() > 0)) {
                List<String> list = reportService.getAttachmentList(session, attachMgr,
                        new AttachmentRequestDTO("CA", "A", caLetter.getAttachmentGrp(), caLetter.getBusinessUnit()),
                        request.isPrintRelatedAttachments());
                sect.setAttachmentNames(list);
            }

            // Section 2 (ERA)
            if ("T".equals(caLetter.getEraImplemented())) {
                sect = new ProcessRepSectDTO();
                letter.setSectContent2(sect);
                letterContent = new ArrayList<>();
                if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                    reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject,
                            "responseActionView", discrepancyMap, null);
                    // custom data
                    List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject,
                            "responseActionView");
                    mergeCustDatatoCustRec(viewCustRec, custLetterData);
                    List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                    reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr,
                            "CA", request.isPrintRelatedAttachments());
                    sect.setCustomData(caCustomData);
                } else {
                    reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "discrepancy.era");
                }
                sect.setContents(letterContent);
                //
                sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session, new MemoRequestDTO(
                        "CA", "A", isNull(caLetter.getEraMtsn()) ? 0 : caLetter.getEraMtsn()),
                        caRecord.getBusinessUnit(), false).getText()));
                addDescriptionText(sect, sect.getDescriptionText());
                if (!isNull(caLetter.getEraAttachmentGrp()) && (caLetter.getEraAttachmentGrp() > 0)) {
                    List<String> list = reportService.getAttachmentList(session, attachMgr,
                            new AttachmentRequestDTO("CA", "A", caLetter.getEraAttachmentGrp(), caLetter.getBusinessUnit()),
                            request.isPrintRelatedAttachments());
                    sect.setAttachmentNames(list);
                }
            }

            // Section 3 (Containment)
            sect = new ProcessRepSectDTO();
            letter.setSectContent3(sect);
            letterContent = new ArrayList<>();
            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject,
                        "containmentActionView", discrepancyMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject,
                        "containmentActionView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr,
                        "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "discrepancy.containment");
            }
            sect.setContents(letterContent);
            //
            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session, new MemoRequestDTO(
                            "CA", "A", isNull(caLetter.getContainMtsn()) ? 0 : caLetter.getContainMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            addDescriptionText(sect, sect.getDescriptionText());
            if (!isNull(caLetter.getContainAttachmentGrp()) && (caLetter.getContainAttachmentGrp() > 0)) {
                List<String> list = reportService.getAttachmentList(session, attachMgr,
                        new AttachmentRequestDTO("CA", "A", caLetter.getContainAttachmentGrp(), caLetter.getBusinessUnit()),
                        request.isPrintRelatedAttachments());
                sect.setAttachmentNames(list);
            }

            // Section 4 (Risk)
            sect = new ProcessRepSectDTO();
            letter.setSectContent4(sect);
            letterContent = new ArrayList<>();
            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject,
                        "riskAssessmentView", discrepancyMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject,
                        "riskAssessmentView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr,
                        "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "discrepancy.risk");
            }
            sect.setContents(letterContent);
            //
            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session, new MemoRequestDTO(
                            "CA", "A", isNull(caLetter.getRiskMtsn()) ? 0 : caLetter.getRiskMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            addDescriptionText(sect, sect.getDescriptionText());
            if (!isNull(caLetter.getRiskAttachmentGrp()) && (caLetter.getRiskAttachmentGrp() > 0)) {
                List<String> list = reportService.getAttachmentList(session, attachMgr,
                        new AttachmentRequestDTO("CA", "A", caLetter.getRiskAttachmentGrp(), caLetter.getBusinessUnit()),
                        request.isPrintRelatedAttachments());
                sect.setAttachmentNames(list);
            }

            letter.setPopupList(preparePopupDataSourceForCaProcessReport(caRecord,
                    request.getCaBusinessUnit(),
                    "Discrepancy",
                    request.isIncludePopUpInformation(),
                    caLetter.getCaLetter()
            ));

            response.add(letter);
        }
    }

    private void fillCaCauseCorrectiveData(Session session, List<ProcessReportDTO> response, Correct caRecord,
                                           Map<String, String> reportLabels, AttachmentManager attachMgr,
                                           CaReportRequestDTO request, List<UiElemRecDTO> custRec,
                                           List<CaCustomData> custData, CaType caType) throws IllegalArgumentException,
                                            IllegalAccessException, SQLException {

        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject(session, "caCauseCorrectiveAction", caRecord.getCaType(),
                caRecord.getTypeRev(), caRecord.getBusinessUnit());
        Map<String,String> causeMap = reportService.getLabels(reportLabels, "cca");

        /** Section1 - "General"
         *  Section2 - "Root cause analysis/cause description"
         *  Section3 - "Corrective Action section and description"
         *  Section4 - "Preventive action section description section"
         *  Section5 - "Containment Action"
         */
        String butTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();

        List<CalineCaCo> calineCaCo = calineCaCoDAO.getCalineCaCoForCaReport(caRecord.getBusinessUnit(), caRecord.getCasn());
        for (CalineCaCo caLetter : calineCaCo) {
            caLetter.setRevisedDate(dateUtils.convertToBuTimeZone(caLetter.getRevisedDate(), butTimeZoneId));
            ProcessReportDTO letter = new ProcessReportDTO();
            letter.setLetter(caLetter.getCaLetter());

            List<CaCustomData> custLetterData = custData.stream().filter(cd -> letter.getLetter().equals(cd.getLetter())).collect(
                    Collectors.toList());

            // Section 1 General
            ProcessRepSectDTO sect = new ProcessRepSectDTO();
            letter.setSectContent1(sect);
            List<LabelValuePairDTO> letterContent = new ArrayList<>();

            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject, "generalView", causeMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "generalView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "cca");
            }
            sect.setContents(letterContent);
            //
//            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(
//                    new MemoRequestDTO("CA", "A", isNull(caLetter.getDiscrepMtsn()) ? 0 : caLetter.getDiscrepMtsn()),
//                    caRecord.getBusinessUnit()).getText()));
//            if (!isNull(caLetter.getAttachmentGrp()) && (caLetter.getAttachmentGrp() > 0)) {
//                List<String> list = reportService.getAttachmentList(attachMgr,
//                        new AttachmentRequestDTO("CA", "A", caLetter.getAttachmentGrp(), caLetter.getBusinessUnit()),
//                        request.isPrintRelatedAttachments());
//                sect.setAttachmentNames(list);
//            }

            // Section 2 - "Root cause analysis/cause description"
            sect = new ProcessRepSectDTO();
            letter.setSectContent2(sect);
            letterContent = new ArrayList<>();

            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject, "rootCauseView", causeMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "rootCauseView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                //remove rca defined if not tops
                if(!"T".equals(caType.getTypeStyle())) {
                    reportLabels.remove("cca.rca.rcaDefined");
                }
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "cca.rca");
            }
            sect.setContents(letterContent);
            //
            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A", isNull(caLetter.getCauseMtsn()) ? 0 : caLetter.getCauseMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            addDescriptionText(sect, sect.getDescriptionText());
            if (!isNull(caLetter.getAttachGrpCause()) && (caLetter.getAttachGrpCause() > 0)) {
                List<String> list = reportService.getAttachmentList(session, attachMgr,
                        new AttachmentRequestDTO("CA", "A", caLetter.getAttachGrpCause(), caLetter.getBusinessUnit()),
                        request.isPrintRelatedAttachments());
                sect.setAttachmentNames(list);
            }

            // Section 3 - "Corrective Action section and description"
            sect = new ProcessRepSectDTO();
            letter.setSectContent3(sect);
            letterContent = new ArrayList<>();

            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject, "permanentView", causeMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "permanentView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                //remove pca Defined if not tops
                if(!"T".equals(caType.getTypeStyle())) {
                    reportLabels.remove("cca.pca.pcaDefined");
                }
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "cca.pca");
            }
            sect.setContents(letterContent);
            //
            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A", isNull(caLetter.getCorrectMtsn()) ? 0 : caLetter.getCorrectMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            addDescriptionText(sect, sect.getDescriptionText());
            if (!isNull(caLetter.getAttachGrpCa()) && (caLetter.getAttachGrpCa() > 0)) {
                List<String> list = reportService.getAttachmentList(session, attachMgr,
                        new AttachmentRequestDTO("CA", "A", caLetter.getAttachGrpCa(), caLetter.getBusinessUnit()),
                        request.isPrintRelatedAttachments());
                sect.setAttachmentNames(list);
            }

            // Section 4 - "Preventive action section description section"
            sect = new ProcessRepSectDTO();
            letter.setSectContent4(sect);
            letterContent = new ArrayList<>();

//            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
//                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject, "permanentView", causeMap);
//                // custom data
//                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "permanentView");
//                mergeCustDatatoCustRec(viewCustRec, custLetterData);
//                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
//                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
//                sect.setCustomData(caCustomData);
//            } else {
//                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "cca.pca");
//            }
            sect.setContents(letterContent);
            //
            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A", isNull(caLetter.getPreventMtsn()) ? 0 : caLetter.getPreventMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            addDescriptionText(sect, sect.getDescriptionText());
            if (!isNull(caLetter.getAttachGrpPa()) && (caLetter.getAttachGrpPa() > 0)) {
                List<String> list = reportService.getAttachmentList(session, attachMgr,
                        new AttachmentRequestDTO("CA", "A", caLetter.getAttachGrpPa(), caLetter.getBusinessUnit()),
                        request.isPrintRelatedAttachments());
                sect.setAttachmentNames(list);
            }

            // Section 5 (Containment)
            sect = new ProcessRepSectDTO();
            letter.setSectContent5(sect);
            letterContent = new ArrayList<>();
            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject,
                        "containmentActionView", causeMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject,
                        "containmentActionView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr,
                        "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "cca.containment");
            }
            sect.setContents(letterContent);
            //
            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session, new MemoRequestDTO(
                            "CA", "A", isNull(caLetter.getContainMtsn()) ? 0 : caLetter.getContainMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            addDescriptionText(sect, sect.getDescriptionText());
            if (!isNull(caLetter.getContainAttachmentGrp()) && (caLetter.getContainAttachmentGrp() > 0)) {
                List<String> list = reportService.getAttachmentList(session, attachMgr,
                        new AttachmentRequestDTO("CA", "A", caLetter.getContainAttachmentGrp(), caLetter.getBusinessUnit()),
                        request.isPrintRelatedAttachments());
                sect.setAttachmentNames(list);
            }

            letter.setPopupList(preparePopupDataSourceForCaProcessReport(caRecord,
                    request.getCaBusinessUnit(),
                    "CauseCorrectiveAction",
                    request.isIncludePopUpInformation(),
                    caLetter.getCaLetter()
            ));

            response.add(letter);
        }
    }

    private void fillFollowUpData(Session session, List<ProcessReportDTO> response, Correct caRecord, Map<String, String> reportLabels,
                                  AttachmentManager attachMgr, CaReportRequestDTO request, List<UiElemRecDTO> custRec,
                                  List<CaCustomData> custData, CaType caType) throws IllegalArgumentException, IllegalAccessException, SQLException {
        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject(session, "caFollowUp", caRecord.getCaType(),
                caRecord.getTypeRev(), caRecord.getBusinessUnit());
        Map<String,String> followMap = reportService.getLabels(reportLabels, "followup");

        /** Section1 - "Follow up + Re-inspection result + Effectivity"
         *  Section2 - "Corrective Action Effectivity"
         *  Section3 - "Effectiveness"
         */

        ProcessReportDTO followupData = new ProcessReportDTO();

        // Section 1 - "Follow up + Re-inspection result + Effectivity"
        ProcessRepSectDTO sect = new ProcessRepSectDTO();
        followupData.setSectContent1(sect);
        List<LabelValuePairDTO> letterContent = new ArrayList<>();

        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            reportService.createLabelValuePairForReport(letterContent, caRecord, layoutObject, "followUpView", followMap, null);
            reportService.createLabelValuePairForReport(letterContent, caRecord, layoutObject, "reinspectionResultView", followMap, null);
            reportService.createLabelValuePairForReport(letterContent, caRecord, layoutObject, "effectivityView", followMap, null);
            // custom data
            List<UiElemRecDTO> followCustRec = new ArrayList<>();
            List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "followUpView");
            followCustRec.addAll(viewCustRec);
            List<UiElemRecDTO> reCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "reinspectionResultView");
            followCustRec.addAll(reCustRec);
            List<UiElemRecDTO> efCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "effectivityView");
            followCustRec.addAll(efCustRec);
            mergeCustDatatoCustRec(followCustRec, custData);
            List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
            reportService.buildCustFields(caRecord.getBusinessUnit(), followCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
            sect.setCustomData(caCustomData);
        } else {
            reportService.createLableValuePairForReport(letterContent, caRecord, reportLabels, "followup");
        }
        sect.setContents(letterContent);
        //
        sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                new MemoRequestDTO("CA", "A", isNull(caRecord.getFollowupMtsn()) ? 0 : caRecord.getFollowupMtsn()),
                caRecord.getBusinessUnit(), false).getText()));
        addDescriptionText(sect, sect.getDescriptionText());
        if (!isNull(caRecord.getAttachGrpFlw()) && (caRecord.getAttachGrpFlw() > 0)) {
            List<String> list = reportService.getAttachmentList(session, attachMgr,
                    new AttachmentRequestDTO("CA", "A", caRecord.getAttachGrpFlw(), caRecord.getBusinessUnit()),
                    request.isPrintRelatedAttachments());
            sect.setAttachmentNames(list);
        }

        // Section 2 - "Corrective Action Effectivity"
        sect = new ProcessRepSectDTO();
        followupData.setSectContent2(sect);
        letterContent = new ArrayList<>();

        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            reportService.createLabelValuePairForReport(letterContent, caRecord, layoutObject, "d6PermanentCorrectiveView", followMap, null);
            // custom data
            List<UiElemRecDTO> followCustRec = new ArrayList<>();
            List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "d6PermanentCorrectiveView");
            followCustRec.addAll(viewCustRec);
            mergeCustDatatoCustRec(followCustRec, custData);
            List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
            reportService.buildCustFields(caRecord.getBusinessUnit(), followCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
            sect.setCustomData(caCustomData);
        } else {
            reportService.createLableValuePairForReport(letterContent, caRecord, reportLabels, "followup.ca");
        }
        sect.setContents(letterContent);
        //
//        sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(
//                new MemoRequestDTO("CA", "A", isNull(caRecord.getFollowupMtsn()) ? 0 : caRecord.getFollowupMtsn()),
//                caRecord.getBusinessUnit()).getText()));
//        if (!isNull(caRecord.getAttachGrpFlw()) && (caRecord.getAttachGrpFlw() > 0)) {
//            List<String> list = reportService.getAttachmentList(attachMgr,
//                    new AttachmentRequestDTO("CA", "A", caRecord.getAttachGrpFlw(), caRecord.getBusinessUnit()),
//                    request.isPrintRelatedAttachments());
//            sect.setAttachmentNames(list);
//        }

        // Section 3 - "Effectiveness"
        sect = new ProcessRepSectDTO();
        followupData.setSectContent3(sect);
        letterContent = new ArrayList<>();

        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            reportService.createLabelValuePairForReport(letterContent, caRecord, layoutObject, "d7EffectivenessView", followMap, null);
            // custom data
            List<UiElemRecDTO> followCustRec = new ArrayList<>();
            List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "d7EffectivenessView");
            followCustRec.addAll(viewCustRec);
            mergeCustDatatoCustRec(followCustRec, custData);
            List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
            reportService.buildCustFields(caRecord.getBusinessUnit(), followCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
            sect.setCustomData(caCustomData);
        } else {
            reportService.createLableValuePairForReport(letterContent, caRecord, reportLabels, "followup.effectiveness");
        }
        sect.setContents(letterContent);
        //
        sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                new MemoRequestDTO("CA", "A", isNull(caRecord.getEffectMtsn()) ? 0 : caRecord.getEffectMtsn()),
                caRecord.getBusinessUnit(), false).getText()));
        addDescriptionText(sect, sect.getDescriptionText());
        if (!isNull(caRecord.getEffectAttachmentGrp()) && (caRecord.getEffectAttachmentGrp() > 0)) {
            List<String> list = reportService.getAttachmentList(session, attachMgr,
                    new AttachmentRequestDTO("CA", "A", caRecord.getEffectAttachmentGrp(), caRecord.getBusinessUnit()),
                    request.isPrintRelatedAttachments());
            sect.setAttachmentNames(list);
        }

        followupData.setPopupList(this.preparePopupDataSourceForCaProcessReport(
                caRecord,
                request.getCaBusinessUnit(),
                "FollowUp",
                request.isIncludePopUpInformation(),
                caType.getTypeFlwPopup() == EnumTypes.TIP_POPUPS_TYPES.CA_MARINE_LOCATION_POPUP.getValue() ? " " : null
        ));

        response.add(followupData);
    }

    private void fillCaClosure(Session session, List<ProcessReportDTO> response, Correct caRecord,
                               Map<String, String> reportLabels, AttachmentManager attachMgr,
                               CaReportRequestDTO request, List<UiElemRecDTO> custRec,
                               List<CaCustomData> custData) throws IllegalArgumentException, IllegalAccessException,
                                SQLException {
        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject(session, "caClosure", caRecord.getCaType(),
                caRecord.getTypeRev(), caRecord.getBusinessUnit());
        Map<String,String> closeMap = reportService.getLabels(reportLabels, "closure");

        List<CalineCls> caClosure = calineClsDAO.getCaClosureForCa(session, caRecord.getBusinessUnit(),
                caRecord.getCasn());
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        for (CalineCls caLetter : caClosure) {
            ProcessReportDTO letter = new ProcessReportDTO();
            caLetter.setRevisedDate(dateUtils.convertToBuTimeZone(caLetter.getRevisedDate(), buTimeZoneId));
            letter.setLetter(caLetter.getCaLetter());

            List<CaCustomData> custLetterData = custData.stream().filter(cd -> letter.getLetter().equals(cd.getLetter())).collect(
                    Collectors.toList());
            // Section 1  Closure
            ProcessRepSectDTO sect = new ProcessRepSectDTO();
            letter.setSectContent1(sect);
            List<LabelValuePairDTO> letterContent = new ArrayList<>();

            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject, "generalView", closeMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "generalView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "closure");
            }
            sect.setContents(letterContent);
            //
            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A", isNull(caLetter.getClosureMtsn()) ? 0 : caLetter.getClosureMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            addDescriptionText(sect, sect.getDescriptionText());
            if (!isNull(caLetter.getAttachmentGrp()) && (caLetter.getAttachmentGrp() > 0)) {
                List<String> list = reportService.getAttachmentList(session, attachMgr,
                        new AttachmentRequestDTO("CA", "A", caLetter.getAttachmentGrp(), caLetter.getBusinessUnit()),
                        request.isPrintRelatedAttachments());
                sect.setAttachmentNames(list);
            }

            // Section 2
            sect = new ProcessRepSectDTO();
            letter.setSectContent2(sect);
            letterContent = new ArrayList<>();

            if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
                reportService.createLabelValuePairForReport(letterContent, caLetter, layoutObject, "teamRecognitionView", closeMap, null);
                // custom data
                List<UiElemRecDTO> viewCustRec = reportService.getCustomDataFieldsForSect(custRec, layoutObject, "teamRecognitionView");
                mergeCustDatatoCustRec(viewCustRec, custLetterData);
                List<CustomReportFieldDTO> caCustomData = new ArrayList<>();
                reportService.buildCustFields(caRecord.getBusinessUnit(), viewCustRec, caCustomData, attachMgr, "CA", request.isPrintRelatedAttachments());
                sect.setCustomData(caCustomData);
            } else {
                reportService.createLableValuePairForReport(letterContent, caLetter, reportLabels, "closure.team");
            }
            sect.setContents(letterContent);
            //
//            sect.setDescriptionText(StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
//                    new MemoRequestDTO("CA", "A", isNull(caLetter.getClosureMtsn()) ? 0 : caLetter.getClosureMtsn()),
//                    caRecord.getBusinessUnit(), false).getText()));
//            if (!isNull(caLetter.getAttachmentGrp()) && (caLetter.getAttachmentGrp() > 0)) {
//                List<String> list = reportService.getAttachmentList(session, attachMgr,
//                        new AttachmentRequestDTO("CA", "A", caLetter.getAttachmentGrp(), caLetter.getBusinessUnit()),
//                        request.isPrintRelatedAttachments());
//                sect.setAttachmentNames(list);
//            }

            response.add(letter);
        }
    }


    private void fillApprovalData(Session session, CaApprReportDTO response, Correct caRecord, AttachmentManager attachMgr, CaReportRequestDTO request) throws SQLException {
        List<CaAppr> caApprovals = correctiveActionDAO.getCaApprovals(session, caRecord.getCasn(), caRecord.getBusinessUnit());
        String approvalComment = StringHelper.filterMemoTextForPdf(memoService.getMemoText(session,
                new MemoRequestDTO("CA", "A", isNull(caRecord.getApprovalMtsn()) ? 0 : caRecord.getApprovalMtsn()),
                caRecord.getBusinessUnit(), false).getText());
        List<String> attachmentNameList = reportService.getAttachmentList(session, attachMgr,
                new AttachmentRequestDTO("CA", "A", caRecord.getAttachGrpAppr(), caRecord.getBusinessUnit()),
                request.isPrintRelatedAttachments());

        response.setApprovalRows(caApprovals);
        response.setCaApprovalText(approvalComment);
        response.setCaApprovalAttachments(attachmentNameList);
    }

    private List<CaAging> fillActionHistory(Session session, Correct caRecord) {
        return correctiveActionDAO.getCaActionHistoryList(session, caRecord.getCasn(), caRecord.getBusinessUnit());
    }

    private List<CaAging> fillActionHistoryComments(List<CaAging> actionHistoryData){
        List<CaAging> updatedActionHistoryData = new ArrayList<>();
        for(CaAging caAging: actionHistoryData){
            CaAging copiedCaAging = new CaAging();
            BeanUtils.copyProperties(caAging, copiedCaAging);
            if(caAging.getAgingMtsn() != null && caAging.getAgingMtsn() > 0){
                copiedCaAging.setMemoText(
                        StringHelper.filterMemoTextForPdf(memoService.getMemoText(
                                new MemoRequestDTO("CA", "A", caAging.getAgingMtsn()),
                                caAging.getBusinessUnit()).getText())
                );
            }
            updatedActionHistoryData.add(copiedCaAging);
        }
        return updatedActionHistoryData;
    }

    private void fillTaskPlanData(Session session, List<CaTaskPlanReportDTO> response, Correct caRecord,
                                  AttachmentManager attachMgr, CaReportRequestDTO request) throws SQLException {
        List<CaTaskPlan> getCaTaskPlans = caTaskPlanDAO.getCaTaskPlans(caRecord.getBusinessUnit(),
                caRecord.getCasn(), null);
        Collections.sort(getCaTaskPlans, new Comparator() {
            @Override
            public int compare(Object arg0, Object arg1) {
                CaTaskPlan caTaskPlan1 = (CaTaskPlan) arg0;
                CaTaskPlan caTaskPlan2 = (CaTaskPlan) arg1;

                int result = caTaskPlan1.getBusinessUnit().compareTo(caTaskPlan2.getBusinessUnit());
                if (result == 0) {
                    result = Long.compare(caTaskPlan1.getCasn(), caTaskPlan2.getCasn());
                }
                if (result == 0) {
                    result = caTaskPlan1.getTaskSequence().compareTo(caTaskPlan2.getTaskSequence());
                }
                if (result == 0) {
                    result = caTaskPlan1.getCaLetter().compareTo(caTaskPlan2.getCaLetter());
                }
                return result;
            }
        });

        for (CaTaskPlan caTaskPlan : getCaTaskPlans) {
            CaTaskPlanReportDTO row = new CaTaskPlanReportDTO();
            BeanUtils.copyProperties(caTaskPlan, row);
            row.setTaskPlanMemoText(utilService.getMemoTextForReportDTO(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A",
                            isNull(caTaskPlan.getTaskPlanMtsn()) ? 0 : caTaskPlan.getTaskPlanMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            row.setFollowUpMemoText(utilService.getMemoTextForReportDTO(memoService.getMemoText(session,
                    new MemoRequestDTO("CA", "A",
                            isNull(caTaskPlan.getFollowupMtsn()) ? 0 : caTaskPlan.getFollowupMtsn()),
                    caRecord.getBusinessUnit(), false).getText()));
            //attachments
            if (!isNull(caTaskPlan.getAttachGrpTaskPlan()) && (caTaskPlan.getAttachGrpTaskPlan() > 0)) {
                List<String> list = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("CA", "A", caTaskPlan.getAttachGrpTaskPlan(),
                                caTaskPlan.getBusinessUnit()), request.isPrintRelatedAttachments());
                row.setTaskPlanAttachmentNames(list);
            }
            if (!isNull(caTaskPlan.getFollowupMtsn()) && (caTaskPlan.getFollowupMtsn() > 0)) {
                row.setFollowUpAttachmentsNames(
                        reportService.getAttachmentFileNameList(session, caTaskPlan.getFollowupMtsn(),
                                caTaskPlan.getBusinessUnit(), "A", "CA"));
            }
            if (caTaskPlan.getAttachGrpFollowup() > 0) {
                List<String> list = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("CA", "A", caTaskPlan.getAttachGrpFollowup(),
                                caTaskPlan.getBusinessUnit()), request.isPrintRelatedAttachments());
                row.setFollowUpAttachmentsNames(list);
            }
            response.add(row);
        }
    }

    public CaProcessReportListResponseDTO getCaProcessReportList(CaProcessReportRequestDTO request) {
        CaProcessReportListResponseDTO response = new CaProcessReportListResponseDTO();
//        Reverting TEJ-1195 changes for 42834
//        List<String> businessUnitList = new ArrayList<>();
//        businessUnitList.add(request.getBusinessUnit());
        List<String> businessUnitList = new ArrayList<>();
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        List<CaProcessReportFullDTO> caProcessReportList = correctiveActionDAO.getCaProcessReportList(
                request.getCaRptType(), businessUnitList);
        response.setCaProcessReportList(caProcessReportList);
        return response;
    }

    public CaProcessReportUpdateSaveResponseDTO updateSaveCaProcessReportRecord(
            CaProcessReportUpdateSaveRequestDTO request) {
        CaProcessReportUpdateSaveResponseDTO response = new CaProcessReportUpdateSaveResponseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        CaProcessReportFullDTO caProcessReportRecord = correctiveActionDAO.getCaProcessReport(
                request.getCaProcessReportRecord().getCaRptType(), businessUnits);
        CaProcessReport newCaProcessReportRecord = new CaProcessReport();
        if (request.isIsNew()) {
            if (!isNull(caProcessReportRecord)) {
                response.setMessage("DUPLICATE_CA_PROCESS_REPORT");
                return response;
            }
        } else if (!isNull(caProcessReportRecord)) {
            String[] excluded = {"introText", "introTextUpdated", "closeText", "closeTextUpdated", "pageHeaderText",
            "pageHeaderTextUpdated", "pageFooterText", "pageFooterTextUpdated"};
            BeanUtils.copyProperties(caProcessReportRecord, newCaProcessReportRecord, excluded);
        } else {
            response.setMessage("CA_PROCESS_REPORT_NOT_FOUND");
            return response;
        }
        String[] excluded = {"caProcessReportPk", "businessUnit", "introText", "introTextUpdated", "closeText",
        "closeTextUpdated", "pageHeaderText", "pageHeaderTextUpdated", "pageFooterText", "pageFooterTextUpdated"};
        BeanUtils.copyProperties(request.getCaProcessReportRecord(), newCaProcessReportRecord, excluded);
        if (request.isIsNew()) {
            newCaProcessReportRecord.setBusinessUnit(request.getCaProcessReportRecord().getBusinessUnit());
        }
        if (request.getCaProcessReportRecord().isIntroTextUpdated()) {
            newCaProcessReportRecord.setIntroMtsn(memoService.saveMemo("CA", newCaProcessReportRecord.getBusinessUnit(),
                    request.getCaProcessReportRecord().getIntroText(), 0L));
        }
        if (request.getCaProcessReportRecord().isCloseTextUpdated()) {
            newCaProcessReportRecord.setCloseMtsn(memoService.saveMemo("CA", newCaProcessReportRecord.getBusinessUnit(),
                    request.getCaProcessReportRecord().getCloseText(), 0L));
        }
        if (request.getCaProcessReportRecord().isPageHeaderTextUpdated()) {
            newCaProcessReportRecord.setPageHeaderMtsn(
                    memoService.saveMemo("CA", newCaProcessReportRecord.getBusinessUnit(),
                            request.getCaProcessReportRecord().getPageHeaderText(), 0L));
        }
        if (request.getCaProcessReportRecord().isPageFooterTextUpdated()) {
            newCaProcessReportRecord.setPageFooterMtsn(
                    memoService.saveMemo("CA", newCaProcessReportRecord.getBusinessUnit(),
                            request.getCaProcessReportRecord().getPageFooterText(), 0L));
        }
        correctiveActionDAO.updateSaveCaProcessReportRecord(newCaProcessReportRecord, request.isIsNew());
        caProcessReportRecord = correctiveActionDAO.getCaProcessReport(
                request.getCaProcessReportRecord().getCaRptType(), businessUnits);
        response.setCaProcessReportRecord(caProcessReportRecord);
        return response;
    }

    public BaseDTO deleteCaProcessReportRecord(CaProcessReportRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        CaProcessReportFullDTO caProcessReportRecord = correctiveActionDAO.getCaProcessReport(request.getCaRptType(),
                businessUnits);
        if (!isNull(caProcessReportRecord)) {
            deleteCaTypeReportTypeRelRecords(request.getCaRptType(), request.getBusinessUnit());
            correctiveActionDAO.deleteCaProcessReportRecord(caProcessReportRecord.getCaRptType(),
                    caProcessReportRecord.getBusinessUnit());
        } else {
            response.setMessage("CA_PROCESS_REPORT_NOT_FOUND");
        }

        return response;
    }

    public CaLetterListResponseDTO getCaLetterList(CaLetterRequestDTO request) {
        CaLetterListResponseDTO response = new CaLetterListResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        List<CaLetterDTO> caLetterList = correctiveActionDAO.getCaLetterList(request.getConfigName(), businessUnitList);
        response.setCaLetterList(caLetterList);
        return response;
    }

    public CaLetterUpdateSaveResponseDTO updateSaveCaLetterRecord(CaLetterUpdateSaveRequestDTO request) {
        CaLetterUpdateSaveResponseDTO response = new CaLetterUpdateSaveResponseDTO();
        CaLetterDTO caLetterRecord = correctiveActionDAO.getCaLetter(request.getCaLetterRecord().getConfigName(),
                request.getBusinessUnit());
        CaLetter newCaLetterRecord = new CaLetter();
        if (request.isIsNew()) {
            if (!isNull(caLetterRecord)) {
                response.setMessage("DUPLICATE_CA_PROCESS_REPORT");
                return response;
            }
        } else if (!isNull(caLetterRecord)) {
            String[] excluded = {"introText", "introTextUpdated", "closeText", "closeTextUpdated"};
            BeanUtils.copyProperties(caLetterRecord, newCaLetterRecord, excluded);
        } else {
            response.setMessage("CA_PROCESS_REPORT_NOT_FOUND");
            return response;
        }
        String[] excluded = {"caLetterPk", "businessUnit", "introText", "introTextUpdated", "closeText",
                "closeTextUpdated"};
        BeanUtils.copyProperties(request.getCaLetterRecord(), newCaLetterRecord, excluded);
        if (request.isIsNew()) {
            newCaLetterRecord.setBusinessUnit(request.getCaLetterRecord().getBusinessUnit());
        }
        if (request.getCaLetterRecord().isIntroTextUpdated()) {
            newCaLetterRecord.setIntroMtsn(memoService.saveMemo("CA", newCaLetterRecord.getBusinessUnit(),
                    request.getCaLetterRecord().getIntroText(), 0L));
        }
        if (request.getCaLetterRecord().isCloseTextUpdated()) {
            newCaLetterRecord.setCloseMtsn(memoService.saveMemo("CA", newCaLetterRecord.getBusinessUnit(),
                    request.getCaLetterRecord().getCloseText(), 0L));
        }
        correctiveActionDAO.updateSaveCaLetterRecord(newCaLetterRecord, request.isIsNew());
        caLetterRecord = correctiveActionDAO.getCaLetter(request.getCaLetterRecord().getConfigName(), request.getBusinessUnit());
        response.setCaLetterRecord(caLetterRecord);
        return response;
    }

    public BaseDTO deleteCaLetterRecord(CaLetterRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        CaLetterDTO caLetterRecord = correctiveActionDAO.getCaLetter(request.getConfigName(), request.getBusinessUnit());
        if (!isNull(caLetterRecord)) {
            correctiveActionDAO.deleteCaLetterRecord(caLetterRecord.getConfigName(), caLetterRecord.getBusinessUnit());
        } else {
            response.setMessage("CA_PROCESS_REPORT_NOT_FOUND");
        }

        return response;
    }

    public ReportResponseDTO generateParetoReport(
            CaParetoRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        //if(request.getParetoOption().equals("N")){
        String compiledReportFilePath =
         webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "caPareto" + File.separator + "caPareto.jasper";
        response = this.fillParetoCaCount(compiledReportFilePath, request);
        //} else {
        //    String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File
        //    .separator+"reports"+File.separator+"caPareto" + File.separator + "caParetoCount.jasper";
        //    response = this.fillParetoCount(compiledReportFilePath, request);
        //}

        return response;
    }

    public ReportResponseDTO fillParetoCount(String compiledReportFilePath,
                                             CaParetoRequestDTO request) throws IOException, JRException,
                                              IllegalArgumentException, IllegalAccessException, SQLException {
        if (!"causeCode".equals(request.getGroupBy()) && !"caCode".equals(request.getGroupBy())) {
            request.setShowBlank(false);
        }
        //get map of joins and column headers
        Map<String, String> groupMap = setCaParetoGroupBy(request.getGroupBy());
        //set date
        DateFormat dfDb = new SimpleDateFormat("yyyy-MM-dd");
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateRange = df.format(request.getDateCreatedFrom()) + " TO " + df.format(request.getDateCreatedTo());
        request.setDateFrom(dfDb.format(request.getDateCreatedFrom()));
        request.setDateTo(dfDb.format(request.getDateCreatedTo()));

        //get count list
        List<CaParetoCountDTO> caParetoData = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());

        if (!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomerNumber(userInfo.getRestrictCustomer());
        }

        caParetoData = correctiveActionDAO.caParetoCountList(request, groupMap.get("groupTable"),
                groupMap.get("groupDesc"), groupMap.get("joinCa"), groupMap.get("joinGroup"), businessUnits);

        JRBeanCollectionDataSource caParetoGroupDataSource = new JRBeanCollectionDataSource(caParetoData);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "CA Pareto");
        parameters.put("dateRange", dateRange);
        parameters.put("groupByName", groupMap.get("columnHeader2"));

        //setheader names depending on quantity type
        if (request.getParetoOption().equals("Q")) {
            parameters.put("columnHeader1", "Quantity Nonconforming");
        }
        if (request.getParetoOption().equals("D")) {
            parameters.put("columnHeader1", "Defect Quantity");
        }
        if (request.getParetoOption().equals("C")) {
            parameters.put("columnHeader1", "Cost of Quantity");
        }
        parameters.put("columnHeader2", groupMap.get("columnHeader2"));
        parameters.put("columnHeader3", groupMap.get("columnHeader3"));

        long start = System.currentTimeMillis();

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                caParetoGroupDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "CA Pareto.pdf");
        return response;
    }

    public ReportResponseDTO fillParetoCaCount(String compiledReportFilePath,
                                               CaParetoRequestDTO request) throws IOException, JRException,
                                                IllegalArgumentException, IllegalAccessException, SQLException {
        if (!"causeCode".equals(request.getGroupBy()) && !"correctCode".equals(request.getGroupBy())) {
            request.setShowBlank(true);
        }
        //get map of joins and column headers
        Map<String, String> groupMap = setCaParetoGroupBy(request.getGroupBy());
        //set date
        DateFormat dfDb = new SimpleDateFormat("yyyy-MM-dd");
        if (request.getDateCreatedFrom() != null) {
            request.setDateCreatedFrom(DateUtils.truncate(request.getDateCreatedFrom()));
            request.setDateFrom(dfDb.format(request.getDateCreatedFrom()));
        }
        if (request.getDateCreatedTo() != null) {
            request.setDateCreatedTo(DateUtils.getLastTimeOfDate(request.getDateCreatedTo()));
            request.setDateTo(dfDb.format(request.getDateCreatedTo()));
        }

        //NC Pareto Data      
        List<CaParetoDTO> caParetoData = new ArrayList<>();

        fillCaPareto(caParetoData, request, groupMap);
        JRBeanCollectionDataSource caParetoGroupDataSource = new JRBeanCollectionDataSource(caParetoData);

        Map parameters = new HashMap();
        parameters.put("reportHeader", "CA Pareto");
        parameters.put("dateRange", getDateRangeForCaReport(request.getDateCreatedFrom(), request.getDateCreatedTo()));
        parameters.put("groupByName", groupMap.get("columnHeader2"));
        parameters.put("columnHeader1", "CA Count");
        parameters.put("columnHeader2", groupMap.get("columnHeader2"));
        parameters.put("columnHeader3", groupMap.get("columnHeader3"));
        parameters.put("caParetoGroupDataSource", caParetoGroupDataSource);

        long start = System.currentTimeMillis();

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();

        if ("PDF".equals(request.getExportType())) {
            reportService.exportToPdf(jasperPrint, response, "CA Pareto.pdf");
        } else if ("EXCEL".equals(request.getExportType())) {
            reportService.exportToExcel(jasperPrint, response, "CA Pareto.xls");
        }

        return response;
    }

    private void fillCaPareto(List<CaParetoDTO> caParetoGroupDataSource, CaParetoRequestDTO req,
                              Map<String, String> groupMap) {
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> businessUnits = Arrays.asList(req.getBusinessUnit());
        if (!isNull(userInfo.getRestrictCustomer())) {
            req.setCustomerNumber(userInfo.getRestrictCustomer());
        }
        List<CaParetoDTO> groupedList = correctiveActionDAO.caParetoGroupList(req, groupMap.get("groupTable"),
                groupMap.get("groupDesc"), groupMap.get("joinCa"), groupMap.get("joinGroup"), businessUnits, userInfo.isActivateSupplierBySiteCode());
        for (CaParetoDTO listItem : groupedList) {
//           if(req.getReportOption().equals("D")){
//                listItem.setCaParetoList(caParetoCorrectList(req, listItem.getHeaderValue2(), groupMap.get
//                ("groupTable"), groupMap.get("groupDesc"), groupMap.get("joinCa") , groupMap.get("joinGroup")));
//            }
            caParetoGroupDataSource.add(listItem);
        }
    }

//    private List<CaParetoListDTO> caParetoCorrectList(CaParetoRequestDTO req, String group, String groupTable,
//    String groupDesc, String joinCa, String joinGroup ){
//        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
//        List<CaParetoListDTO> response = correctiveActionDAO.caParetoCorrectList(req, group, groupTable, groupDesc,
//        joinCa, joinGroup, businessUnits);
//        for(CaParetoListDTO caList : response){
//            caList.setCaLine(caParetoCaLineList(req, caList.getCasn()));
//        }
//        return response;
//    }

//    private List<CalineD> caParetoCaLineList(CaParetoRequestDTO req, long casn){
//        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
//        List<CalineD> response = correctiveActionDAO.caParetoLineDList(casn, businessUnits);
//        return response;
//    }

    private Map<String, String> setCaParetoGroupBy(String groupBy) {
        Map<String, String> map = new HashMap<>();
        switch (groupBy) {
            case "partNumber":
                map.put("joinCa", "ca.CA_PN");//ca column that is being used for join
                map.put("groupTable", "G_ITEM_MASTER");//Table that is being joined to
                map.put("joinGroup", "PART_NUMBER");//column used to join to ca table
                map.put("groupDesc", "PART_DESC");//description from the joined group
                map.put("columnHeader2", "Part Number");//actual Group by
                map.put("columnHeader3", "Description");
                break;
            case "supplier":
                map.put("joinCa", "ca.CA_SUPPLIER");
                map.put("groupTable", "G_VENDOR");
                map.put("joinGroup", "V_NUMBER");
                map.put("groupDesc", "V_NAME");
                map.put("columnHeader2", "Supplier");
                map.put("columnHeader3", "Description");
                break;
            case "customer":
                map.put("joinCa", "ca.CUSTOMER_NUMBER");
                map.put("groupTable", "G_CUSTOMER");
                map.put("joinGroup", "CUSTOMER_NUMBER");
                map.put("groupDesc", "CUSTOMER_NAME");
                map.put("columnHeader2", "Customer Number");
                map.put("columnHeader3", "Customer Name");
                break;
            case "causeCode":
                map.put("joinCa", "lncaco.CAUSE_CODE");
                map.put("groupTable", "G_CAUSE_CODES");
                map.put("joinGroup", "CAUSE_CODE");
                map.put("groupDesc", "CAUSE_LONG_DESC");
                map.put("columnHeader2", "Cause Code");
                map.put("columnHeader3", "Description");
                break;
            case "correctCode":
                map.put("joinCa", "lncaco.CORRECT_CODE");
                map.put("groupTable", "G_CA_CODE");
                map.put("joinGroup", "CORRECT_CODE");
                map.put("groupDesc", "CORRECT_LONG_DESC");
                map.put("columnHeader2", "Corrective Action Code");
                map.put("columnHeader3", "Description");
                break;
            case "categoryCode":
                map.put("joinCa", "lnd.CA_CATEGORY");
                map.put("groupTable", "CA_CATEGORY");
                map.put("joinGroup", "CA_CATEGORY");
                map.put("groupDesc", "CA_CATEGORY_DESC");
                map.put("columnHeader2", "CA Category Code");
                map.put("columnHeader3", "Description");
                break;
            case "caType":
                map.put("joinCa", "ca.CA_TYPE");
                map.put("groupTable", "CA_TYPE");
                map.put("joinGroup", "TYPE");
                map.put("groupDesc", "TYPE_DESC");
                map.put("columnHeader2", "CA Type");
                map.put("columnHeader3", "Description");
                break;
            case "factoryCode":
                map.put("joinCa", "ca.CA_FACTORY_CODE");
                map.put("groupTable", "G_FACTORY_CODE");
                map.put("joinGroup", "FACTORY_CODE");
                map.put("groupDesc", "FACTORY_DESC");
                map.put("columnHeader2", "Factory Code");
                map.put("columnHeader3", "Description");
                break;
            case "project":
                map.put("joinCa", "ca.CA_PROJECT");
                map.put("groupTable", "G_PROJECT");
                map.put("joinGroup", "PROJECT");
                map.put("groupDesc", "PROJECT_DESC");
                map.put("columnHeader2", "Project");
                map.put("columnHeader3", "Description");
                break;
            case "contract":
                map.put("joinCa", "ca.CA_CONTRACT");
                map.put("groupTable", "G_PROJECT");
                map.put("joinGroup", "CONTRACT");
                map.put("groupDesc", "PROJECT_DESC");
                map.put("columnHeader2", "Contract");
                map.put("columnHeader3", "Description");
                break;
            case "workCenter":
                map.put("joinCa", "ca.WORK_CENTER");
                map.put("groupTable", "G_WORK_CENTER");
                map.put("joinGroup", "WORK_CENTER");
                map.put("groupDesc", "WC_DESC");
                map.put("columnHeader2", "Work Center");
                map.put("columnHeader3", "Description");
                break;
            case "locationCode":
                map.put("joinCa", "ca.CA_LOCATION");
                map.put("groupTable", "G_LOCATION_CODES");
                map.put("joinGroup", "LOCATE_CODE");
                map.put("groupDesc", "LOCATE_CODE_DESC");
                map.put("columnHeader2", "Location Code");
                map.put("columnHeader3", "Description");
                break;
            default:
                break;
        }

        return map;
    }

    public ReportResponseDTO generateLateLetterReport(
            CaLateLetterRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath;
        if (!request.isIncludeImage() || userInfo.getReportHeaderImage() == null) {
            compiledReportFilePath =
            webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
             "caLateLetter" + File.separator + "caLateLetter.jasper";
        } else {
            compiledReportFilePath =
            webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
             "caLateLetter" + File.separator + "caLateLetterWithImage.jasper";
        }
        response = this.fillLateLetter(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillLateLetter(String compiledReportFilePath,
                                            CaLateLetterRequestDTO request) throws Exception {
        CaLetterDTO caLetter = correctiveActionDAO.getCaLetter(request.isActionLetter() ? "LTACTION" : "LTRESPONSE",
                request.getBusinessUnit());

        if (caLetter == null) {
            ReportResponseDTO response = new ReportResponseDTO();
            response.setMessage("UNSET_CA_LETTER");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

//        businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<Correct> correctData = correctiveActionDAO.getCaLateLetter(request, request.getBusinessUnit(), activeBySiteCode);
        timeZoneConvertService.convertTimeZoneForCorrect(correctData);
        List<Correct> correctFilteredList = filterCaRecordsListByReportType(
                request.isActionLetter() ? "LTACTION" : "LTRESPONSE", correctData);
        JRBeanCollectionDataSource caLateLetterDataSource = new JRBeanCollectionDataSource(correctFilteredList);

        Map parameters = new HashMap();
        byte dearr[] = userInfo.getReportHeaderImage();
        if (request.isIncludeImage() && dearr != null) {
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("M/d/yyyy");

        parameters.put("date", simpleDateFormat.format(new Date()));
        parameters.put("addressLine1", caLetter.getAddressLine1());
        parameters.put("addressLine2", caLetter.getAddressLine2());
        parameters.put("addressLine3", caLetter.getAddressLine3());
        parameters.put("attention", caLetter.getAttention());
        parameters.put("subjectLine", caLetter.getSubjectLine());
        parameters.put("salutation", caLetter.getSalutation());
        parameters.put("introMemoText", fillMemoTextForCaLateLetterReport(getCaLetterMemo(caLetter.getIntroMtsn(), caLetter.getBusinessUnit())));
        parameters.put("columnHeader1", "CA Number");
        parameters.put("columnHeader2", "CA Summary");
        parameters.put("columnHeader3", "Date Created");
        parameters.put("columnHeader4", "Due Date");
        parameters.put("columnHeader5", "NC Number");
        parameters.put("closeMemoText", fillMemoTextForCaLateLetterReport(getCaLetterMemo(caLetter.getCloseMtsn(), caLetter.getBusinessUnit())));
        parameters.put("compClose", caLetter.getCompClose());
        parameters.put("author", caLetter.getAuthor());
        parameters.put("authTitle", caLetter.getAuthTitle());
        parameters.put("caLateLetterDataSource", caLateLetterDataSource);

        long start = System.currentTimeMillis();

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();

        if ("PDF".equals(request.getExportType())) {
            reportService.exportToPdf(jasperPrint, response, "CA Late Letter.pdf");
        } else if ("EXCEL".equals(request.getExportType())) {
            reportService.exportToExcel(jasperPrint, response, "CA Late Letter.xls");
        }

        return response;
    }

    private List<Correct> filterCaRecordsListByReportType(String reportType,
                                                          List<Correct> allCaList) throws SQLException {
        List<Correct> filteredList = new ArrayList<>();
        Date today = dateUtils.getCurrentUTCDate();
        if ("LTACTION".equals(reportType)) {
            for (Correct record : allCaList) {
                if ("WFL".equals(record.getCaStatus()) && !isNull(
                        record.getCaFlwActionDue()) && record.getCaFlwActionDue().before(today)) {
                    filteredList.add(record);
                }
            }
        } else {
            for (Correct record : allCaList) {
                if ("WCA".equals(record.getCaStatus()) && !isNull(record.getCaDateReq()) && ((!isNull(
                        record.getCaExtension()) && record.getCaDateReq().before(
                        today) && record.getCaExtension().before(today)) || (isNull(
                        record.getCaExtension()) && record.getCaDateReq().before(today)))) {
                    filteredList.add(record);
                }
            }
        }
        return filteredList;
    }

    public ReportResponseDTO generateAgingReport(
            CaAgingReportRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath;
        if ("beforeStat".equals(request.getGroupBy())) {
            compiledReportFilePath =
                    webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "caAging" + File.separator + "caAgingNoGroupHeader.jasper";
        } else {
            compiledReportFilePath =
 webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "caAging" + File.separator + "caAging.jasper";
        }
        response = this.fillAging(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillAging(String compiledReportFilePath,
                                       CaAgingReportRequestDTO request) throws IOException, JRException,
            IllegalArgumentException, IllegalAccessException, SQLException {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());

        Map<String, String> groupByMap = getCaAgingGroupBy(request.getGroupBy());

        businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        if (!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomerNumber(userInfo.getRestrictCustomer());
        }

        if (request.getDateOfActionFrom() != null) {
            request.setDateOfActionFrom(DateUtils.truncate(request.getDateOfActionFrom()));
        }
        if (request.getDateOfActionTo() != null) {
            request.setDateOfActionTo(DateUtils.getLastTimeOfDate(request.getDateOfActionTo()));
        }
        List<CaAgingGroupDTO> agingGroupData = correctiveActionDAO.getCaAging(request, businessUnits, groupByMap, userInfo.isActivateSupplierBySiteCode());
        JRBeanCollectionDataSource caAgingGroupDataSource = new JRBeanCollectionDataSource(agingGroupData);

        Map parameters = new HashMap();

        parameters.put("date", dateUtils.getCurrentUTCDate().toString());
        parameters.put("dateRange", getDateRangeForCaReport(request.getDateOfActionFrom(), request.getDateOfActionTo()));
        parameters.put("groupByName", groupByMap.get("groupHeader"));
        parameters.put("reportHeader", "CA Aging");
        parameters.put("advisoryNote", "Note: Average Days Delay is Calculated Based on an 8 hr Day");
        parameters.put("caAgingGroupDataSource", caAgingGroupDataSource);
        if (request.isShowSqlQueryOnReport()) {
            parameters.put("query", correctiveActionDAO.getCaAgingSqlString(groupByMap, request, userInfo.isActivateSupplierBySiteCode()));
        }

        long start = System.currentTimeMillis();

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if ("PDF".equals(request.getExportType())) {
            reportService.exportToPdf(jasperPrint, response, "CA Aging.pdf");
        } else {
            reportService.exportToExcel(jasperPrint, response, "CA Aging.pdf");
        }

        return response;
    }

    private Map<String, String> getCaAgingGroupBy(String groupBy) {
        Map<String, String> map = new HashMap<>();
        switch (groupBy) {
            case "caDeptResp":
                map.put("joinCa", "ca.CA_DEPT_RESP");
                map.put("groupTable", "G_DEPARTMENTS");
                map.put("joinGroup", "DEPT_NUMBER");
                map.put("groupDesc", "DEPT_NAME");
                map.put("groupHeader", "Department Number");
                break;
            case "factoryCode":
                map.put("joinCa", "ca.CA_FACTORY_CODE");
                map.put("groupTable", "G_FACTORY_CODE");
                map.put("joinGroup", "FACTORY_CODE");
                map.put("groupDesc", "FACTORY_DESC");
                map.put("groupHeader", "Factory Code");
                break;
            case "caType":
                map.put("joinCa", "ca.CA_TYPE");
                map.put("groupTable", null);
                map.put("joinGroup", null);
                map.put("groupDesc", null);
                map.put("groupHeader", "CA Type");
                break;
            case "actionDate":
                map.put("joinCa", "aging.ACTION_DATE");
                map.put("groupTable", null);
                map.put("joinGroup", null);
                map.put("groupDesc", null);
                map.put("groupHeader", "Date of Action");
                break;
            case "beforeStat":
                map.put("joinCa", "aging.BEFORE_STAT");
                map.put("groupTable", null);
                map.put("joinGroup", null);
                map.put("groupDesc", null);
                map.put("groupHeader", "Before Status");
                break;
            default:
                break;
        }

        return map;
    }

    public ReportResponseDTO generateListingReport(
            CaListingReportRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath;
        compiledReportFilePath =
         webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "caListing" + File.separator + "caListing.jasper";
        response = this.fillListing(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillListing(String compiledReportFilePath,
                                         CaListingReportRequestDTO request) throws IOException, JRException,
            IllegalArgumentException, IllegalAccessException, SQLException {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());

        businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        if (request.getCaDateCreatFrom() != null) {
            request.setCaDateCreatFrom(DateUtils.truncate(request.getCaDateCreatFrom()));
        }
        if (request.getCaDateCreatTo() != null) {
            request.setCaDateCreatTo(DateUtils.getLastTimeOfDate(request.getCaDateCreatTo()));
        }
        List<CaListingCaTypeDTO> listingData = correctiveActionDAO.getCaListing(request, businessUnits, userInfo.isActivateSupplierBySiteCode());
        JRBeanCollectionDataSource caListingGroupDataSource = new JRBeanCollectionDataSource(listingData);

        Map parameters = new HashMap();

        parameters.put("date", dateUtils.getCurrentUTCDate().toString());
        parameters.put("dateRange", getDateRangeForCaReport(request.getCaDateCreatFrom(), request.getCaDateCreatTo()));
        parameters.put("reportHeader", "CA Listing");
        parameters.put("caListingDataSource", caListingGroupDataSource);
        if (!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomerNumber(userInfo.getRestrictCustomer());
        }
        if (request.isShowSqlQueryOnReport()) {
            String queryString = correctiveActionDAO.getCaListingSql(request, userInfo.isActivateSupplierBySiteCode());
            parameters.put("query", queryString);
        }
        long start = System.currentTimeMillis();

        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if ("PDF".equals(request.getExportType())) {
            reportService.exportToPdf(jasperPrint, response, "CA Listing.pdf");
        } else if ("EXCEL".equals(request.getExportType())) {
            reportService.exportToExcel(jasperPrint, response, "CA Listing.pdf");
        }

        return response;
    }

    public CaProcessReportSetupResponse getCaProcessReportSetup(CaProcessReportSetupRequest req) {
        CaProcessReportSetupResponse response = new CaProcessReportSetupResponse();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        Long relationCount = caTypeDAO.getDistinctReportRelation(req.getCaList(), businessUnits);
        if (relationCount == 1) {
            List<CaTypeRptTypeRel> rptRelation = caTypeDAO.getCaReportTypeList(businessUnits, req.getCaList());
            for (CaTypeRptTypeRel temp : rptRelation) {
                response.addReportTypeList(temp.getCaRptType());
            }
        } else {
            List<CaProcessReportFullDTO> rpts = correctiveActionDAO.getCaProcessReportList(null, businessUnits);
            for (CaProcessReportFullDTO temp : rpts) {
                response.addReportTypeList(temp.getCaRptType());
            }
        }
        return response;
    }

    public ReportResponseDTO generateCaToChRelationReport(
            CAToCHRelationRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
                webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
         "caToChRelation" + File.separator + "caToChRelation.jasper";
        response = this.fillCaToChRelationReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillCaToChRelationReport(String compiledReportFilePath,
                                                      CAToCHRelationRequestDTO request) throws Exception {
        List<String> caTypes = getCaTypeStringListByBU(request.getBusinessUnit());
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<CaToChRelationDTO> caToChRelationDto = correctiveActionDAO.caToChRelationList(request, caTypes, activeBySiteCode);

        JRBeanCollectionDataSource caToChRelationDataSource = new JRBeanCollectionDataSource(caToChRelationDto);
        String sqlString = correctiveActionDAO.getCaToChRelationListSql(request, activeBySiteCode);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "CA to CH Relation");
        if (request.isShowSqlQuery()) {
            parameters.put("sqlString", sqlString);
        }
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                caToChRelationDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if (request.getIsReportTypePDF()) {
            reportService.exportToPdf(jasperPrint, response, "CA to CH Relation.pdf");
        } else {
            reportService.exportToExcel(jasperPrint, response, "CA to CH Relation.pdf");
        }
        return response;
    }

    public ReportResponseDTO generateCaToNcRelationReport(CAToNCRelationRequestDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
         webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
         "caToNcRelation" + File.separator + "caToNcRelation.jasper";
        response = this.fillCaToNcRelationReport(compiledReportFilePath, request);
        return response;
    }


    public ReportResponseDTO fillCaToNcRelationReport(String compiledReportFilePath,
                                                      CAToNCRelationRequestDTO request) throws JRException,
            IllegalArgumentException {
        List<String> caTypes = getCaTypeStringListByBU(request.getBusinessUnit());
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        ArrayList<CAtoNCRelationDTO> caToNcRelation = new ArrayList<>();
        caToNcRelation.addAll(correctiveActionDAO.cAtoNCRelationList(request, caTypes, activeBySiteCode));
        JRBeanCollectionDataSource caDailyNctivityDataSource = new JRBeanCollectionDataSource(caToNcRelation);
        String sqlString = correctiveActionDAO.getCaToNcRelationListSql(request, activeBySiteCode);

        Map parameters = new HashMap();
        parameters.put("reportHeader", "CA to NC Relation");
        if (request.isShowSqlQuery()) {
            parameters.put("sqlString", sqlString);
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                caDailyNctivityDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if (request.isIsReportTypePDF()) {
            reportService.exportToPdf(jasperPrint, response, "CA to NC Relation.pdf");
        } else {
            reportService.exportToExcel(jasperPrint, response, "CA to NC Relation.xls");
        }
        return response;
    }

    public ReportResponseDTO generateCaHistoryReport(CaHistoryReportRequestDTO request) throws JRException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "caHistory" + File.separator + "caHistory.jasper";
        response = this.fillCaHistoryReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillCaHistoryReport(String compiledReportFilePath,
                                                 CaHistoryReportRequestDTO request) throws JRException,
 IllegalArgumentException {
        ArrayList<CaHistoryReportPrintDTO> caHistoryList = new ArrayList<>();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        caHistoryList.addAll(
                correctiveActionDAO.caHistoryListForReport(request, userInfo.getLoginId(), userInfo.getBusinessUnit(),
                        businessUnits, userInfo.isActivateSupplierBySiteCode()));
        JRBeanCollectionDataSource caHistoryDataSource = new JRBeanCollectionDataSource(caHistoryList);
        String sqlString = correctiveActionDAO.getCaHistoryReportSql(request, userInfo.getLoginId(),
                userInfo.getBusinessUnit(), userInfo.isActivateSupplierBySiteCode());
        Map parameters = new HashMap();
        parameters.put("reportHeader", "CA History");
        parameters.put("groupBy", request.getGroupBy());
        parameters.put("dateRange", getDateRangeForCaReport(request.getDateCreatedFrom(), request.getDateCreatedTo()));
        if ("caPn".equals(request.getGroupBy())) {
            parameters.put("groupByName", "Part Number");
        } else if ("caSupplier".equals(request.getGroupBy())) {
            parameters.put("groupByName", "Supplier");
        }
        if (request.isShowSqlQuery()) {
            parameters.put("sqlString", sqlString);
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, caHistoryDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if (request.isIsReportTypePDF()) {
            reportService.exportToPdf(jasperPrint, response, "CA History.pdf");
        } else {
            reportService.exportToExcel(jasperPrint, response, "CA History.xls");
        }
        return response;
    }

    public ReportResponseDTO fillCaToAmRelationReport(String compiledReportFilePath,
                                                      CAToAMRelationRequestDTO request) throws Exception {
        List<String> caTypes = getCaTypeStringListByBU(request.getBusinessUnit());
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        List<CaToAmRelationDTO> caToAmRelationDto = correctiveActionDAO.caToAmRelationList(request, caTypes, activeBySiteCode);

        JRBeanCollectionDataSource ncDailyActivityDataSource = new JRBeanCollectionDataSource(caToAmRelationDto);
        String sqlString = correctiveActionDAO.getCaToAmRelationListSql(request, activeBySiteCode);
        Map parameters = new HashMap();
        parameters.put("reportHeader", "CA to AM Relation");
        if (request.isShowSqlQuery()) {
            parameters.put("sqlString", sqlString);
        }
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                ncDailyActivityDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();

        if (request.isIsReportTypePDF()) {
            reportService.exportToPdf(jasperPrint, response, "CA to AM Relation.pdf");
        } else {
            reportService.exportToExcel(jasperPrint, response, "CA to AM Relation.pdf");
        }
//        reportService.exportToExcel(jasperPrint, response, "NC to CH Relation.pdf");  //For Excel

        return response;
    }

    public ReportResponseDTO generateCaToAmRelationReport(
            CAToAMRelationRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
         webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "caToAm" + File.separator + "caToAm.jasper";
        response = this.fillCaToAmRelationReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO generateCaResponsePendingReport(CAResponsePendingRequestDTO request) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
         webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
        "caResponsePending" + File.separator + "caResponsePending.jasper";
        response = this.fillCaResponsePendingReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillCaResponsePendingReport(String compiledReportFilePath,
                                                         CAResponsePendingRequestDTO request) throws Exception {
        ArrayList<CaResponsePendingResponseDTO> caResponsePendingReport = new ArrayList<>();
        if (request.getDateCreatedFrom() != null) {
            request.setDateCreatedFrom(DateUtils.truncate(request.getDateCreatedFrom()));
        }
        if (request.getDateCreatedTo() != null) {
            request.setDateCreatedTo(DateUtils.getLastTimeOfDate(request.getDateCreatedTo()));
        }
        boolean activeBySiteCode = userInfo != null && userInfo.isActivateSupplierBySiteCode();
        caResponsePendingReport.addAll(correctiveActionDAO.getCaResponsePending(request, activeBySiteCode));
        JRBeanCollectionDataSource caResponsePendingDataSource = new JRBeanCollectionDataSource(
                caResponsePendingReport);

        Map parameters = new HashMap();
        parameters.put("dateRange", getDateRangeForCaReport(request.getDateCreatedFrom(), request.getDateCreatedTo()));
        parameters.put("caResponsePendingDataSource", caResponsePendingDataSource);
        parameters.put("reportHeader",
                "CA " + (request.isReportOptionResponse() ? "" : "Overdue ") + "Response Pending");
        if (request.isShowSqlQuery()) {
            String sqlString = correctiveActionDAO.getCaResponsePendingSql(request, activeBySiteCode);
            sqlString += "\n";
            parameters.put("sqlString", sqlString);
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if (request.isIsReportTypePDF()) {
            reportService.exportToPdf(jasperPrint, response, "CA_Response_Pending.pdf");
        } else {
            reportService.exportToExcel(jasperPrint, response, "CA_Response_Pending.xls");
        }
        return response;
    }

    private List<String> getCaTypeStringListByBU(String businessUnit) {
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        List<CaType> caTypeList = caTypeDAO.getCaTypeList("", businessUnits, false, null);
        List<String> caTypeStringList = new ArrayList<>();

        for (CaType caType : caTypeList) {
            caTypeStringList.add(caType.getType());
        }
        return caTypeStringList;
    }

    public CaTypesForReportResponseDTO getCaTypesForReport(BaseRequestDTO request) {
        CaTypesForReportResponseDTO response = new CaTypesForReportResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<String> viewAllowedTypeList = utilService.getViewAllowedTypeList("CATypesView");
        List<CaType> activeCaTypeRecords = new ArrayList<>();

        if (utilService.isSupplierRestricted()) {
            activeCaTypeRecords = caTypeDAO.getCaTypeList(null, businessUnitList, false, viewAllowedTypeList);
        } else {
            activeCaTypeRecords = caTypeDAO.getCaTypeList(null, businessUnitList, false);
        }
        List<String> activeCaTypes = activeCaTypeRecords.stream().map(CaType::getType).distinct().sorted().collect(
                Collectors.toList());
        response.setActiveCaTypes(activeCaTypes);
        List<CaTypeHist> allCaTypeRecords = new ArrayList<>();
        if(utilService.isSupplierRestricted()) {
            allCaTypeRecords = caTypeDAO.getCaTypeHistList(null, businessUnitList, false, viewAllowedTypeList);
        } else {
            allCaTypeRecords = caTypeDAO.getCaTypeHistList(null, businessUnitList, false);
        }
        List<String> allCaTypes = allCaTypeRecords.stream().map(CaTypeHist::getType).distinct().sorted().collect(
                Collectors.toList());
        response.setAllCaTypes(allCaTypes);
        return response;
    }

    public ReportResponseDTO generateCaActionPendingReport(
            CaReportsActionPendingRequestDTO request) throws JRException, IllegalArgumentException, SQLException {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath =
webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
         "caActionPending" + File.separator + "caActionPending.jasper";
        response = this.fillCaActionPendingReport(compiledReportFilePath, request);
        return response;
    }

    public ReportResponseDTO fillCaActionPendingReport(String compiledReportFilePath,
                                                       CaReportsActionPendingRequestDTO request) throws JRException,
                                                        IllegalArgumentException, SQLException {
        ArrayList<CaActionPendingReportPrintDTO> caActionPendingList = new ArrayList<>();
        //List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        caActionPendingList.addAll(correctiveActionDAO.getCaActionPendingListForReport(request, userInfo.getLoginId(),
                userInfo.getBusinessUnit(), userInfo.isActivateSupplierBySiteCode()));
        JRBeanCollectionDataSource caActionPendingReportDataSource = new JRBeanCollectionDataSource(
                caActionPendingList);
        String sqlString = correctiveActionDAO.generateSqlForCaActionPending(request, userInfo.getLoginId(),
                userInfo.getBusinessUnit(), userInfo.isActivateSupplierBySiteCode());
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String dateTo = df.format(request.getDateCreatedTo());
        String dateFrom = df.format(request.getDateCreatedFrom());
        String dateRange = dateFrom + " TO " + dateTo;
        Map parameters = new HashMap();
        if ("L".equals(request.getReportOption())) {
            parameters.put("reportHeader", "Late Corrective Actions Pending");
        } else {
            parameters.put("reportHeader", "Corrective Actions Pending");
        }
        parameters.put("dateRange", dateRange);
        if ("T".equals(request.getShowSqlQuery())) {
            parameters.put("sqlString", sqlString);
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                caActionPendingReportDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        if (request.isIsReportTypePDF()) {
            reportService.exportToPdf(jasperPrint, response, "CA Action Pending.pdf");
        } else {
            reportService.exportToExcel(jasperPrint, response, "CA Action Pending.xls");
        }
        return response;
    }

    private String getCurrentLocalDateTimeStamp() throws SQLException {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
    }

    private MemoResponseDTO getCaLetterMemo(Long mtsn, String businessUnit) {
        return memoService.getMemoText(new MemoRequestDTO("CA", "A", isNull(mtsn) ? 0 : mtsn), businessUnit);
    }

    private JRBeanCollectionDataSource fillMemoTextForCaLateLetterReport(MemoResponseDTO memo) throws Exception {
        JRBeanCollectionDataSource response = null;
        String memoHtml = StringHelper.filterMemoTextForPdf(memo.getMemoHtml());
        memo.setMemoHtml(memoHtml);
        List<MemoTextForReportDTO> memoTextForReportDtoData = utilService.getMemoTextForReportDTO(memo.getMemoHtml());
        if(!memoTextForReportDtoData.isEmpty()){
            response = new JRBeanCollectionDataSource(memoTextForReportDtoData);
        }
        return response;
    }

    private String getDateRangeForCaReport(Date fromDate, Date toDate) {
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("MM/dd/yyyy");
        String fromDateString = fromDate != null ? simpleDateFormat.format(fromDate) : "";
        String toDateString = toDate != null ? simpleDateFormat.format(toDate) : "";
        String dateRangeString = "";
        if (StringHelper.isNullorEmpty(toDateString) && !StringHelper.isNullorEmpty(fromDateString)) {
            dateRangeString = "From " + fromDateString;
        } else {
            dateRangeString = fromDateString + " To " + toDateString;
        }
        return dateRangeString;
    }

    public void deleteCaTypeReportTypeRelRecords(String caRptType, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(businessUnit);
        caTypeDAO.deleteCaTypeRelations(businessUnitList, caRptType, "caRptType", CaTypeRptTypeRel.class);
    }

    private List<PopupReportDTO> preparePopupDataSourceForCaProcessReport(Correct caRecord, String requestBu, String tabName, boolean includePopUpInformation, String letter) {
        List<PopupReportDTO> tabPopupDataList = null;
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(requestBu);
        CaType caType = caTypeDAO.getCaType(caRecord.getCaType(), caRecord.getTypeRev(), businessUnitList);

        if(includePopUpInformation && "T".equalsIgnoreCase(caType.getAllowPopupPrinting())) {
            // if a popup needs to be printed even if it is not selected in CA Type>Popup Details,
            // add the popup id in popupIdList
            if("Identification".equalsIgnoreCase(tabName) && caType.getTypeIdnPopup() != 0 && "T".equalsIgnoreCase(caType.getPrintIdnPopup())) {
                List<Long> popupIdList = List.of(caType.getTypeIdnPopup());
                tabPopupDataList = this.preparePopupDataSourceForCaProcessReportByIdList(popupIdList, caRecord.getCasn(), null, caRecord.getBusinessUnit());
            } else if("Discrepancy".equalsIgnoreCase(tabName) && !isNull(caType.getTypeDisPopup()) && "T".equalsIgnoreCase(caType.getPrintDisPopup())) {
                List<Long> popupIdList = List.of(caType.getTypeDisPopup());
                tabPopupDataList = this.preparePopupDataSourceForCaProcessReportByIdList(popupIdList, caRecord.getCasn(), letter, caRecord.getBusinessUnit());
            } else if("CauseCorrectiveAction".equalsIgnoreCase(tabName) && !isNull(caType.getTypeCaPopup()) && "T".equalsIgnoreCase(caType.getPrintCaPopup())) {
                List<Long> popupIdList = List.of(caType.getTypeCaPopup());
                tabPopupDataList = this.preparePopupDataSourceForCaProcessReportByIdList(popupIdList, caRecord.getCasn(), letter, caRecord.getBusinessUnit());
            } else if("FollowUp".equalsIgnoreCase(tabName) && !isNull(caType.getTypeFlwPopup()) && "T".equalsIgnoreCase(caType.getPrintFlwPopup())) {
                List<Long> popupIdList = List.of(caType.getTypeFlwPopup());
                tabPopupDataList = this.preparePopupDataSourceForCaProcessReportByIdList(popupIdList, caRecord.getCasn(), letter, caRecord.getBusinessUnit());
            }
        }

        return tabPopupDataList;
    }

    private List<PopupReportDTO> preparePopupDataSourceForCaProcessReportByIdList(List<Long> popupIdList, long caSn, String letter, String businessUnit) {
        List<PopupReportDTO> tabPopupDataList = new ArrayList<>();
        for(Long popupId: popupIdList) {
            List<PopupReportData> popupReportDTOList = new ArrayList<>();
            TipPopupRequestDTO popupRequestDTO = new TipPopupRequestDTO(popupId, caSn, letter, true, businessUnit);
            if (popupId == EnumTypes.TIP_POPUPS_TYPES.SUPPLIER_RECOVERY_POPUP.getValue() || popupId == EnumTypes.TIP_POPUPS_TYPES.CA_6M_POPUP.getValue() ||
                popupId == EnumTypes.TIP_POPUPS_TYPES.CA_FIVE_WHY_POPUP.getValue()) {
                /*Jim Comment in 2324829 - Please fix the code, so it skips over the Supplier Recovery popup and create a
                 separate ticket requesting the pop-up report design.
                 Same for CA 6M popup
                 5 why popup is handling separately
                 */
                continue;
            }
            TipPopupRequestResponseDTO popupResponseDTO = commonCodeMaintService.getTipPopupData(popupRequestDTO);

            if(popupId.equals(EnumTypes.TIP_POPUPS_TYPES.CA_CONCLUSION_POPUP.getValue())) {
                popupReportDTOList = this.prepareCaConclusionPopupForReport(popupResponseDTO.getCaConclusionPopupList());
            } else if(popupId.equals(EnumTypes.TIP_POPUPS_TYPES.CA_GENERIC_POPUP_2.getValue())) {
                popupReportDTOList = this.prepareCaGenericPop2ForReport(popupResponseDTO.getCaGenericPop2List());
            } else if(popupId.equals(EnumTypes.TIP_POPUPS_TYPES.CA_DISCREPANCY_POPUP_1.getValue())) {
                popupReportDTOList = this.prepareCaGenericPopup1ForReport(popupResponseDTO.getCaGenericPop1List());
            } else if(popupId.equals(EnumTypes.TIP_POPUPS_TYPES.CA_MARINE_LOCATION_POPUP.getValue())) {
                updateReportDateAndRadioFields(popupResponseDTO.getCaMarineLocationPopupList());
                popupReportDTOList = this.prepareCaMarineLocationPopupForReport(popupResponseDTO.getCaMarineLocationPopupList());
            } else if(popupId.equals(EnumTypes.TIP_POPUPS_TYPES.CA_ENVIRONMENTAL_POPUP.getValue())) {
                popupReportDTOList = this.prepareCaEnvironmentalPopupForReport(popupResponseDTO.getCaEnvironmentPopupList(), popupResponseDTO.getCaEnvironmentWitnessList());
            }

            if(!ListUtils.isListNullOrEmpty(popupReportDTOList)) {
                tabPopupDataList.add(new PopupReportDTO(popupId, popupReportDTOList));
            }
        }
        return tabPopupDataList;
    }

    private List<PopupReportData> prepareCaConclusionPopupForReport(List<CaConclusionPopup> caConclusionPopupList) {
        List<PopupReportData> popupReportDTOList = new ArrayList<>();
        if(!ListUtils.isListNullOrEmpty(caConclusionPopupList)) {
            for (CaConclusionPopup caConclusionPopup : caConclusionPopupList) {
                CaConclusionPopupReportDTO reportDTO = new CaConclusionPopupReportDTO();
                PropertyHelper.copyProperties(caConclusionPopup, reportDTO);

                if(!isNull(caConclusionPopup.getCommentsMtsn())) {
                    reportDTO.setCommentsText(reportService.getPrintableTextFromMtsn("CA", caConclusionPopup.getBusinessUnit(), caConclusionPopup.getCommentsMtsn()));
                }
                Date dateModified = dateUtils.convertToBuTimeZone(caConclusionPopup.getDateModified(), timeZoneConvertService.getBusinessUnitTimeZoneID());
                reportDTO.setDateModified(new SimpleDateFormat("MM/dd/yyyy hh:mm:ss aa").format(dateModified));

                popupReportDTOList.add(reportDTO);
            }
        }
        return popupReportDTOList;
    }

    private List<PopupReportData> prepareCaGenericPop2ForReport(List<CaGenericPop2> caGenericPop2List) {
        List<PopupReportData> popupReportDTOList = new ArrayList<>();
        if(!ListUtils.isListNullOrEmpty(caGenericPop2List)) {
            for(CaGenericPop2 caGenericPop2 : caGenericPop2List) {
                CaGenericPop2ReportDTO caGenericPop2ReportDTO = new CaGenericPop2ReportDTO(caGenericPop2);
                popupReportDTOList.add(caGenericPop2ReportDTO);
            }
        }
        return popupReportDTOList;
    }

    private List<PopupReportData> prepareCaGenericPopup1ForReport(List<CaGenericPop1> caGenericPop1List) {
        List<PopupReportData> popupReportDTOList = new ArrayList<>();
        if(!ListUtils.isListNullOrEmpty(caGenericPop1List)) {
            for (CaGenericPop1 caGenericPop1 : caGenericPop1List) {
                CaGenericPop1ReportDTO reportDTO = new CaGenericPop1ReportDTO();
                PropertyHelper.copyProperties(caGenericPop1, reportDTO);

                if(!isNull(caGenericPop1.getCharasticMtsn())) {
                    reportDTO.setCharasticText(reportService.getPrintableTextFromMtsn("CA", caGenericPop1.getBusinessUnit(), caGenericPop1.getCharasticMtsn()));
                }
                if(!isNull(caGenericPop1.getExtentMtsn())) {
                    reportDTO.setExtentText(reportService.getPrintableTextFromMtsn("CA", caGenericPop1.getBusinessUnit(), caGenericPop1.getExtentMtsn()));
                }
                if(!isNull(caGenericPop1.getDateDiscovered())) {
                    Date dateModified = dateUtils.convertToBuTimeZone(caGenericPop1.getDateDiscovered(), timeZoneConvertService.getBusinessUnitTimeZoneID());
                    reportDTO.setDateDiscovered(new SimpleDateFormat("MM/dd/yyyy").format(dateModified));
                }

                popupReportDTOList.add(reportDTO);
            }
        } else {
            popupReportDTOList.add(new CaGenericPop1ReportDTO()); // to print empty popup
        }
        return popupReportDTOList;
    }

    private List<PopupReportData> prepareCaMarineLocationPopupForReport(List<CaMarineLocationPopup> caMarineLocationPopupList) {
        List<PopupReportData> popupReportDTOList = new ArrayList<>();
        if(!ListUtils.isListNullOrEmpty(caMarineLocationPopupList)) {
            for(CaMarineLocationPopup caMarineLocationPopup : caMarineLocationPopupList) {
                CaMarineLocationPopupReportDTO caMarineLocationPopupReportDTO = new CaMarineLocationPopupReportDTO();
                BeanUtils.copyProperties(caMarineLocationPopup, caMarineLocationPopupReportDTO);
                popupReportDTOList.add(caMarineLocationPopupReportDTO);
            }
        }
        return popupReportDTOList;
    }

    public void updateReportDateAndRadioFields(List<CaMarineLocationPopup> caMarineLocationPopupList) {
        HashMap<String, String> propertyMap = buildPropertyMap();
        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        for (CaMarineLocationPopup caMarineLocationPopup: caMarineLocationPopupList) {
            caMarineLocationPopup.setAftForwardFrameValForReport(propertyMap.get(caMarineLocationPopup.getAftForwardFrame()));
            caMarineLocationPopup.setAboveBelowDeckLevelValForReport(propertyMap.get(caMarineLocationPopup.getAboveBelowDeckLevel()));
            caMarineLocationPopup.setPortCentStarbFrameValForReport(propertyMap.get(caMarineLocationPopup.getPortCentStarbFrame()));
            caMarineLocationPopup.setDateModifiedForReport(formatDateToStringWithoutTime(dateUtils.convertToBuTimeZone(caMarineLocationPopup.getDateModified(), buTimeZoneId)));
        }
    }

    private List<PopupReportData> prepareCaEnvironmentalPopupForReport(List<CaEnvironmentPopup> caEnvironmentPopupList, List<CaEnvironmentWitness> caEnvironmentWitnessList) {
        List<PopupReportData> popupReportDTOList = new ArrayList<>();
        if(!ListUtils.isListNullOrEmpty(caEnvironmentPopupList)) {
            for(CaEnvironmentPopup caEnvironmentPopup : caEnvironmentPopupList) {
                CaEnvironmentPopupReportDTO reportDTO = new CaEnvironmentPopupReportDTO();
                PropertyHelper.copyProperties(caEnvironmentPopup, reportDTO);
                if(caEnvironmentPopup.getDateOfBirth() != null) {
                    Date dateOfBirth = dateUtils.convertToBuTimeZone(caEnvironmentPopup.getDateOfBirth(), timeZoneConvertService.getBusinessUnitTimeZoneID());
                    reportDTO.setDateOfBirth(new SimpleDateFormat("MM/dd/yyyy").format(dateOfBirth));
                }
                if(caEnvironmentPopup.getDateOfIncident() != null) {
                    Date dateOfIncident = dateUtils.convertToBuTimeZone(caEnvironmentPopup.getDateOfIncident(), timeZoneConvertService.getBusinessUnitTimeZoneID());
                    reportDTO.setDateOfIncident(new SimpleDateFormat("MM/dd/yyyy hh:mm:ss aa").format(dateOfIncident));
                }
                if(caEnvironmentPopup.getDateReported() != null) {
                    Date dateReported = dateUtils.convertToBuTimeZone(caEnvironmentPopup.getDateReported(), timeZoneConvertService.getBusinessUnitTimeZoneID());
                    reportDTO.setDateReported(new SimpleDateFormat("MM/dd/yyyy hh:mm:ss aa").format(dateReported));
                }
                reportDTO.setCaEnvironmentWitnessList(caEnvironmentWitnessList);
                popupReportDTOList.add(reportDTO);
            }
        } else {
            CaEnvironmentPopupReportDTO emptyPopup = new CaEnvironmentPopupReportDTO();
            emptyPopup.setCaEnvironmentWitnessList(caEnvironmentWitnessList);
            popupReportDTOList.add(emptyPopup);
        }
        return popupReportDTOList;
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

    private String formatDateToStringWithoutTime(Date date) {
        if(date == null) {
            return "";
        }
        return new SimpleDateFormat("MM/dd/yyyy").format(date);
    }
}
