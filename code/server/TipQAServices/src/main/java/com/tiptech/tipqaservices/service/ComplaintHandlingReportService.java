// LINT_TAG 299EF3CC269DE4A4905B581478045642EBBE5D1BDFCD9A9EFFED16A511CC6A93
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.ComplaintHandlingDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChSerialProduct;
import com.tiptech.tipqadatamodel.domain.ChStandardLetter;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.dto.ChListingResultDTO;
import com.tiptech.tipqadatamodel.dto.ChToCAResultDTO;
import com.tiptech.tipqadatamodel.dto.ChToNcResultDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ChLetterReportDetailDTO;
import com.tiptech.tipqaservices.dto.ChLetterReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChListingReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChToRelationReportRequestDTO;
import com.tiptech.tipqaservices.dto.ChTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ChTypeRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.commons.lang3.StringUtils;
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
import java.io.InputStream;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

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
    private CustomerDAO customerDAO;

    @Autowired
    private MemoService memoService;

    @Autowired
    private ReportService reportService;

    @Autowired
    private ServletContext context;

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
}