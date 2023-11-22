// LINT_TAG 585613D2F11787452B4091CFE35EA64F3D34EE2D1FEC7028CD279C2973B06EA3
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.ChTypeDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.ChAging;
import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChCustomData;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProcessReport;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChSerialEvaluation;
import com.tiptech.tipqadatamodel.domain.ChSerialProduct;
import com.tiptech.tipqadatamodel.domain.ChStandardLetter;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChListingResultDTO;
import com.tiptech.tipqadatamodel.dto.ChParetoReportResultDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessListResultDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.ChProductDTO;
import com.tiptech.tipqadatamodel.dto.ChToCAResultDTO;
import com.tiptech.tipqadatamodel.dto.ChToNcResultDTO;
import com.tiptech.tipqadatamodel.dto.Common5WhyPopupResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomReportFieldDTO;
import com.tiptech.tipqadatamodel.dto.CustomResultsDTO;
import com.tiptech.tipqadatamodel.dto.Get5WhyPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.LabelValuePairDTO;
import com.tiptech.tipqadatamodel.dto.LayoutObjectDTO;
import com.tiptech.tipqadatamodel.dto.LayoutViewDTO;
import com.tiptech.tipqadatamodel.dto.ProcessRepSectDTO;
import com.tiptech.tipqadatamodel.dto.ProcessReportDTO;
import com.tiptech.tipqadatamodel.dto.ProcessReportExpandDTO;
import com.tiptech.tipqadatamodel.dto.UiElemRecDTO;
import com.tiptech.tipqadatamodel.dto.WhyPopUpDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.ChComplaintDTO;
import com.tiptech.tipqaservices.dto.ChEvaluationDTO;
import com.tiptech.tipqaservices.dto.ChLetterReportDetailDTO;
import com.tiptech.tipqaservices.dto.ChLetterReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChProductComplaintDTO;
import com.tiptech.tipqaservices.dto.ChRecordGetRequestDTO;
import com.tiptech.tipqaservices.dto.ChToRelationReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeReportListsResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ComplaintHandlingDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.util.DeepCopyViaJackson;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.io.FileUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import javax.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "ComplaintHandlingReportService")
@Scope("singleton")
public class ComplaintHandlingReportService {

    final static Logger logger = LogManager.getLogger(ComplaintHandlingReportService.class);

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ComplaintHandlingDAO complaintHandlingDAO;

    @Autowired
    private ComplaintHandlingService complaintHandlingService;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private ChTypeDAO chTypeDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ServletContext context;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;

    public ReportResponseDTO getLetterReport(ChLetterReportRequestDTO req) throws Exception {
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "chLetter" + File.separator + "chLetter.jasper";
        ReportResponseDTO response = fillChLetterReport(compiledReportFilePath, req);
        return response;
    }

    public ReportResponseDTO getListingReport(ChListingReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "chListing" + File.separator;
        switch (req.getGroupBy()) {
            case "chType":
                compiledReportFilePath = compiledReportFilePath + "chListingType.jasper";
                break;
            case "customer":
                compiledReportFilePath = compiledReportFilePath + "chListingCustomer.jasper";
                break;
            default:
                compiledReportFilePath = compiledReportFilePath + "chListing.jasper";
                break;
        }
        response = fillChListingReport(compiledReportFilePath, req);
        return response;
    }
//
    public ReportResponseDTO getParetoReport(ChListingReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String compiledReportFilePath = "";
        String webAppContextPath = context.getRealPath("");
        if ("report".equals(req.getReportOption())) {
            compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"chPareto" + File.separator + "chPareto.jasper";
        } else {
            compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"chPareto" + File.separator + "chParetoChart.jasper";
        }
        response = fillChParetoReport(compiledReportFilePath, req);
        return response;
    }

    public ReportResponseDTO getCaRelationReport(ChToRelationReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "chToCaRelation" + File.separator + "chToCaRelation.jasper";
        response = fillChToCaRelationReport(compiledReportFilePath, req);
        return response;
    }

    public ReportResponseDTO getNcRelationReport(ChToRelationReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "chToNcRelation" + File.separator + "chToNcRelation.jasper";
        response = fillChToNcRelationReport(compiledReportFilePath, req);
        return response;
    }

    public ReportResponseDTO getProcessReport(ChProcessReportRequestDTO req) throws Exception {

        ReportResponseDTO response = new ReportResponseDTO();

        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "chProcess" + File.separator;
        if ("listOfAllCh".equals(req.getReportOption())) {
            compiledReportFilePath = compiledReportFilePath + "chProcessListing.jasper";
            response = this.fillChProcessListReport(compiledReportFilePath, req);
        } else {
            compiledReportFilePath = compiledReportFilePath + "chProcessReport.jasper";

            List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());

            ChProcessReport t = complaintHandlingDAO.getChProcessReport(req.getReportType(), buList);
            ChProcessReportFullDTO rptTemplate = new ChProcessReportFullDTO();
            PropertyHelper.copyProperties(t, rptTemplate);

            if ("T".equals(rptTemplate.getAddPageHeader())) {
                rptTemplate.setPageHeaderText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(
                        new MemoRequestDTO("CH", "A",
                                isNull(rptTemplate.getPageHeaderMtsn()) ? 0 : rptTemplate.getPageHeaderMtsn(),
                                rptTemplate.getBusinessUnit()), rptTemplate.getBusinessUnit(), false).getMemoHtml())));
            }
            if ("T".equals(rptTemplate.getShowIntroduction())) {
                rptTemplate.setIntroductionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(
                        new MemoRequestDTO("CH", "A", isNull(rptTemplate.getIntroductionMtsn()) ? 0 : rptTemplate.getIntroductionMtsn(),
                                rptTemplate.getBusinessUnit()), rptTemplate.getBusinessUnit(), false).getMemoHtml())));
            }
            if ("T".equals(rptTemplate.getAddPageFooter())) {
                rptTemplate.setPageFooterText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(
                        new MemoRequestDTO("CH", "A",
                                isNull(rptTemplate.getPageFooterMtsn()) ? 0 : rptTemplate.getPageFooterMtsn(),
                                rptTemplate.getBusinessUnit()), rptTemplate.getBusinessUnit(), false).getMemoHtml())));
            }
            if ("T".equals(rptTemplate.getShowClosing())) {
                rptTemplate.setClosingText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(
                        new MemoRequestDTO("CH", "A", isNull(rptTemplate.getClosingMtsn()) ? 0 : rptTemplate.getClosingMtsn(),
                                rptTemplate.getBusinessUnit()), rptTemplate.getBusinessUnit(), false).getMemoHtml())));
            }

            if (req.getChList().size() == 1) {
                AttachmentManager attachMgr = new AttachmentManager();
                JasperPrint jasperPrint = this.fillChProcessReport(compiledReportFilePath, req, req.getChList().get(0), rptTemplate, attachMgr);
                if (req.isPrintAttach() && attachMgr.size() > 0) {
                    ReportResponseDTO responseRelatedAttachments = new ReportResponseDTO();
                    reportService.exportToPdf(jasperPrint, responseRelatedAttachments, "ChProcessReport.pdf");

                    String reportTempFolder =
                            webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator + "chProcess";
                    File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
                    String strDate = getCurrentLocalDateTimeStamp();
                    String zipFileName = "ChProcessReport";
                    String folderName = zipFileName + "_" + strDate;
                    String actualfolderPath = reportTempFolder + File.separator + folderName;
                    File file = new File(actualfolderPath);
                    if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                        //for (Map.Entry attach : attachmentsList.entrySet()) {
                        for (int i = 0; i < attachMgr.size(); i++) {
                            OutputStream attachOutStream = null;
                            try {
                                attachOutStream = new FileOutputStream(
                                        actualfolderPath + File.separator + attachMgr.getNewName(i));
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
                    reportService.exportToPdf(jasperPrint, responsePdf, "ChProcessReport.pdf");
                    response = responsePdf;
                }

            } else {
                // multiple CH
                String reportTempFolder = webAppContextPath + "WEB-INF" + File.separator + "reports" + File.separator +
                        "ChProcess";
                File parentFolder = new File(webAppContextPath + "WEB-INF" + File.separator + "reports");
                String strDate = getCurrentLocalDateTimeStamp();
                String zipFileName = "ChProcessReport";
                String folderName = zipFileName + "_" + strDate;
                String actualfolderPath = reportTempFolder + File.separator + folderName;
                File file = new File(actualfolderPath);
                List<Triple<Long, ReportResponseDTO, AttachmentManager>> reports = new ArrayList<>();

                if (file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()) {
                    for (Long chsn : req.getChList()) {
                        AttachmentManager attachMgr = new AttachmentManager();
                        JasperPrint jasperPrint = this.fillChProcessReport(compiledReportFilePath, req, chsn,
                                rptTemplate, attachMgr);
                        ReportResponseDTO responsePdf = new ReportResponseDTO();
                        reportService.exportToPdf(jasperPrint, responsePdf,
                                chsn.toString() + "_" + "ChProcessReport.pdf");
                        reports.add(Triple.of(chsn, responsePdf, attachMgr));
                    }
                }
                for (Triple<Long, ReportResponseDTO, AttachmentManager> triple : reports) {
                    ReportResponseDTO responsePdf = triple.getMiddle();
                    OutputStream pdfOutStream = new FileOutputStream(
                            actualfolderPath + File.separator + responsePdf.getFilename());
                    if (responsePdf.getAttachment() != null) {
                        pdfOutStream.write(responsePdf.getAttachment());
                    }
                    pdfOutStream.close();
                    //
                    AttachmentManager attachMgr = triple.getRight();
                    if (attachMgr.size() > 0) {
                        String insideFolderName = responsePdf.getFilename().replace(".pdf", "");
                        File insideFolder = new File(actualfolderPath + File.separator + insideFolderName);
                        if (insideFolder.mkdir()) {
                            for (int i = 0; i < attachMgr.size(); i++) {
                                OutputStream attachOutStream = null;
                                try {
                                    attachOutStream = new FileOutputStream(actualfolderPath + File.separator + insideFolderName + File.separator + attachMgr.getNewName(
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
        return response;
    }

    private ReportResponseDTO fillChLetterReport(String compiledReportFilePath, ChLetterReportRequestDTO req) throws Exception {

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        ChStandardLetter let = null;
        if (StringUtils.isNotEmpty(req.getLetterType())) {
            List<String> letBuList = new ArrayList<>();
            letBuList.add(req.getLetterBusinessUnit());
            let = complaintHandlingDAO.getChLetterType(req.getLetterType(), letBuList);
        }
        if (let == null) {
            let = new ChStandardLetter();
        }

        Map params = new HashMap();

        params.put("showAddress", let.getShowAddress());
        params.put("showAuthor", let.getShowAuthor());
        params.put("showAuthorTitle", let.getShowAuthorTitle());
        params.put("showClosing", let.getShowClosing());
        params.put("showComplimentaryClose", let.getShowComplimentaryClose());
        params.put("showCustomerName", let.getShowCustomerName());
        params.put("showIncident", let.getShowIncident());
        params.put("showIntroduction", let.getShowIntroduction());
        params.put("showInvestigationSummary", let.getShowInvestigationSummary());
        params.put("showReportedBy", let.getShowReportedBy());
        params.put("showSalutation", let.getShowSalutation());
        params.put("showSignature", let.getShowSignature());


        params.put("author", let.getAuthor());
        params.put("authorTitle", let.getAuthorTitle());
        params.put("complimentaryClose", let.getComplimentaryClose());
        params.put("salutation", let.getSalutation());
        if ("T".equals(let.getShowClosing()) && !isNull(let.getClosingMtsn()) && let.getClosingMtsn() > 0) {
            MemoRequestDTO mreq = new MemoRequestDTO("CH", null, let.getClosingMtsn());
            MemoResponseDTO dto = memoService.getMemoText(mreq, let.getBusinessUnit());
            params.put("closing", StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(dto.getMemoHtml())));
        } else {
            params.put("closing", null);
        }
        if ("T".equals(let.getShowIntroduction()) && let.getIntroductionMtsn() > 0) {
            MemoRequestDTO mreq = new MemoRequestDTO("CH", null, let.getIntroductionMtsn());
            MemoResponseDTO dto = memoService.getMemoText(mreq, let.getBusinessUnit());
            params.put("introduction", StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml( dto.getMemoHtml())));
        } else {
            params.put("introduction", null);
        }
        if (StringUtils.isNotEmpty(req.getRequestedBy()) && "T".equals(let.getShowSignature())) {
            if (req.isShowName()) {
                AcIds user = accessControlDAO.getLoginId(req.getRequestedBy());
                String name = StringHelper.getConcatenatedString(user.getFirstname(), user.getLastname());
                params.put("signature", name);
            } else {
                params.put("signature", req.getRequestedBy());
            }
        } else {
            params.put("signature", null);
        }

        ChIdentification chIdent = complaintHandlingDAO.getChRecord(req.getChnumber(), req.getBusinessUnit());
        params.put("chnumber", chIdent.getChnumber());
        params.put("reportedByName", chIdent.getReportedByName());
        params.put("institution", chIdent.getInstitution());
        if (StringUtils.isEmpty(chIdent.getCustomerName()) && StringUtils.isNotEmpty(chIdent.getCustomerNumber())) {
            GCustomer cust = customerDAO.getCustomerRecord(chIdent.getCustomerNumber(), buList);
            GCustomerSites csite = customerDAO.getDefaultCustomerSite(chIdent.getCustomerNumber(), buList);
            params.put("customerName", cust.getCustomerName());
            params.put("address1", csite.getAddress1());
            params.put("address2", csite.getAddress2());
            params.put("address3", csite.getAddress3());
            params.put("address4", csite.getAddress4());
            params.put("address5", csite.getAddress5());
            params.put("address6", csite.getAddress6());
            params.put("city", csite.getCity());
            params.put("state", csite.getState());
            params.put("zip", csite.getPostalCode());
        } else {
            params.put("customerName", chIdent.getCustomerName());
            params.put("address1", chIdent.getCustomerAddr1());
            params.put("address2", chIdent.getCustomerAddr2());
            params.put("address3", chIdent.getCustomerAddr3());
            params.put("address4", chIdent.getCustomerAddr4());
            params.put("address5", null);
            params.put("address6", null);
            params.put("city", chIdent.getCustomerCity());
            params.put("state", chIdent.getCustomerState());
            params.put("zip", chIdent.getCustomerZip());
        }

        List<ChLetterReportDetailDTO> detailList = new ArrayList<>();

        List<ChProduct> prodList = complaintHandlingDAO.getChProducts(chIdent.getChsn(), chIdent.getBusinessUnit());
        for (ChProduct chProd : prodList) {
            ChLetterReportDetailDTO detail = new ChLetterReportDetailDTO();
            if (chProd.getProductMtsn() > 0) {
                MemoRequestDTO mreq = new MemoRequestDTO("CH", null, chProd.getProductMtsn());
                MemoResponseDTO dto = memoService.getMemoText(mreq, chProd.getBusinessUnit());
                detail.setProductComments(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml( dto.getMemoHtml())));
            }
            detail.setChLetter(chProd.getChLetter());
            detail.setPartNumber(chProd.getPartNumber());
            detail.setLotNumber(chProd.getLotNumber());
            ChEvaluation eval = complaintHandlingDAO.getChEvaluationLetter(chProd.getChsn(), chProd.getBusinessUnit(),
                    chProd.getChLetter());
            if ("T".equals(let.getShowInvestigationSummary()) && eval != null && eval.getEvaluationMtsn() > 0) {
                MemoRequestDTO mreq = new MemoRequestDTO("CH", null, eval.getEvaluationMtsn());
                MemoResponseDTO dto = memoService.getMemoText(mreq, eval.getBusinessUnit());
                detail.setInvestigationSummary(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml( dto.getMemoHtml())));
            }
            List<ChSerialProduct> serProdList = complaintHandlingDAO.getChSerialProductList(chProd.getChsn(), chProd.getChLetter(), chProd.getBusinessUnit());
            List<String> serNums = serProdList.stream().map(item -> (item.getSn())).collect(Collectors.toList());
            String serialMemo = String.join(", ", serNums);
            detail.setSerialNumbers(serialMemo);

            detailList.add(detail);
        }

        if (detailList.size() == 0) {
            ChLetterReportDetailDTO detail = new ChLetterReportDetailDTO();
            detailList.add(detail);
        }

        JRBeanCollectionDataSource detailSource = new JRBeanCollectionDataSource(detailList);

        byte imageHeader[] = userInfo.getReportHeaderImage();
        if (req.isIncludeGraphic() && imageHeader != null) {
            InputStream companyLogoStream = new ByteArrayInputStream(imageHeader);
            BufferedImage image = ImageIO.read(companyLogoStream);
            params.put("companyLogo", image);
        } else {
            params.put("companyLogo", null);
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, params, detailSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "ChLetterReport.pdf");
        return response;
    }

    private ReportResponseDTO fillChListingReport(String compiledReportFilePath, ChListingReportRequestDTO req) throws Exception {

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        SimpleDateFormat sdfShort = new SimpleDateFormat("MM/dd/yyyy");
        SimpleDateFormat sdfLong = new SimpleDateFormat("MMMM dd, yyyy hh:mm:ss a");
        String fromDateStr = "";
        if (req.getDateFrom() != null) {
            fromDateStr = sdfShort.format(req.getDateFrom());
        }
        Date toDate = req.getDateTo();
        String toDateStr = "";
        if (toDate != null) {
            toDateStr = sdfShort.format(req.getDateTo());
            Calendar c = Calendar.getInstance();
            c.setTime(toDate);
            c.add(Calendar.DATE, 1);
            toDate = c.getTime();
        }

        Map params = new HashMap();

        params.put("dateFrom", fromDateStr);
        params.put("dateTo", toDateStr);
        String groupBy;
        switch (req.getGroupBy()) {
            case "chType":
                groupBy = "ChType";
                break;
            case "customer":
                groupBy = "Customer";
                break;
            default:
                groupBy = "Part Number";
                break;
        }
        params.put("groupBy", groupBy);
        params.put("reportTime", sdfLong.format(new Date()));

        StringBuilder sb = null;
        if (req.isShowSql()) {
            sb = new StringBuilder(512);
        }

        List<ChListingResultDTO> chList = complaintHandlingDAO.getChListingResults(req.getBusinessUnit(), buList, req.getAssignedTo(), req.getDepartment(), req.getChnumber(), req.getChTypeList(), req.getCustomer(),
                req.getDateFrom(), toDate, req.getGroupBy(), req.getPartNumber(), req.getStatusList(), sb);
        JRBeanCollectionDataSource chSource = new JRBeanCollectionDataSource(chList);

        if (sb != null) {
            params.put("reportSql", sb.toString());
        } else {
            params.put("reportSql", "");
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, params, chSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "ChListingReport.pdf");
        return response;
    }

    private ReportResponseDTO fillChToCaRelationReport(String compiledReportFilePath, ChToRelationReportRequestDTO req) throws Exception {
        SimpleDateFormat sdfLong = new SimpleDateFormat("MMMM dd, yyyy hh:mm:ss a");
        Map params = new HashMap();

        params.put("reportTime", sdfLong.format(new Date()));

        StringBuilder sb = null;
        if (req.isShowSql()) {
            sb = new StringBuilder(512);
        }

        ChTypeRequestDTO treq = new ChTypeRequestDTO();
        treq.setBusinessUnit(req.getBusinessUnit());
        ChTypeListResponseDTO resp = complaintHandlingService.getChTypesToView(treq);
        List<String> chTypeList = null;
        if (resp != null && resp.getChTypeList() != null && !resp.getChTypeList().isEmpty()) {
            chTypeList = resp.getChTypeList().stream().map( item -> ( item.getChType() )).collect(
                    Collectors.toList());
        }

        List<ChToCAResultDTO> chList = complaintHandlingDAO.getChToCaListingResults(req.getBusinessUnit(), req.getChnumber(), req.getLocation(), chTypeList, sb);
        if (chList.isEmpty() && StringUtils.isNotEmpty(req.getChnumber())) {
            ChToCAResultDTO dto = new ChToCAResultDTO();
            dto.setChnumber(req.getChnumber());
            chList.add(dto);
        }
        JRBeanCollectionDataSource chSource = new JRBeanCollectionDataSource(chList);

        if (sb != null) {
            params.put("reportSql", sb.toString());
        } else {
            params.put("reportSql", "");
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, params, chSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "ChToCaRelationReport.pdf");
        return response;
    }

    private ReportResponseDTO fillChToNcRelationReport(String compiledReportFilePath, ChToRelationReportRequestDTO req) throws Exception {
        SimpleDateFormat sdfLong = new SimpleDateFormat("MMMM dd, yyyy hh:mm:ss a");
        Map params = new HashMap();
        String buTimeZone = timeZoneConvertService.getBusinessUnitTimeZoneID();

        params.put("reportTime", sdfLong.format(dateUtils.convertToBuTimeZone(dateUtils.getCurrentUTCDate(), buTimeZone)));

        StringBuilder sb = null;
        if (req.isShowSql()) {
            sb = new StringBuilder(512);
        }

        ChTypeRequestDTO treq = new ChTypeRequestDTO();
        treq.setBusinessUnit(req.getBusinessUnit());
        ChTypeListResponseDTO resp = complaintHandlingService.getChTypesToView(treq);
        List<String> chTypeList = null;
        if (resp != null && resp.getChTypeList() != null && !resp.getChTypeList().isEmpty()) {
            chTypeList = resp.getChTypeList().stream().map( item -> ( item.getChType() )).collect(
                    Collectors.toList());
        }

        List<ChToNcResultDTO> chList = complaintHandlingDAO.getChToNcListingResults(req.getBusinessUnit(), req.getChnumber(), req.getLocation(), chTypeList, sb, buTimeZone);
        if (chList.isEmpty() && StringUtils.isNotEmpty(req.getChnumber())) {
            ChToNcResultDTO dto = new ChToNcResultDTO();
            dto.setChnumber(req.getChnumber());
            chList.add(dto);
        }
        JRBeanCollectionDataSource chSource = new JRBeanCollectionDataSource(chList);

        if (sb != null) {
            params.put("reportSql", sb.toString());
        } else {
            params.put("reportSql", "");
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, params, chSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "ChToNcRelationReport.pdf");
        return response;

    }

    private void mergeCustDatatoCustRec(List<UiElemRecDTO> custRec, List<ChCustomData> custData) {
        if (custRec != null && !custRec.isEmpty() && custData != null && !custData.isEmpty()) {
            for (UiElemRecDTO elem : custRec) {
                List<ChCustomData> res = custData.stream().filter(data -> data.getScreenName().equals(
                        elem.getScreenName()) && data.getElementId() == elem.getgUiElementsPk()).collect(
                        Collectors.toList());
                if (res != null && !res.isEmpty()) {
                    CustomResultsDTO cr = new CustomResultsDTO();
                    ChCustomData cd = res.get(0);
                    PropertyHelper.copyProperties(cd, cr);
                    cr.setPk(cd.getPk());
                    elem.setData(cr);
                }
            }
        }
    }

    private void fillIdentificationData(List<ProcessReportDTO> response, ChIdentification chRecord,
                                        Map<String, String> reportLabels, AttachmentManager attachMgr,
                                        ChProcessReportRequestDTO request, List<UiElemRecDTO> custRec) throws IllegalAccessException,
            SQLException {
        Map<String,String> identMap = reportService.getLabels(reportLabels, "identification");
        Map<String,String> pdateMap = reportService.getLabels(reportLabels, "processdates");

        ProcessReportDTO dto = new ProcessReportDTO();
        response.add(dto);
        ProcessRepSectDTO sect = new ProcessRepSectDTO();
        dto.setSectContent1(sect);

        List<Long> excludeCustom = null;
        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject("chIdentification", chRecord.getChType(),
                chRecord.getChTypeRev(), chRecord.getBusinessUnit());
        List<LabelValuePairDTO> identificationData = new ArrayList<>();
        reportService.createLabelValuePairForReport(identificationData, chRecord, layoutObject, identMap, "CHDrawerView");
        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            LayoutViewDTO excludeView = layoutObject.getLayoutViewByName("CHDrawerView");
            excludeCustom = reportService.getCustomId(excludeView);
        }

        sect.setContents(identificationData);

        if (excludeCustom != null && !excludeCustom.isEmpty() && custRec != null && !custRec.isEmpty()) {
            List<Long> finalExcludeCustom = excludeCustom;
            List<UiElemRecDTO> elist = custRec.stream().filter(cr -> (finalExcludeCustom.contains(cr.getElementId()))).collect(Collectors.toList());
            if (elist != null ) {
                custRec.removeAll(elist);
            }
        }

        List<CustomReportFieldDTO> chIdentCustomData = new ArrayList<>();
        reportService.buildCustFields(chRecord.getBusinessUnit(), custRec, chIdentCustomData, attachMgr, "CH", request.isPrintAttach());
        sect.setCustomData(chIdentCustomData);

        if (!isNull(chRecord.getAttachGrpAppr()) && (chRecord.getAttachGrpAppr() > 0)) {
            List<String> list = reportService.getAttachmentList(attachMgr,
                    new AttachmentRequestDTO("CH", "A", chRecord.getAttachGrpAppr(), chRecord.getBusinessUnit()),
                    request.isPrintAttach());
            sect.setAttachmentNames(list);
        }

        ProcessRepSectDTO sect2 = new ProcessRepSectDTO();
        dto.setSectContent2(sect2);

        List<LabelValuePairDTO> dateData = new ArrayList<>();

        reportService.createLabelValuePairForReport(dateData, chRecord, layoutObject, pdateMap, "CHDrawerView");
        sect2.setContents(dateData);

    }

    private ProcessReportDTO fillProductData(ChProductDTO prod, ChIdentification chRecord, Map<String,String> prodMap, LayoutObjectDTO productLayout, AttachmentManager attachMgr, ChProcessReportRequestDTO req, List<UiElemRecDTO> prodCustRec) throws IllegalAccessException, SQLException {
        ProcessReportDTO dto = new ProcessReportDTO();
        dto.setLetter(prod.getChLetter());
        ProcessRepSectDTO sect = new ProcessRepSectDTO();
        dto.setSectContent1(sect);

        List<LabelValuePairDTO> prodData = new ArrayList<>();

        reportService.createLabelValuePairForReport(prodData, prod, productLayout, prodMap, "CHDrawerView");

        sect.setContents(prodData);

        List<CustomReportFieldDTO> chProdCustomData = new ArrayList<>();
        reportService.buildCustFields(chRecord.getBusinessUnit(), prodCustRec, chProdCustomData, attachMgr, "CH", req.isPrintAttach());

        sect.setCustomData(chProdCustomData);

        return dto;
    }

    private ProcessReportDTO fillComplaintData(ChComplaintDTO complaint, ChIdentification chRecord, Map<String,String> complaintMap, LayoutObjectDTO complaintLayout, AttachmentManager attachMgr, ChProcessReportRequestDTO req, List<UiElemRecDTO> complaintCustRec) throws IllegalAccessException, SQLException {
        ProcessReportDTO dto = new ProcessReportDTO();
        dto.setLetter(complaint.getChLetter());
        ProcessRepSectDTO sect = new ProcessRepSectDTO();
        dto.setSectContent1(sect);

        List<LabelValuePairDTO> complaintData = new ArrayList<>();

        reportService.createLabelValuePairForReport(complaintData, complaint, complaintLayout, complaintMap, "CHDrawerView");

        sect.setContents(complaintData);

        List<CustomReportFieldDTO> chComplaintCustomData = new ArrayList<>();
        reportService.buildCustFields(chRecord.getBusinessUnit(), complaintCustRec, chComplaintCustomData, attachMgr, "CH", req.isPrintAttach());

        sect.setCustomData(chComplaintCustomData);

        return dto;
    }

    private ProcessReportDTO fillEvaluationData(ChEvaluationDTO eval, ChIdentification chRecord, Map<String,String> evalMap, LayoutObjectDTO layoutObject, AttachmentManager attachMgr, ChProcessReportRequestDTO req, List<UiElemRecDTO> evalCustRec) throws SQLException {
        ProcessReportDTO dto = new ProcessReportDTO();
        dto.setLetter(eval.getChLetter());
        ProcessRepSectDTO sect = new ProcessRepSectDTO();
        dto.setSectContent1(sect);

        List<LabelValuePairDTO> evalData = new ArrayList<>();

        reportService.createLabelValuePairForReport(evalData, eval, layoutObject, evalMap, "CHDrawerView");

        sect.setContents(evalData);

        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            LayoutViewDTO excludeView = layoutObject.getLayoutViewByName("CHDrawerView");
            List<Long>  excludeCustom = reportService.getCustomId(excludeView);
            if (excludeCustom != null && !excludeCustom.isEmpty() && evalCustRec != null && !evalCustRec.isEmpty()) {
                List<Long> finalExcludeCustom = excludeCustom;
                List<UiElemRecDTO> elist = evalCustRec.stream().filter(cr -> (finalExcludeCustom.contains(cr.getElementId()))).collect(Collectors.toList());
                if (elist != null ) {
                    evalCustRec.removeAll(elist);
                }
            }
        }

        List<CustomReportFieldDTO> chComplaintCustomData = new ArrayList<>();
        reportService.buildCustFields(chRecord.getBusinessUnit(), evalCustRec, chComplaintCustomData, attachMgr, "CH", req.isPrintAttach());

        sect.setCustomData(chComplaintCustomData);

        return dto;
    }

    private ProcessReportDTO fillCcaData(ChCca cca, ChIdentification chRecord, Map<String,String> ccaMap, LayoutObjectDTO layoutObject, AttachmentManager attachMgr, ChProcessReportRequestDTO req, List<UiElemRecDTO> ccaCustRec) throws SQLException {
        ProcessReportDTO dto = new ProcessReportDTO();
        dto.setLetter(cca.getChLetter());
        ProcessRepSectDTO sect = new ProcessRepSectDTO();
        dto.setSectContent1(sect);

        List<LabelValuePairDTO> ccaData = new ArrayList<>();

        reportService.createLabelValuePairForReport(ccaData, cca, layoutObject, ccaMap, "CHDrawerView");

        sect.setContents(ccaData);

        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            LayoutViewDTO excludeView = layoutObject.getLayoutViewByName("CHDrawerView");
            List<Long>  excludeCustom = reportService.getCustomId(excludeView);
            if (excludeCustom != null && !excludeCustom.isEmpty() && ccaCustRec != null && !ccaCustRec.isEmpty()) {
                List<Long> finalExcludeCustom = excludeCustom;
                List<UiElemRecDTO> elist = ccaCustRec.stream().filter(cr -> (finalExcludeCustom.contains(cr.getElementId()))).collect(Collectors.toList());
                if (elist != null ) {
                    ccaCustRec.removeAll(elist);
                }
            }
        }

        List<CustomReportFieldDTO> chCcaCustomData = new ArrayList<>();
        reportService.buildCustFields(chRecord.getBusinessUnit(), ccaCustRec, chCcaCustomData, attachMgr, "CH", req.isPrintAttach());

        sect.setCustomData(chCcaCustomData);

        return dto;
    }

    private ProcessReportDTO fillClosureData(ChClosure close, ChIdentification chRecord, Map<String,String> closeMap, LayoutObjectDTO layoutObject, AttachmentManager attachMgr, ChProcessReportRequestDTO req, List<UiElemRecDTO> closeCustRec) throws SQLException {
        ProcessReportDTO dto = new ProcessReportDTO();
        dto.setLetter(close.getChLetter());
        ProcessRepSectDTO sect = new ProcessRepSectDTO();
        dto.setSectContent1(sect);

        List<LabelValuePairDTO> closeData = new ArrayList<>();

        reportService.createLabelValuePairForReport(closeData, close, layoutObject, closeMap, "CHDrawerView");

        sect.setContents(closeData);

        if (layoutObject != null && layoutObject.getViews() != null && !layoutObject.getViews().isEmpty()) {
            LayoutViewDTO excludeView = layoutObject.getLayoutViewByName("CHDrawerView");
            List<Long>  excludeCustom = reportService.getCustomId(excludeView);
            if (excludeCustom != null && !excludeCustom.isEmpty() && closeCustRec != null && !closeCustRec.isEmpty()) {
                List<Long> finalExcludeCustom = excludeCustom;
                List<UiElemRecDTO> elist = closeCustRec.stream().filter(cr -> (finalExcludeCustom.contains(cr.getElementId()))).collect(Collectors.toList());
                if (elist != null ) {
                    closeCustRec.removeAll(elist);
                }
            }
        }

        List<CustomReportFieldDTO> chCloseCustomData = new ArrayList<>();
        reportService.buildCustFields(chRecord.getBusinessUnit(), closeCustRec, chCloseCustomData, attachMgr, "CH", req.isPrintAttach());

        sect.setCustomData(chCloseCustomData);

        return dto;
    }

    private JasperPrint fillChProcessReport (String compiledReportFilePath, ChProcessReportRequestDTO req,
                             Long chsn, ChProcessReportFullDTO rptTemplate, AttachmentManager attachMgr) throws Exception {

        String buTimeZoneId = timeZoneConvertService.getBusinessUnitTimeZoneID();
        ChRecordGetRequestDTO aRequest = new ChRecordGetRequestDTO();
        aRequest.setChsn(chsn);
        aRequest.setBusinessUnit(req.getBusinessUnit());
        aRequest.setForReport(true);
        ComplaintHandlingDTO chData = complaintHandlingService.getChRecord(aRequest);
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());
        ChIdentification chRecord = chData.getChRecord();
        ChType chType = chTypeDAO.getChType(chRecord.getChType(),chRecord.getChTypeRev(),businessUnitList);
        chRecord = timeZoneConvertService.convertTimeZoneForChIdentification(chRecord);

        String webAppContextPath = context.getRealPath("");
        String fileForLabels =
                webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
                        "chProcess" + File.separator + "chProcess.properties";
        Map<String,String> reportLabels = reportService.getLabelsForReport(fileForLabels);

        // get assigned custom data elements
        List<String> buList = businessUnitService.getBusinessUnitList(chRecord.getBusinessUnit());
        List<UiElemRecDTO> custRec = customElementDAO.getChCustomElementsForAllScreens(chType, buList);

        DeepCopyViaJackson deepCopy = new DeepCopyViaJackson();

        //CH Identification Data
        List<UiElemRecDTO> identCustRec = new ArrayList<>();
        if ( custRec != null && !custRec.isEmpty()) {
            List<UiElemRecDTO> identTemp = reportService.getCustomElementsWithoutDrawerElements("chIdentification","adminDrawerView",chRecord.getChType(), chRecord.getChTypeRev(), chRecord.getBusinessUnit(),custRec);
            if (identTemp != null && !identTemp.isEmpty()) {
                List<Long> elemList = identTemp.stream().map(item -> (item.getElementId())).collect(Collectors.toList());
                for (UiElemRecDTO item : identTemp) {
                    UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
                    identCustRec.add(copy);
                }
                List<ChCustomData> custData = customElementDAO.getChCustomElementsData(chRecord.getChsn(),
                        null, "chIdentification", elemList, chRecord.getBusinessUnit());
                custData = timeZoneConvertService.convertTimeZoneForChCustomData(custData);
                mergeCustDatatoCustRec(identCustRec, custData);
            }
        }

        List<ProcessReportDTO> response = new ArrayList<>();
        fillIdentificationData(response, chRecord, reportLabels, attachMgr, req, identCustRec);
        List<ProcessReportExpandDTO> chIdentData = new ArrayList<>();
        for (ProcessReportDTO item : response) {
            ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
            chIdentData.add(exp);
        }
        JRBeanCollectionDataSource chIdentDataSource = new JRBeanCollectionDataSource(chIdentData);

        // product/complaint data
        List<ChProductComplaintDTO> prodCompList = chData.getChProductComplaint();
        List<WhyPopUpDTO> ch5WhyPopUpData = new ArrayList<>();
        JRBeanCollectionDataSource ch5WhyPopUpDataSource = null;
        if(req.isIncludePopUpInformation()) {
            for (ChProductComplaintDTO chProductComplaintDTO : prodCompList) {
                ChProductDTO productDTO = chProductComplaintDTO.getProduct();
                    Get5WhyPopupRequestDTO params = new Get5WhyPopupRequestDTO(productDTO.getChLetter(), productDTO.getChsn(), "CH", productDTO.getBusinessUnit(), false);
                    List<Common5WhyPopupResponseDTO> whyPopUPList = commonCodeMaintService.get5WhyPopupDataForAuditTrail(params).getWhyPopUPList();
                    if(whyPopUPList.size() > 0) {
                        Common5WhyPopupResponseDTO common5WhyPopupResponseDTO = whyPopUPList.get(0);
                        WhyPopUpDTO whyPopUpDTO = commonCodeMaintService.fill5WhyPopupData(common5WhyPopupResponseDTO);
                        whyPopUpDTO.setLetter(productDTO.getChLetter());
                        ch5WhyPopUpData.add(whyPopUpDTO);
                    }
            }

            ch5WhyPopUpDataSource = new JRBeanCollectionDataSource(ch5WhyPopUpData);
        }

        List<ChSerialProduct> serialProducts = chData.getSerialProduct();

        LayoutObjectDTO productLayout = null;
        LayoutObjectDTO complaintLayout = null;
        LayoutObjectDTO layoutObject = uiLayoutService.loadLayoutObject("chProductComplaint", chRecord.getChType(),
                chRecord.getChTypeRev(), chRecord.getBusinessUnit());
        if (layoutObject != null) {
            productLayout = new LayoutObjectDTO();
            productLayout.getViews().add(layoutObject.getLayoutViewByName("generalView"));
            productLayout.getViews().add(layoutObject.getLayoutViewByName("productInfoView"));
            productLayout.getViews().add(layoutObject.getLayoutViewByName("productCommentView"));

            complaintLayout = new LayoutObjectDTO();
            complaintLayout.getViews().add(layoutObject.getLayoutViewByName("complaintView"));
            complaintLayout.getViews().add(layoutObject.getLayoutViewByName("problemDescriptionView"));
        }

        List<UiElemRecDTO> pcTemp = null;
        List<UiElemRecDTO> productRec = null;
        List<UiElemRecDTO> complaintRec = null;
        List<Long> productInclude = null;
        List<Long> complaintInclude = null;
        if ( custRec != null && !custRec.isEmpty()) {
            pcTemp = reportService.getCustomElementsWithoutDrawerElements("chProductComplaint","adminDrawerView",chRecord.getChType(), chRecord.getChTypeRev(), chRecord.getBusinessUnit(),custRec);
            if (pcTemp != null && !pcTemp.isEmpty()) {


                productInclude = reportService.getCustomId(productLayout, null);
                complaintInclude = reportService.getCustomId(complaintLayout, null);

                List<Long> finalProductInclude = productInclude;
                productRec = pcTemp.stream().filter(t -> (finalProductInclude.contains(t.getElementId()))).collect(
                        Collectors.toList());
                List<Long> finalComplaintInclude = complaintInclude;
                complaintRec = pcTemp.stream().filter(t -> (finalComplaintInclude.contains(t.getElementId()))).collect(
                        Collectors.toList());
            }
        }


        //CH Product
        JRBeanCollectionDataSource chProductDataSource = null;
        if ("T".equals(rptTemplate.getShowProduct()) && prodCompList != null && !prodCompList.isEmpty()) {

            Map<String,String> prodMap = reportService.getLabels(reportLabels, "product");
            List<ProcessReportDTO> productData = new ArrayList<>();

            for (ChProductComplaintDTO pc : prodCompList) {
                ChProductDTO prod = pc.getProduct();
                prod.setDateModified(dateUtils.convertToBuTimeZone(prod.getDateModified(), buTimeZoneId));

                List<UiElemRecDTO> prodCustRec = new ArrayList<>();
                if (productRec != null && !productRec.isEmpty()) {
                    for (UiElemRecDTO item : productRec) {
                        UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
                        prodCustRec.add(copy);
                    }
                }

                if (productInclude != null && !productInclude.isEmpty()) {
                    List<ChCustomData> custData = customElementDAO.getChCustomElementsData(prod.getChsn(), prod.getChLetter(), "chProductComplaint", productInclude, prod.getBusinessUnit());
                    custData = timeZoneConvertService.convertTimeZoneForChCustomData(custData);
                    mergeCustDatatoCustRec(prodCustRec, custData);
                }

                ProcessReportDTO dto = fillProductData(prod, chRecord, prodMap, layoutObject, attachMgr, req, prodCustRec);

                ProcessRepSectDTO sect1 = dto.getSectContent1();

                sect1.setDescriptionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(prod.getCommentsText())));

                if (!isNull(prod.getAttachmentGrp()) && (prod.getAttachmentGrp() > 0)) {
                    List<String> list = reportService.getAttachmentList(attachMgr,
                            new AttachmentRequestDTO("CH", "A", prod.getAttachmentGrp(), prod.getBusinessUnit()),
                            req.isPrintAttach());
                    sect1.setAttachmentNames(list);
                }


                if (serialProducts != null && !serialProducts.isEmpty()) {
                    List<String> serialList = serialProducts.stream().filter( s -> ( prod.getChLetter().equals(s.getChLetter()))).map( s -> (s.getSn())).collect(
                            Collectors.toList());
                    String serials = String.join(", ", serialList);

                    ProcessRepSectDTO sect2 = new ProcessRepSectDTO();
                    dto.setSectContent2(sect2);

                    sect2.setDescriptionText(serials);
                }

                productData.add(dto);
            }

            List<ProcessReportExpandDTO> chProdData = new ArrayList<>();
            for (ProcessReportDTO item : productData) {
                ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
                chProdData.add(exp);
            }
            chProductDataSource = new JRBeanCollectionDataSource(chProdData);
        }

        //CH Complaint
        JRBeanCollectionDataSource chComplaintDataSource = null;
        if ("T".equals(rptTemplate.getShowComplaint())) {
            Map<String,String> complaintMap = reportService.getLabels(reportLabels, "complaint");
            List<ProcessReportDTO> complaintData = new ArrayList<>();

            for (ChProductComplaintDTO pc : prodCompList) {
                ChComplaintDTO complaint = pc.getComplaint();
                complaint.setDateModified(dateUtils.convertToBuTimeZone(complaint.getDateModified(), buTimeZoneId));

                List<UiElemRecDTO> complaintCustRec = new ArrayList<>();
                if (complaintRec != null && !complaintRec.isEmpty()) {
                    for (UiElemRecDTO item : complaintRec) {
                        UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
                        complaintCustRec.add(copy);
                    }
                }

                if (complaintInclude != null && !complaintInclude.isEmpty()) {
                    List<ChCustomData> custData = customElementDAO.getChCustomElementsData(complaint.getChsn(),
                            complaint.getChLetter(), "chProductComplaint", complaintInclude, complaint.getBusinessUnit());
                    custData = timeZoneConvertService.convertTimeZoneForChCustomData(custData);
                    mergeCustDatatoCustRec(complaintCustRec, custData);
                }

                ProcessReportDTO dto = fillComplaintData(complaint, chRecord, complaintMap, layoutObject, attachMgr, req, complaintCustRec);

                ProcessRepSectDTO sect = dto.getSectContent1();

                sect.setDescriptionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(complaint.getEventProblemDescription())));

                if (!isNull(complaint.getAttachmentGrp()) && (complaint.getAttachmentGrp() > 0)) {
                    List<String> list = reportService.getAttachmentList(attachMgr,
                            new AttachmentRequestDTO("CH", "A", complaint.getAttachmentGrp(), complaint.getBusinessUnit()),
                            req.isPrintAttach());
                    sect.setAttachmentNames(list);
                }

                complaintData.add(dto);
            }

            List<ProcessReportExpandDTO> chComplaintData = new ArrayList<>();
            for (ProcessReportDTO item : complaintData) {
                ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
                chComplaintData.add(exp);
            }
            chComplaintDataSource = new JRBeanCollectionDataSource(chComplaintData);
        }

        //CH Evaluation
        JRBeanCollectionDataSource chEvalDataSource = null;
        if ("T".equals(rptTemplate.getShowEvaluation())) {
            Map<String,String> evalMap = reportService.getLabels(reportLabels, "evaluation");
            List<ProcessReportDTO> evalData = new ArrayList<>();

            List<ChEvaluationDTO> evalList = chData.getChEvaluation();
            List<ChSerialEvaluation> serEvalList = chData.getSerialEvaluations();

            layoutObject = uiLayoutService.loadLayoutObject("chEvaluation", chRecord.getChType(),
                    chRecord.getChTypeRev(), chRecord.getBusinessUnit());

            for (ChEvaluationDTO eval : evalList) {
                eval.setDateModified(dateUtils.convertToBuTimeZone(eval.getDateModified(), buTimeZoneId));
                List<UiElemRecDTO> evalCustRec = new ArrayList<>();
                if ( custRec != null && !custRec.isEmpty()) {
                    List<UiElemRecDTO> identTemp = reportService.getCustomElementsWithoutDrawerElements("chEvaluation","adminDrawerView",chRecord.getChType(), chRecord.getChTypeRev(), chRecord.getBusinessUnit(),custRec);
                    if (identTemp != null && !identTemp.isEmpty()) {
                        List<Long> elemList = identTemp.stream().map(item -> (item.getElementId())).collect(Collectors.toList());
                        for (UiElemRecDTO item : identTemp) {
                            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
                            evalCustRec.add(copy);
                        }
                        List<ChCustomData> custData = customElementDAO.getChCustomElementsData(chRecord.getChsn(),
                                eval.getChLetter(), "chEvaluation", elemList, chRecord.getBusinessUnit());
                        custData = timeZoneConvertService.convertTimeZoneForChCustomData(custData);
                        mergeCustDatatoCustRec(evalCustRec, custData);
                    }
                }

                ProcessReportDTO dto = fillEvaluationData(eval, chRecord, evalMap, layoutObject, attachMgr, req, evalCustRec);

                ProcessRepSectDTO sect1 = dto.getSectContent1();
                sect1.setDescriptionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(eval.getCommentsText())));

                if (!isNull(eval.getAttachmentGrp()) && (eval.getAttachmentGrp() > 0)) {
                    List<String> list = reportService.getAttachmentList(attachMgr,
                            new AttachmentRequestDTO("CH", "A", eval.getAttachmentGrp(), eval.getBusinessUnit()),
                            req.isPrintAttach());
                    sect1.setAttachmentNames(list);
                }


                if (serEvalList != null && !serEvalList.isEmpty()) {
                    List<String> serialList = serEvalList.stream().filter( s -> ( eval.getChLetter().equals(s.getChLetter()))).map( s -> (s.getSn())).collect(
                            Collectors.toList());
                    String serials = String.join(", ", serialList);

                    ProcessRepSectDTO sect2 = new ProcessRepSectDTO();
                    dto.setSectContent2(sect2);
                    sect2.setDescriptionText(serials);
                }

                evalData.add(dto);
            }

            List<ProcessReportExpandDTO> chEvalData = new ArrayList<>();
            for (ProcessReportDTO item : evalData) {
                ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
                chEvalData.add(exp);
            }
            chEvalDataSource = new JRBeanCollectionDataSource(chEvalData);
        }

        //CH cause/corrective action Data
        JRBeanCollectionDataSource chCcaDataSource = null;
        if ("T".equals(rptTemplate.getShowCauseCa())) {
            Map<String,String> ccaMap = reportService.getLabels(reportLabels, "cca");
            List<ProcessReportDTO> ccaData = new ArrayList<>();

            List<ChCca> ccaList = chData.getCauseCorrectiveActions();

            layoutObject = uiLayoutService.loadLayoutObject("chCauseCorrectiveAction", chRecord.getChType(),
                    chRecord.getChTypeRev(), chRecord.getBusinessUnit());

            for (ChCca cca : ccaList) {
                cca.setDateModified(dateUtils.convertToBuTimeZone(cca.getDateModified(), buTimeZoneId));
                List<UiElemRecDTO> ccaCustRec = new ArrayList<>();
                if (custRec != null && !custRec.isEmpty()) {
                    List<UiElemRecDTO> identTemp = reportService.getCustomElementsWithoutDrawerElements("chCauseCorrectiveAction","adminDrawerView",chRecord.getChType(), chRecord.getChTypeRev(), chRecord.getBusinessUnit(),custRec);
                    if (identTemp != null && !identTemp.isEmpty()) {
                        List<Long> elemList = identTemp.stream().map(item -> (item.getElementId())).collect(Collectors.toList());
                        for (UiElemRecDTO item : identTemp) {
                            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
                            ccaCustRec.add(copy);
                        }
                        List<ChCustomData> custData = customElementDAO.getChCustomElementsData(chRecord.getChsn(),
                                cca.getChLetter(), "chCauseCorrectiveAction", elemList, chRecord.getBusinessUnit());
                        custData = timeZoneConvertService.convertTimeZoneForChCustomData(custData);
                        mergeCustDatatoCustRec(ccaCustRec, custData);
                    }
                }

                ProcessReportDTO dto = fillCcaData(cca, chRecord, ccaMap, layoutObject, attachMgr, req, ccaCustRec);

                ProcessRepSectDTO sect1 = dto.getSectContent1();

                // Cause Comments
                sect1.setDescriptionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(getCauseCorrectiveActionCommentForChProcessReport(cca))));

                if (!isNull(cca.getAttachGrpCause()) && (cca.getAttachGrpCause() > 0)) {
                    List<String> list = reportService.getAttachmentList(attachMgr,
                            new AttachmentRequestDTO("CH", "A", cca.getAttachGrpCause(), cca.getBusinessUnit()),
                            req.isPrintAttach());
                    sect1.setAttachmentNames(list);
                }

                ProcessRepSectDTO sect2 = new ProcessRepSectDTO();
                dto.setSectContent2(sect2);

                sect2.setDescriptionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(cca.getCorrectiveActionDescription())));
                //"Corrective Action Comments"

                if (!isNull(cca.getAttachGrpCorr()) && (cca.getAttachGrpCorr() > 0)) {
                    List<String> list = reportService.getAttachmentList(attachMgr,
                            new AttachmentRequestDTO("CH", "A", cca.getAttachGrpCorr(), cca.getBusinessUnit()),
                            req.isPrintAttach());
                    sect2.setAttachmentNames(list);
                }

                ProcessRepSectDTO sect3 = new ProcessRepSectDTO();
                dto.setSectContent3(sect3);

                sect3.setDescriptionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(cca.getPreventiveActionDescription())));
                //"Preventative Action Comments",

                if (!isNull(cca.getAttachGrpPrev()) && (cca.getAttachGrpPrev() > 0)) {
                    List<String> list = reportService.getAttachmentList(attachMgr,
                            new AttachmentRequestDTO("CH", "A", cca.getAttachGrpPrev(), cca.getBusinessUnit()),
                            req.isPrintAttach());
                    sect3.setAttachmentNames(list);
                }

                ccaData.add(dto);
            }

            List<ProcessReportExpandDTO> chCcaData = new ArrayList<>();
            for (ProcessReportDTO item : ccaData) {
                ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
                chCcaData.add(exp);
            }
            chCcaDataSource = new JRBeanCollectionDataSource(chCcaData);
        }

        //CH Approval Data
        JRBeanCollectionDataSource chApprovalDataSource = null;
        ProcessReportDTO approvalData = new ProcessReportDTO();
        if ("T".equals(rptTemplate.getShowApprovals())) {
            List<ChAppr> chApprList = chData.getChApprovals();
            chApprList = timeZoneConvertService.convertTimeZoneForChAppr(chApprList);

            ProcessRepSectDTO sect = new ProcessRepSectDTO();
            approvalData.setSectContent1(sect);

            sect.setDescriptionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(
                    new MemoRequestDTO("CH", "A", isNull(chRecord.getApprovalMtsn()) ? 0 : chRecord.getApprovalMtsn(),
                            chRecord.getBusinessUnit()), chRecord.getBusinessUnit(), false).getMemoHtml())));

            if (!isNull(chRecord.getAttachGrpAppr()) && (chRecord.getAttachGrpAppr() > 0)) {
                List<String> list = reportService.getAttachmentList(attachMgr, new AttachmentRequestDTO("CA", "A",
                                chRecord.getAttachGrpAppr(), chRecord.getBusinessUnit()),
                        req.isPrintAttach());
                sect.setAttachmentNames(list);
            }

            if ("T".equals(rptTemplate.getShowBlankApproval()) && (isNull(chApprList) || chApprList.size() == 0)) {
                ChAppr showBlankAppr = new ChAppr();
                chApprList.add(showBlankAppr);
            }
            chApprovalDataSource = new JRBeanCollectionDataSource(chApprList);
        }

        //CH Closure Data
        JRBeanCollectionDataSource chClosureDataSource = null;
        if ( "T".equals(rptTemplate.getShowClosure())) {
            Map<String,String> closeMap = reportService.getLabels(reportLabels, "closure");
            List<ProcessReportDTO> closeData = new ArrayList<>();

            List<ChClosure> closeList = chData.getChClosures();

            layoutObject = uiLayoutService.loadLayoutObject("chClosure", chRecord.getChType(),
                    chRecord.getChTypeRev(), chRecord.getBusinessUnit());

            for (ChClosure close : closeList) {
                close.setDateModified(dateUtils.convertToBuTimeZone(close.getDateModified(), buTimeZoneId));
                List<UiElemRecDTO> closeCustRec = new ArrayList<>();
                if ( custRec != null && !custRec.isEmpty()) {
                    List<UiElemRecDTO> identTemp = reportService.getCustomElementsWithoutDrawerElements("chClosure","adminDrawerView",chRecord.getChType(), chRecord.getChTypeRev(), chRecord.getBusinessUnit(),custRec);
                    if (identTemp != null && !identTemp.isEmpty()) {
                        List<Long> elemList = identTemp.stream().map(item -> (item.getElementId())).collect(Collectors.toList());
                        for (UiElemRecDTO item : identTemp) {
                            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
                            closeCustRec.add(copy);
                        }
                        List<ChCustomData> custData = customElementDAO.getChCustomElementsData(chRecord.getChsn(),
                                close.getChLetter(), "chClosure", elemList, chRecord.getBusinessUnit());
                        custData = timeZoneConvertService.convertTimeZoneForChCustomData(custData);
                        mergeCustDatatoCustRec(closeCustRec, custData);
                    }
                }

                ProcessReportDTO dto = fillClosureData(close, chRecord, closeMap, layoutObject, attachMgr, req, closeCustRec);

                ProcessRepSectDTO sect = dto.getSectContent1();

                sect.setDescriptionText(StringHelper.replaceUnsupportedHtmlTagsInJasper(StringHelper.filterHtmlAddBodyHtml(close.getClsCommentsText())));

                if (!isNull(close.getAttachmentGrp()) && (close.getAttachmentGrp() > 0)) {
                    List<String> list = reportService.getAttachmentList(attachMgr,
                            new AttachmentRequestDTO("CH", "A", close.getAttachmentGrp(), close.getBusinessUnit()),
                            req.isPrintAttach());
                    sect.setAttachmentNames(list);
                }

                closeData.add(dto);
            }

            List<ProcessReportExpandDTO> chCloseData = new ArrayList<>();
            for (ProcessReportDTO item : closeData) {
                ProcessReportExpandDTO exp = new ProcessReportExpandDTO(item);
                chCloseData.add(exp);
            }

            chClosureDataSource = new JRBeanCollectionDataSource(chCloseData);
        }

        //CH Action History Data
        List<ChAging> actionList = complaintHandlingDAO.reportActionHistory(chRecord.getChsn(), chRecord.getBusinessUnit());
        actionList = timeZoneConvertService.convertTimeZoneForChAging(actionList);
        JRBeanCollectionDataSource chActionHistoryDataSource = new JRBeanCollectionDataSource(actionList);

        // params for report
        Map parameters = new HashMap();
        byte dearr[] = userInfo.getReportHeaderImage();
        if (dearr != null && req.isHeaderImage()) {
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        //
        parameters.put("addPageFooter", rptTemplate.getAddPageFooter());
        parameters.put("addPageHeader", rptTemplate.getAddPageHeader());
        parameters.put("attention", rptTemplate.getAttention());
        parameters.put("author", rptTemplate.getAuthor());
        parameters.put("authorTitle", rptTemplate.getAuthorTitle());
        parameters.put("businessUnit", rptTemplate.getBusinessUnit());
        parameters.put("chProcessReportPk", rptTemplate.getChProcessReportPk());
        parameters.put("closingText", rptTemplate.getClosingText());
        parameters.put("introduction", rptTemplate.getIntroductionText());
        parameters.put("reportFooter", rptTemplate.getPageFooterText());
        parameters.put("pageHeader", rptTemplate.getPageHeaderText());
        parameters.put("reportStyle", rptTemplate.getReportStyle());
        parameters.put("reportTitle", rptTemplate.getReportTitle());
        parameters.put("showActionHist", rptTemplate.getShowActionHist());
        parameters.put("showApprovals", rptTemplate.getShowApprovals());
        parameters.put("showAttention", rptTemplate.getShowAttention());
        parameters.put("showAuthor", rptTemplate.getShowAuthor());
        parameters.put("showAuthorTitle", rptTemplate.getShowAuthorTitle());
        parameters.put("showBlankApproval", rptTemplate.getShowBlankApproval());
        parameters.put("showBlankCauseCa", rptTemplate.getShowBlankCauseCa());
        parameters.put("showBlankClosure", rptTemplate.getShowBlankClosure());
        parameters.put("showBlankComplaint", rptTemplate.getShowBlankComplaint());
        parameters.put("showBlankEvaluation", rptTemplate.getShowBlankEvaluation());
        parameters.put("showBlankProduct", rptTemplate.getShowBlankProduct());
        parameters.put("showCauseCa", rptTemplate.getShowCauseCa());
        parameters.put("showClosing", rptTemplate.getShowClosing());
        parameters.put("showClosure", rptTemplate.getShowClosure());
        parameters.put("showComplaint", rptTemplate.getShowComplaint());
        parameters.put("showEvaluation", rptTemplate.getShowEvaluation());
        parameters.put("showIdentification", rptTemplate.getShowIdentification());
        parameters.put("showIntroduction", rptTemplate.getShowIntroduction());
        parameters.put("showProduct", rptTemplate.getShowProduct());
        parameters.put("showReportTitle", rptTemplate.getShowReportTitle());

        //
        parameters.put("chNumber", chRecord.getChnumber());
        parameters.put("revision", chRecord.getChRev());
        parameters.put("assignedTo", chRecord.getChWhoResp());
        parameters.put("status", chRecord.getChStatus());
        parameters.put("businessUnit", chRecord.getBusinessUnit());

        //
        parameters.put("chIdentDataSource", chIdentDataSource);

        parameters.put("chProductDataSource", chProductDataSource);

        parameters.put("chComplaintDataSource", chComplaintDataSource);

        parameters.put("chEvalDataSource", chEvalDataSource);

        parameters.put("chCcaDataSource", chCcaDataSource);

        parameters.put("ch5WhyPopUpDataSource", ch5WhyPopUpDataSource);

        parameters.put("chApprovalDataSource", chApprovalDataSource);
        if (approvalData != null && approvalData.getSectContent1() != null) {
            parameters.put("chApprovalAttachments", approvalData.getSectContent1().getAttachmentNames());
            parameters.put("chApprovalText", approvalData.getSectContent1().getDescriptionText());
        } else {
            parameters.put("chApprovalAttachments", null);
            parameters.put("chApprovalText", null);
        }
        //
        parameters.put("chClosureDataSource", chClosureDataSource);

        parameters.put("chActionHistoryDataSource", chActionHistoryDataSource);

        //create blank lines -- Currently no other way to make blank lines other then subreports
        List<BaseDTO> headerLines = new ArrayList<>();
        if (rptTemplate.getDfltLinesHeader() != null) {
            for (int i = 0; i < rptTemplate.getDfltLinesHeader(); i++) {
                headerLines.add(new BaseDTO());
            }
        }
        JRBeanCollectionDataSource headerLinesDataSource = new JRBeanCollectionDataSource(headerLines);
        parameters.put("headerLines", headerLinesDataSource);

        List<BaseDTO> bodyLines = new ArrayList<>();
        if (rptTemplate.getDfltLinesBody() != null) {
            for (int i = 0; i < rptTemplate.getDfltLinesBody(); i++) {
                bodyLines.add(new BaseDTO());
            }
        }
        JRBeanCollectionDataSource bodyLinesDataSource = new JRBeanCollectionDataSource(bodyLines);
        parameters.put("bodyLines", bodyLinesDataSource);

        List<BaseDTO> footerLines = new ArrayList<>();
        if (rptTemplate.getDfltLinesFooter() != null) {
            for (int i = 0; i < rptTemplate.getDfltLinesFooter(); i++) {
                footerLines.add(new BaseDTO());
            }
        }
        JRBeanCollectionDataSource footerLinesDataSource = new JRBeanCollectionDataSource(footerLines);
        parameters.put("footerLines", footerLinesDataSource);

        parameters.put("summary", chRecord.getChSummary());

        //
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());

        return jasperPrint;
    }

    private String getCauseCorrectiveActionCommentForChProcessReport(ChCca causeCorrectiveActionData) {
        StringBuilder causeCorrectiveActionComment =  new StringBuilder(1024);
        if(!isNullorEmpty(causeCorrectiveActionData.getCauseDescription())) {
            causeCorrectiveActionComment.append("<b>Cause Description :</b> "+ causeCorrectiveActionData.getCauseDescription() + "<br>");
        }
        if(!isNullorEmpty(causeCorrectiveActionData.getCorrectiveActionDescription())) {
            causeCorrectiveActionComment.append("<b>Corrective Action Description :</b> "+ causeCorrectiveActionData.getCorrectiveActionDescription()+ "<br>");
        }
        if(!isNullorEmpty(causeCorrectiveActionData.getPreventiveActionDescription())) {
            causeCorrectiveActionComment.append("<b>Preventive Action Description :</b> "+ causeCorrectiveActionData.getPreventiveActionDescription()+ "<br>");
        }
        return causeCorrectiveActionComment.toString();
    }

    private ReportResponseDTO fillChProcessListReport(String compiledReportFilePath, ChProcessReportRequestDTO req) throws Exception {

        Map params = new HashMap();

        byte imageHeader[] = userInfo.getReportHeaderImage();
        if (req.isHeaderImage() && imageHeader != null) {
            InputStream companyLogoStream = new ByteArrayInputStream(imageHeader);
            BufferedImage image = ImageIO.read(companyLogoStream);
            params.put("companyLogo", image);
        } else {
            params.put("companyLogo", null);
        }

        StringBuilder sb = null;

        List<ChProcessListResultDTO> chList = complaintHandlingDAO.getChProcessListResults(req.getBusinessUnit(), req.getChList(), sb);
        String buTimeZoneInfo = userInfo.getTimeZoneInfo().getTimeZone();
        for(ChProcessListResultDTO chRecord : chList) {
            chRecord.setDateCreate(dateUtils.convertToBuTimeZone(chRecord.getDateCreate(), buTimeZoneInfo));
        }
        JRBeanCollectionDataSource chSource = new JRBeanCollectionDataSource(chList);

        if (sb != null) {
            params.put("reportSql", sb.toString());
        } else {
            params.put("reportSql", "");
        }

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, params, chSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "ChProcessListReport.pdf");
        return response;
    }

    private long processReportList(long key, String type, List<String> tlist, Map<Long,List<String>> keyMap, Map<String,Long> typeMap) {
        Long found = null;
        for ( Map.Entry<Long,List<String>> entry : keyMap.entrySet() ) {
            if (entry.getValue().equals(tlist)) {
                found = entry.getKey();
            }
        }
        if (found != null) {
            typeMap.put(type, found);
        } else {
            key++;
            keyMap.put(key, tlist);
            typeMap.put(type, key);
        }
        return key;
    }

    public ChTypeReportListsResponseDTO getTypeReportLists(BusinessUnitOnlyRequestDTO req) {
        ChTypeReportListsResponseDTO response = new ChTypeReportListsResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<ChProcessReportFullDTO> temp = complaintHandlingDAO.getChProcessReportList(null, buList);
        List<String> alllist = temp.stream().map(item -> (item.getChRptType())).collect(Collectors.toList());
        response.setAlllist(alllist);

        List<Pair<String,String>> rawList = complaintHandlingDAO.getTypeReportLists(buList);

        Map<Long,List<String>> keyMap = new HashMap<>();
        Map<String,Long> typeMap = new HashMap<>();

        long key = 0;
        String lastType = "";
        List<String> tlist = null;

        for (int i = 0; i < rawList.size(); i++) {
            Pair<String,String> pair = rawList.get(i);
            if (!lastType.equals(pair.getLeft())) {
                if (tlist != null) {
                    key = processReportList(key, lastType, tlist, keyMap, typeMap);
                }
                tlist = new ArrayList<>();
                lastType = pair.getLeft();
            }
            tlist.add(pair.getRight());
        }
        if (tlist != null) {
            key = processReportList(key, lastType, tlist, keyMap, typeMap);
        }

        List<Pair<String,List<String>>> keylist = new ArrayList<>();
        for ( Map.Entry<Long,List<String>> entry : keyMap.entrySet() ) {
            Pair<String,List<String>> pair = new Pair<>(entry.getKey().toString(),entry.getValue());
            keylist.add(pair);
        }
        response.setKeylist(keylist);

        List<Pair<String,String>> typelist = new ArrayList<>();
        for ( Map.Entry<String,Long> entry : typeMap.entrySet() ) {
            Pair<String,String> pair = new Pair<>(entry.getKey(), entry.getValue().toString());
            typelist.add(pair);
        }
        response.setTypelist(typelist);

        return response;
    }

    private String getCurrentLocalDateTimeStamp() throws SQLException {
        return LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
    }

    private ReportResponseDTO fillChParetoReport(String compiledReportFilePath, ChListingReportRequestDTO request) throws Exception {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Map<String, String> columnHeaderValues = getColumnHeadersForChPareto(request.getGroupBy());

        if (request.getDateTo() != null) {
            request.setDateTo(DateUtils.getLastTimeOfDate(request.getDateTo()));
        }

        String sql = complaintHandlingDAO.prepareChParetoResultSql(request);
        List<ChParetoReportResultDTO> tParetoData = complaintHandlingDAO.getChParetoResult(request, businessUnitList);
        // combine blank if we have 2
        List<ChParetoReportResultDTO> chParetoData = new ArrayList<>();
        ChParetoReportResultDTO b = null;
        for (ChParetoReportResultDTO rec : tParetoData) {
            if ("<BLANK>".equals(rec.getGroupValue())) {
                if (b == null) {
                    b = rec;
                } else {
                    b.setCount(b.getCount() + rec.getCount());
                }
            } else {
                chParetoData.add(rec);
            }
        }
        // insert blank, if we have one, in correct position
        if (b != null) {
            int idx = 0;
            for (idx = 0; idx < chParetoData.size(); idx++) {
                ChParetoReportResultDTO rec = chParetoData.get(idx);
                if (b.getCount() >= rec.getCount()) {
                    break;
                }
            }
            chParetoData.add(idx, b);
        }
        JRBeanCollectionDataSource chParetoGroupDataSource = new JRBeanCollectionDataSource(chParetoData);

        Map params = new HashMap();
        String dateRange = formatStringForReport(request.getDateFrom(), request.getDateTo());
        params.put("reportHeader", "CH Pareto");
        params.put("dateRange", dateRange);
        params.put("groupByName", columnHeaderValues.get("columnHeader2"));
        params.put("columnHeader1", columnHeaderValues.get("columnHeader1"));
        params.put("columnHeader2", columnHeaderValues.get("columnHeader2"));
        params.put("columnHeader3", columnHeaderValues.getOrDefault("columnHeader3", null));
        params.put("sqlQuery", sql);
        params.put("showSql", request.isShowSql());
        params.put("chParetoGroupDataSource", chParetoGroupDataSource);

        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, params,
                "report".equals(request.getReportOption())
                        ? new JREmptyDataSource()
                        : chParetoGroupDataSource);
        System.out.println("Report filling time : " + (System.currentTimeMillis() - start));
        ReportResponseDTO response = new ReportResponseDTO();
        reportService.exportToPdf(jasperPrint, response, "ChPareto.pdf");
        return response;
    }

    private Map<String, String> getColumnHeadersForChPareto(String groupBy) {
        Map<String, String> columnHeaders = new HashMap<>();
        columnHeaders.put("columnHeader1", "Complaint Count");
        switch (groupBy) {
            case "partNumber":
                columnHeaders.put("columnHeader2", "Part Number");
                columnHeaders.put("columnHeader3", "Description");
                break;
            case "causeCode":
                columnHeaders.put("columnHeader2", "Cause Code");
                columnHeaders.put("columnHeader3", "Description");
                break;
            case "project":
                columnHeaders.put("columnHeader2", "Project");
                break;
            case "contract":
                columnHeaders.put("columnHeader2", "Contract");
                break;
            case "productGroup":
                columnHeaders.put("columnHeader2", "product Group");
                break;
            case "productSubgroup":
                columnHeaders.put("columnHeader2", "Product Sub Group");
                break;
            case "complaintCode":
                columnHeaders.put("columnHeader2", "Complaint Code");
                columnHeaders.put("columnHeader3", "Description");
                break;
            case "conclusionCode":
                columnHeaders.put("columnHeader2", "Conclusion Code");
                break;
            case "resultCode":
                columnHeaders.put("columnHeader2", "Result Code");
                break;
            case "customer":
                columnHeaders.put("columnHeader2", "Customer");
                columnHeaders.put("columnHeader3", "Description");
                break;
            default:
                break;
        }
        return columnHeaders;
    }

    private String formatStringForReport(Date dateFrom, Date dateTo) {
        DateFormat dateFormat = new SimpleDateFormat("MM/dd/yyyy");
        String dateToString = isNull(dateFrom) ? "        " : dateFormat.format(dateFrom);
        String dateFromString = isNull(dateTo) ? "        " : dateFormat.format(dateTo);
        return dateToString + " TO " + dateFromString;
    }

}
