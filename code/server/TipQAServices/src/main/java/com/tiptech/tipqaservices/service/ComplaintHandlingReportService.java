// LINT_TAG C9EA5319C770A13A03E9894271C99E4915C006380B5F4BD9C593A5DBB101A71B
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProcessReport;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChSerialProduct;
import com.tiptech.tipqadatamodel.domain.ChStandardLetter;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChListingResultDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessListResultDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.ChToCAResultDTO;
import com.tiptech.tipqadatamodel.dto.ChToNcResultDTO;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.ChLetterReportDetailDTO;
import com.tiptech.tipqaservices.dto.ChLetterReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChListingReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChProcessReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChToRelationReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeReportListsResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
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

//    @Autowired
//    private CustomElementDAO customElementDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ServletContext context;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UserInfo userInfo;

    public ReportResponseDTO getLetterReport(ChLetterReportRequestDTO req) throws Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "chLetter" + File.separator + "chLetter.jasper";
        response = fillChLetterReport(compiledReportFilePath, req);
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
//    public ReportResponseDTO getParetoReport(ChParetoReportRequestDTO req) throws Exception {
//        ReportResponseDTO response = new ReportResponseDTO();
//        String webAppContextPath = context.getRealPath("");
//        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"chPareto" + File.separator + "chPareto.jasper";
//        response = fillChParetoReport(compiledReportFilePath, req);
//        return response;
//    }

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

    @Transactional
    public ReportResponseDTO getProcessReport(ChProcessReportRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();

        ReportResponseDTO response = new ReportResponseDTO();

        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator + "chProcess" + File.separator;
        if ("listOfAllCh".equals(req.getReportOption())) {
            compiledReportFilePath = compiledReportFilePath + "chProcessListing.jasper";
            response = this.fillChProcessListReport(session, compiledReportFilePath, req);
        } else {
            compiledReportFilePath = compiledReportFilePath + "chProcess.jasper";

            List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(session, req.getBusinessUnit());

            ChProcessReport t = complaintHandlingDAO.getChProcessReport(session, req.getReportType(), buList);
            ChProcessReportFullDTO rptTemplate = new ChProcessReportFullDTO();
            PropertyHelper.copyProperties(t, rptTemplate);

            if ("T".equals(rptTemplate.getAddPageHeader())) {
                rptTemplate.setPageHeaderText(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(session,
                        new MemoRequestDTO("CH", "A",
                                isNull(rptTemplate.getPageHeaderMtsn()) ? 0 : rptTemplate.getPageHeaderMtsn(),
                                rptTemplate.getBusinessUnit()), rptTemplate.getBusinessUnit(), false).getMemoHtml()));
            }
            if ("T".equals(rptTemplate.getShowIntroduction())) {
                rptTemplate.setIntroductionText(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(session,
                        new MemoRequestDTO("CA", "A", isNull(rptTemplate.getIntroductionMtsn()) ? 0 : rptTemplate.getIntroductionMtsn(),
                                rptTemplate.getBusinessUnit()), rptTemplate.getBusinessUnit(), false).getMemoHtml()));
            }
            if ("T".equals(rptTemplate.getAddPageFooter())) {
                rptTemplate.setPageFooterText(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(session,
                        new MemoRequestDTO("CA", "A",
                                isNull(rptTemplate.getPageFooterMtsn()) ? 0 : rptTemplate.getPageFooterMtsn(),
                                rptTemplate.getBusinessUnit()), rptTemplate.getBusinessUnit(), false).getMemoHtml()));
            }
            if ("T".equals(rptTemplate.getShowClosing())) {
                rptTemplate.setClosingText(StringHelper.filterHtmlAddBodyHtml(memoService.getMemoText(session,
                        new MemoRequestDTO("CA", "A", isNull(rptTemplate.getClosingMtsn()) ? 0 : rptTemplate.getClosingMtsn(),
                                rptTemplate.getBusinessUnit()), rptTemplate.getBusinessUnit(), false).getMemoHtml()));
            }

            if (req.getChList().size() == 1) {
                AttachmentManager attachMgr = new AttachmentManager();
                JasperPrint jasperPrint = this.fillChProcessReport(session, compiledReportFilePath, req, req.getChList().get(0), rptTemplate, attachMgr);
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
                        JasperPrint jasperPrint = this.fillChProcessReport(session, compiledReportFilePath, req, chsn,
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
                            throw new IOException("No write permission");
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

        String s = "<html><body>";
        String e = "</body></html>";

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
        if ("T".equals(let.getShowClosing()) && let.getClosingMtsn() > 0) {
            MemoRequestDTO mreq = new MemoRequestDTO("CH", null, let.getClosingMtsn());
            MemoResponseDTO dto = memoService.getMemoText(mreq, let.getBusinessUnit());
            params.put("closing", s + dto.getMemoHtml() + e);
        } else {
            params.put("closing", null);
        }
        if ("T".equals(let.getShowIntroduction()) && let.getIntroductionMtsn() > 0) {
            MemoRequestDTO mreq = new MemoRequestDTO("CH", null, let.getIntroductionMtsn());
            MemoResponseDTO dto = memoService.getMemoText(mreq, let.getBusinessUnit());
            params.put("introduction", s + dto.getMemoHtml() + e);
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
                detail.setProductComments(s + dto.getMemoHtml() + e);
            }
            detail.setChLetter(chProd.getChLetter());
            detail.setPartNumber(chProd.getPartNumber());
            detail.setLotNumber(chProd.getLotNumber());
            ChEvaluation eval = complaintHandlingDAO.getChEvaluationLetter(chProd.getChsn(), chProd.getBusinessUnit(),
                    chProd.getChLetter());
            if ("T".equals(let.getShowInvestigationSummary()) && eval != null && eval.getEvaluationMtsn() > 0) {
                MemoRequestDTO mreq = new MemoRequestDTO("CH", null, eval.getEvaluationMtsn());
                MemoResponseDTO dto = memoService.getMemoText(mreq, eval.getBusinessUnit());
                detail.setInvestigationSummary(s + dto.getMemoHtml() + e);
            }
            List<ChSerialProduct> serProdList = complaintHandlingDAO.getChSerialProductList(chProd.getChsn(), chProd.getChLetter(), chProd.getBusinessUnit());
            List<String> serNums = serProdList.stream().map(item -> (item.getSn())).collect(Collectors.toList());
            String serialMemo = String.join(", ", serNums);
            detail.setSerialNumbers(serialMemo);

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

        List<ChToNcResultDTO> chList = complaintHandlingDAO.getChToNcListingResults(req.getBusinessUnit(), req.getChnumber(), req.getLocation(), chTypeList, sb);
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

    public JasperPrint fillChProcessReport (Session session, String compiledReportFilePath, ChProcessReportRequestDTO req,
                             Long chsn, ChProcessReportFullDTO rptTemplate, AttachmentManager attachMgr) throws Exception {

//        ChIdentification chRecord = complaintHandlingDAO.getChRecord(session, chsn, req.getBusinessUnit());
//        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
//        ChType chType = complaintHandlingDAO.getChType(session, chRecord.getChType(), chRecord.getChTypeRev(), chRecord.getBusinessUnit());
//        String chnumber = chRecord.getChnumber();
//        String webAppContextPath = context.getRealPath("");
//        String fileForLabels =
//                webAppContextPath + File.separator + "WEB-INF" + File.separator + "reports" + File.separator +
//                        "chProcess" + File.separator + "chProcess.properties";
//        Map<String, String> reportLabels = reportService.getLabelsForReport(fileForLabels);

        // get assigned custom data elements
//        List<UiElemRecDTO> custRec = customElementDAO.getChCustomElementsData(session, caRecord.getCaType(),
//                caRecord.getTypeRev(), caRecord.getBusinessUnit());
        // get actual data provided, if any
//        List<CaCustomData> custData = customElementDAO.getCaCustomElementsData(session, caRecord.getCasn(),
//                caRecord.getBusinessUnit());

        //CA Report Header Data
//        ArrayList<LabelValuePairDTO> headerContents = new ArrayList<>();
//        fillHeaderContents(headerContents, caRecord);
//        JRBeanCollectionDataSource headerDataSource = new JRBeanCollectionDataSource(headerContents);
//
//        DeepCopyViaJackson deepCopy = new DeepCopyViaJackson();

        //CA Identification Data
//        List<UiElemRecDTO> identTemp = custRec.stream().filter(item -> "caIdentification".equals(item.getScreenName())).collect(
//                Collectors.toList());
//        List<UiElemRecDTO> identCustRec = new ArrayList<>();
//        for (UiElemRecDTO item : identTemp) {
//            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
//            identCustRec.add(copy);
//        }
//        mergeCustDatatoCustRec(identCustRec, custData);
//        List<CaProcessReportDTO> response = new ArrayList<>();
//        fillIdentificationData(session, response, caRecord, reportLabels, attachMgr, request, identCustRec);
//        List<CaProcessReportExpandDTO> caIdentData = new ArrayList<>();
//        for (CaProcessReportDTO item : response) {
//            CaProcessReportExpandDTO exp = new CaProcessReportExpandDTO(item);
//            caIdentData.add(exp);
//        }
//        JRBeanCollectionDataSource caIdentDataSource = new JRBeanCollectionDataSource(caIdentData);

        //CA Discrepancy Data
//        JRBeanCollectionDataSource caDiscrepancyDataSource = null;
//        if ("T".equals(reportType.getShowDiscrepancy())) {
//            List<CaProcessReportDTO> caDiscrepancyData = new ArrayList<>();
//            List<UiElemRecDTO> discTemp = custRec.stream().filter(item -> "caDiscrepancy".equals(item.getScreenName())).collect(Collectors.toList());
//            List<UiElemRecDTO> discrepancyCustRec = new ArrayList<>();
//            for (UiElemRecDTO item : discTemp) {
//                UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
//                discrepancyCustRec.add(copy);
//            }
//            fillCaDiscrepancyData(session, caDiscrepancyData, caRecord, reportLabels, attachMgr, request, discrepancyCustRec,
//                    custData);
//            List<CaProcessReportExpandDTO> caDiscData = new ArrayList<>();
//            for (CaProcessReportDTO item : caDiscrepancyData) {
//                CaProcessReportExpandDTO exp = new CaProcessReportExpandDTO(item);
//                caDiscData.add(exp);
//            }
//            caDiscrepancyDataSource = new JRBeanCollectionDataSource(caDiscData);
//        }

        //CA cause/corrective action Data
//        ArrayList<CaProcessReportDTO> caCauseCorrectiveData = new ArrayList<>();
//        List<UiElemRecDTO> causeTemp = custRec.stream().filter(item -> "caCauseCorrectiveAction".equals(item.getScreenName())).collect(Collectors.toList());
//        List<UiElemRecDTO> causeCustRec = new ArrayList<>();
//        for (UiElemRecDTO item : causeTemp) {
//            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
//            causeCustRec.add(copy);
//        }
//        fillCaCauseCorrectiveData(session, caCauseCorrectiveData, caRecord, reportLabels, attachMgr, request, causeCustRec, custData);
//        if ("T".equals(reportType.getShowBlankWca()) && (isNull(
//                caCauseCorrectiveData) || caCauseCorrectiveData.size() == 0)) {
//            CaProcessReportDTO showBlankWca = new CaProcessReportDTO();
//            caCauseCorrectiveData.add(showBlankWca);
//        }
//        List<CaProcessReportExpandDTO> caCauseData = new ArrayList<>();
//        for (CaProcessReportDTO item : caCauseCorrectiveData) {
//            CaProcessReportExpandDTO exp = new CaProcessReportExpandDTO(item);
//            caCauseData.add(exp);
//        }
//        JRBeanCollectionDataSource caCauseCorrectiveDataSource = new JRBeanCollectionDataSource(caCauseData);

        //CA Followup data
//        ArrayList<CaProcessReportDTO> ncFollowupData = new ArrayList<>();
//        List<UiElemRecDTO> followTemp = custRec.stream().filter(item -> "caFollowUp".equals(item.getScreenName())).collect(Collectors.toList());
//        List<UiElemRecDTO> followCustRec = new ArrayList<>();
//        for (UiElemRecDTO item : followTemp) {
//            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
//            followCustRec.add(copy);
//        }
//        fillFollowUpDate(session, ncFollowupData, caRecord, reportLabels, attachMgr, request, followCustRec, custData);
//        List<CaProcessReportExpandDTO> caFollowData = new ArrayList<>();
//        for (CaProcessReportDTO item : ncFollowupData) {
//            CaProcessReportExpandDTO exp = new CaProcessReportExpandDTO(item);
//            caFollowData.add(exp);
//        }
//        JRBeanCollectionDataSource caFollowupDataSource = new JRBeanCollectionDataSource(caFollowData);

        //CA Approval Data
//        List<CaAppr> approvalRows = new ArrayList<>();
//        CaProcessReportDTO approvalData = fillApprovalData(session, approvalRows, caRecord, attachMgr, request);
//        if ("T".equals(reportType.getShowBlankWa()) && (isNull(approvalRows) || approvalRows.size() == 0)) {
//            CaAppr showBlankAppr = new CaAppr();
//            approvalRows.add(showBlankAppr);
//        }
//        JRBeanCollectionDataSource caApprovalDataSource = new JRBeanCollectionDataSource(approvalRows);
//        List<String> caApprovalAttachments = approvalData.getSectContent1().getAttachmentNames();


        //CA Closure Data
//        ArrayList<CaProcessReportDTO> caClosureData = new ArrayList<>();
//        List<UiElemRecDTO> closeTemp = custRec.stream().filter(item -> "caClosure".equals(item.getScreenName())).collect(Collectors.toList());
//        List<UiElemRecDTO> closeCustRec = new ArrayList<>();
//        for (UiElemRecDTO item : closeTemp) {
//            UiElemRecDTO copy = (UiElemRecDTO) deepCopy.deepCopy(item, UiElemRecDTO.class);
//            closeCustRec.add(copy);
//        }
//        fillCaClosure(session, caClosureData, caRecord, reportLabels, attachMgr, request, closeCustRec, custData);
//        if ("T".equals(reportType.getShowBlankWcl()) && (isNull(caClosureData) || caClosureData.size() == 0)) {
//            CaProcessReportDTO showBlankCls = new CaProcessReportDTO();
//            caClosureData.add(showBlankCls);
//        }
//        List<CaProcessReportExpandDTO> caCloseData = new ArrayList<>();
//        for (CaProcessReportDTO item : caClosureData) {
//            CaProcessReportExpandDTO exp = new CaProcessReportExpandDTO(item);
//            caCloseData.add(exp);
//        }
//        JRBeanCollectionDataSource caClosureDataSource = new JRBeanCollectionDataSource(caCloseData);

        //CA Action History Data
//        List<CaAging> actionHistoryData = fillActionHistory(session, caRecord);
//        JRBeanCollectionDataSource caActionHistoryDataSource = new JRBeanCollectionDataSource(actionHistoryData);

        //CA Task Plan Data
//        ArrayList<CaTaskPlanReportDTO> caTaskPlanData = new ArrayList<>();
//        fillTaskPlanData(session, caTaskPlanData, caRecord, attachMgr, request);
//        JRBeanCollectionDataSource caTaskPlanDataSource = caTaskPlanData.size() > 0 ? new JRBeanCollectionDataSource(
//                caTaskPlanData) : null;


        Map parameters = new HashMap();
//        byte dearr[] = userInfo.getReportHeaderImage();
//        if (dearr != null && request.isHeaderImage()) {
//            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
//            BufferedImage image = ImageIO.read(companyLogoStream);
//            parameters.put("companyLogo", image);
//        }
//        //
//        parameters.put("reportHeader", "T".equals(reportType.getAddPageHeader()) ? reportType.getPageHeaderText() : "");
//        parameters.put("introductionTitle",
//                "T".equals(reportType.getShowReportTitle()) ? reportType.getReportTitle() : "");
//        parameters.put("introductionAttention",
//                "T".equals(reportType.getShowAttention()) ? reportType.getAttention() : "");
//        parameters.put("introduction", "T".equals(reportType.getShowIntroMtsn()) ? reportType.getIntroText() : "");
//        if ("N".equals(reportType.getCaRptIntExt()) && !StringHelper.isNullorEmpty(caRecord.getCaSupplier())) {
//            GVendor supplier = gVendorDAO.getGVendor(caRecord.getCaSupplier(), caRecord.getBusinessUnit());
//            if (supplier != null) {
//                parameters.put("supplierName", supplier.getVName());
//            }
//            if (!StringHelper.isNullorEmpty(caRecord.getSiteCode())) {
//                SiteDetailsResultDTO site = supplierMasterDAO.getSiteDetails(session, caRecord.getBusinessUnit(),
//                        caRecord.getCaSupplier(), caRecord.getSiteCode());
//                String address = "";
//                if (site != null) {
//                    if (!StringHelper.isNullorEmpty(site.getAdd1())) {
//                        address = site.getAdd1();
//                    }
//                    if (!StringHelper.isNullorEmpty(site.getAdd2())) {
//                        if (address.length() > 0) {
//                            address = address.concat("<br>");
//                        }
//                        address = address.concat(site.getAdd2());
//                    }
//                    if (!StringHelper.isNullorEmpty(site.getAdd3())) {
//                        if (address.length() > 0) {
//                            address = address.concat("<br>");
//                        }
//                        address = address.concat(site.getAdd3());
//                    }
//                    parameters.put("supplierState", (StringHelper.isNullorEmpty(
//                            site.getCity()) ? "" : site.getCity() + ", ") + (StringHelper.isNullorEmpty(
//                            site.getState()) ? "" : site.getState() + " ") + (StringHelper.isNullorEmpty(
//                            site.getZip()) ? "" : site.getZip()));
//                }
//                parameters.put("supplierAddress", address);
//            }
//        }
//        //
//        parameters.put("closingAuthor", "T".equals(reportType.getShowAuthor()) ? reportType.getAuthor() : "");
//        parameters.put("closingTitle", "T".equals(reportType.getShowAuthTile()) ? reportType.getAuthTitle() : "");
//        parameters.put("closingText", "T".equals(reportType.getShowCloseMtsn()) ? reportType.getCloseText() : "");
//        parameters.put("reportFooter", "T".equals(reportType.getAddPageFooter()) ? reportType.getPageFooterText() : "");
//        //
//        parameters.put("caNumber", caRecord.getCanumber());
//        parameters.put("revision", caRecord.getCaRev());  // not in report
//        parameters.put("assignedTo", caRecord.getCaWhoResp());  // not in report
//        parameters.put("initiatedBy", caRecord.getCaInspector());  // not in report
//        parameters.put("status", caRecord.getCaStatus());  // not in report
//        parameters.put("businessUnit", caRecord.getBusinessUnit());  // not in report
//        parameters.put("caQty", caRecord.getCaLotQty());  // not in report
//
//        parameters.put("printUseRiskAssessment", "T".equals(caType.getUseRiskAssessment()));
//        parameters.put("printContainment", "T".equals(caType.getContainment()));
//        parameters.put("printEmergencyResponse", "T".equals(caType.getEmergencyResponse()));
//        parameters.put("printEffectiveness", "T".equals(caType.getEffectiveness()));
//        //
//        parameters.put("headerDataSource", headerDataSource);
//        parameters.put("caIdentDataSource", caIdentDataSource);
//        if ("T".equals(reportType.getShowDiscrepancy())) {
//            parameters.put("caDiscrepancyDataSource", caDiscrepancyDataSource);
//        }
//        if ("T".equals(reportType.getShowCauseCa())) {
//            parameters.put("caCauseCorrectiveDataSource", caCauseCorrectiveDataSource);
//        }
//        //Multiple ncApprovalData
//        if ("T".equals(reportType.getShowApprovals())) {
//            parameters.put("caApprovalsDataSource", caApprovalDataSource);
//            parameters.put("caApprovalAttachments", caApprovalAttachments);
//            parameters.put( "caApprovalText", approvalData.getSectContent1().getDescriptionText());
//        }
//        //
//        if ("T".equals(reportType.getShowFollowup())) {
//            parameters.put("caFollowupDataSource", caFollowupDataSource);
//        }
//        if ("T".equals(reportType.getShowClosure())) {
//            parameters.put("caClosureDataSource", caClosureDataSource);
//        }
//        if ("T".equals(reportType.getShowActionHist())) {
//            parameters.put("caActionHistoryDataSource", caActionHistoryDataSource);
//        }
//        parameters.put("caTaskPlanDataSource", caTaskPlanDataSource);
//        //create blank lines -- Currently no other way to make blank lines other then subreports
//        List<BaseDTO> headerLines = new ArrayList<>();
//        if (reportType.getDfltLinesHeader() != null) {
//            for (int i = 0; i < reportType.getDfltLinesHeader(); i++) {
//                headerLines.add(new BaseDTO());
//            }
//        }
//        JRBeanCollectionDataSource headerLinesDataSource = new JRBeanCollectionDataSource(headerLines);
//        parameters.put("headerLines", headerLinesDataSource);
//        List<BaseDTO> bodyLines = new ArrayList<>();
//        if (reportType.getDfltLinesBody() != null) {
//            for (int i = 0; i < reportType.getDfltLinesBody(); i++) {
//                bodyLines.add(new BaseDTO());
//            }
//        }
//        JRBeanCollectionDataSource bodyLinesDataSource = new JRBeanCollectionDataSource(bodyLines);
//        parameters.put("bodyLines", bodyLinesDataSource);
//        parameters.put("bodyLines1", bodyLinesDataSource.cloneDataSource());
//        parameters.put("bodyLines2", bodyLinesDataSource.cloneDataSource());
//        parameters.put("bodyLines3", bodyLinesDataSource.cloneDataSource());
//        parameters.put("bodyLines4", bodyLinesDataSource.cloneDataSource());
//        parameters.put("bodyLines5", bodyLinesDataSource.cloneDataSource());
//        List<BaseDTO> footerLines = new ArrayList<>();
//        if (reportType.getDfltLinesFooter() != null) {
//            for (int i = 0; i < reportType.getDfltLinesFooter(); i++) {
//                footerLines.add(new BaseDTO());
//            }
//        }
//        JRBeanCollectionDataSource footerLinesDataSource = new JRBeanCollectionDataSource(footerLines);
//        parameters.put("footerLines", footerLinesDataSource);
//        parameters.put("summary", caRecord.getCaSummary());
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters,
                new JREmptyDataSource());

        return jasperPrint;
    }

    private ReportResponseDTO fillChProcessListReport(Session session, String compiledReportFilePath, ChProcessReportRequestDTO req) throws Exception {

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
        if (req.isShowSql()) {
            sb = new StringBuilder(768);
        }

        List<ChProcessListResultDTO> chList = complaintHandlingDAO.getChProcessListResults(session, req.getBusinessUnit(), req.getChList(), sb);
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
}