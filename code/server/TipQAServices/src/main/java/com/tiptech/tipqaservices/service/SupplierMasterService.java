// LINT_TAG 55556E696D3A97E19AF1B692DE2DEBD01D7CA3E23ED473EE6FE985A21232A68C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DMRepositoryDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.DmReleasedDAO;
import com.tiptech.tipqadatamodel.dao.GCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GDllCodesDAO;
import com.tiptech.tipqadatamodel.dao.GDmVendorRelDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GVendorReportSetupDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSitesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSubtiersDAO;
import com.tiptech.tipqadatamodel.dao.GVendorSurveyDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.PoLineItemDAO;
import com.tiptech.tipqadatamodel.dao.QicRanksDAO;
import com.tiptech.tipqadatamodel.dao.RiRecordDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SrCommodityStatusDAO;
import com.tiptech.tipqadatamodel.dao.SrPartNumberStatusDAO;
import com.tiptech.tipqadatamodel.dao.SrSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterHistDAO;
import com.tiptech.tipqadatamodel.dao.SupplierPartCertificationsDAO;
import com.tiptech.tipqadatamodel.dao.SupplierProcessCapabilityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRatingDAO;
import com.tiptech.tipqadatamodel.dao.SupplierRecoveryDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.dao.ZNextIdDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.DmAging;
import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmReleased;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorProcess;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorHist;
import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.domain.GVendorSubtiers;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.domain.SrPCodes;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrQicRanksAudit;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrStatChange;
import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.dto.DmVendorRelValidationRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMRepositoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMRepositoryResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentListResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.EffectiveDateFlagsResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GBusinessUnitResponseDTO;
import com.tiptech.tipqadatamodel.dto.GVendorRequestDTO;
import com.tiptech.tipqadatamodel.dto.GVendorResultDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.ProcessCapabilityDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqadatamodel.dto.SRVendorRateQmDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsRequestDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.dto.SmAddressHistory;
import com.tiptech.tipqadatamodel.dto.SmCommodityStatusHistory;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SmCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SmCurrentRatingHistory;
import com.tiptech.tipqadatamodel.dto.SmDocumentHistory;
import com.tiptech.tipqadatamodel.dto.SmPartCertificationHistory;
import com.tiptech.tipqadatamodel.dto.SmPartStatusHistory;
import com.tiptech.tipqadatamodel.dto.SmProcessCapabilityHistory;
import com.tiptech.tipqadatamodel.dto.SmReportSetupHistory;
import com.tiptech.tipqadatamodel.dto.SmSupplierStatusHistory;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrCommodityStatusSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.SrQICRanksPreviewDTO;
import com.tiptech.tipqadatamodel.dto.SrQICRanksPreviewRequestDTO;
import com.tiptech.tipqadatamodel.dto.SrQICRanksPreviewResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierAddDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierDeleteDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierHistory;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListItemDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierBySiteCodeDTO;
import com.tiptech.tipqadatamodel.dto.SupplierContactDTO;
import com.tiptech.tipqadatamodel.dto.SupplierDefaultResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierHistory;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMasterAssocitedDocumentsForReportDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDetails;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryDocTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierRecoveryList;
import com.tiptech.tipqadatamodel.dto.SupplierStatusDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSurveyResultsHistory;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ValidateGVendorsRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorContactDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorReportSetupSaveResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyCreateOrUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyRequestDTO;
import com.tiptech.tipqadatamodel.dto.VendorSurveyResponseDTO;
import com.tiptech.tipqadatamodel.dto.ZNextIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.ZNextIdResultDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.EMAIL_TYPE;
import com.tiptech.tipqadatamodel.util.EnumTypes.MODULE_NAME;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.BaseSupplierChildHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierHistoryRequestDTO;
import com.tiptech.tipqaservices.dto.BaseSupplierRequestDTO;
import com.tiptech.tipqaservices.dto.CodeRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ProcessCapabilityUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ProcessCodeListDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.SiteDetailsListResultDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksAuditRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksAuditResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksResponseDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SrQICRanksSaveResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierBySiteCodeResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierDefaultContactRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierDefaultContactResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierListRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierProcessCapabilityListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierRatingDTO;
import com.tiptech.tipqaservices.dto.SupplierRecoveryRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeListDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusListResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierStatusUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ValidateGVendorsResponseDTO;
import com.tiptech.tipqaservices.dto.VendorContactInfoRequestDTO;
import com.tiptech.tipqaservices.dto.DynamicReportColumnDTO;
import com.tiptech.tipqaservices.dto.DynamicReportDataDTO;
import com.tiptech.tipqaservices.dto.DynamicReportRequestDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;

import java.math.RoundingMode;
import java.text.DateFormat;
import java.text.SimpleDateFormat;

import org.apache.commons.io.FileUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.sql.Clob;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.zip.ZipOutputStream;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
@Service( value = "SupplierMasterService" )
@Scope( "singleton" )
public class SupplierMasterService {

    final static Logger logger = LogManager.getLogger( SupplierMasterService.class );

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private DMTypeDAO dmTypeDAO;

    @Autowired
    private SupplierMasterDAO supplierMasterDAO;

    @Autowired
    private com.tiptech.tipqaservices.service.featureflag.FeatureFlagService featureFlagService;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private PoLineItemDAO poLineItemDAO;

    @Autowired
    private QicRanksDAO qicRanksDAO;

    @Autowired
    private RiRecordDAO riRecordDAO;

    @Autowired
    private SrSetupDAO srSetupDAO;

    @Autowired
    private SupplierRatingService supplierRatingService;

    @Autowired
    private GVendorSitesDAO gVendorSitesDAO;

    @Autowired
    private GVendorSubtiersDAO gVendorSubtierDAO;

    @Autowired
    private DynamicReportService dynamicReportService;

    @Autowired
    private MemoService memoService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GVendorSurveyDAO gVendorSurveyDAO;

    @Autowired
    private GVendorReportSetupDAO gVendorReportSetupDAO;

    @Autowired
    private SupplierRecoveryDAO supplierRecoveryDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;

    @Autowired
    private SupplierProcessCapabilityDAO supplierProcessCapabilityDAO;

    @Autowired
    private GDllCodesDAO gDllCodesDao;

    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDao;

    @Autowired
    private SrPartNumberStatusDAO srPartNumberStatusDAO;

    @Autowired
    private SrCommodityStatusDAO srCommodityStatusDAO;

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    @Autowired
    DMDocumentDAO dmDocumentDAO;

    @Autowired
    DMRepositoryDAO dmRepositoryDAO;

    @Autowired
    GDmVendorRelDAO gDmVendorRelDAO;

    @Autowired
    DmReleasedDAO dmReleasedDAO;

    @Autowired
    QueryService queryService;

    @Autowired
    private GVendorSubtiersDAO gVendorSubtiersDAO;
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SupplierCategoryService supplierCategoryService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UtilService utilService;

    @Autowired
    ZNextIdDAO zNextIdDAO;
    
    @Autowired
    private ReportService reportService;

    @Autowired
    private ServletContext context;

    @Autowired
    SupplierPartCertificationsDAO supplierPartCertificationsDAO;
    
    @Autowired
    SupplierRatingDAO supplierRatingDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private ValidationService validationService;

    @Autowired
    private InterfaceService interfaceService;
    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private SupplierMasterHistDAO supplierMasterHistDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private NextDateInRange nextDateInRange;

    @Autowired
    UserService userService;

    private void enterpriseId(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables, int varArg) {
        List<String> columns = new ArrayList<>();
        columns.add("G_VENDOR_SITES.ENTID_D_CAGE_CODE");
        columns.add("G_VENDOR_SITES.ENTID_LB_ANSI_TI_220");
        columns.add("G_VENDOR_SITES.ENTID_LD_DO_DAAC");
        columns.add("G_VENDOR_SITES.ENTID_LH_EHIBCC");
        columns.add("G_VENDOR_SITES.ENTID_UN_DUNS");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_0");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_1");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_2");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_3");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_4");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_5");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_6");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_7");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_8");
        columns.add("G_VENDOR_SITES.ENTID_EAN_UCC_9");
        String key = "QBSMenterpriseId" + Integer.toString(varArg);
        queryService.textSpecial(columns, sql, curr, variables, key);
        return;
    }
    
    private void subtierSupplier(StringBuilder sql, QuerySpecificDTO curr) {
        QOperation op = curr.getOp();
        String template = op.getTemplate();
        template = template.replace("col", "V_NUMBER");
        if (!isNull(curr.getValues())) {
            String temp = ((String) curr.getValues().get(0)).replace("'", "''");
            template = template.replace("snip", temp);
        }

        if ("5".equals(op.getId()) ) {
            sql.append("G_VENDOR.V_NUMBER NOT IN \n");
            sql.append("    (SELECT V_NUMBER FROM G_VENDOR_SITES \n");
            sql.append("     WHERE G_VENDOR_SITES_PK IN \n");
            sql.append("        (SELECT G_VENDOR_SITES_PK FROM G_VENDOR_SUBTIERS)) \n");
        }
        else {
            sql.append("G_VENDOR.V_NUMBER IN \n");
            sql.append("    (SELECT V_NUMBER FROM G_VENDOR_SITES \n");
            sql.append("     WHERE G_VENDOR_SITES_PK IN \n");
            sql.append("        (SELECT G_VENDOR_SITES_PK FROM G_VENDOR_SUBTIERS \n");
            sql.append("         WHERE G_VENDOR_PK IN \n");
            sql.append("            (SELECT G_VENDOR_PK FROM G_VENDOR \n");
            sql.append("             WHERE BUSINESS_UNIT IN ( :buList ) \n");
            sql.append("             AND ").append(template).append(" ))) \n");
        }
    }
            
    private void specialHandlingJoins(QueryOptionsDTO qOptions) {
        List<String> joins = qOptions.getJoins();
        List<QuerySpecificDTO> specs = qOptions.getSpecialRequests();

        for(QuerySpecificDTO entry : specs) {

            switch(entry.getName()) {
                case "SHAND_PART_NUMBER":
                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN SR_PART_NUMBER_STATUS ")) {
                        String join = " LEFT JOIN SR_PART_NUMBER_STATUS ON G_VENDOR.V_NUMBER = SR_PART_NUMBER_STATUS.SUPPLIER_NUMBER AND G_VENDOR.BUSINESS_UNIT = SR_PART_NUMBER_STATUS.BUSINESS_UNIT ";
                        joins.add(join);
                    }

                    if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN SR_PN_CERT ")) {
                        String join = " LEFT JOIN SR_PN_CERT ON G_VENDOR.V_NUMBER = SR_PN_CERT.SUPPLIER_NUMBER AND SR_PN_CERT.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT ";
                        joins.add(join);
                    }

                    break;
                default:
                    break;
            }
        }
    }

    private void specialHandling(QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        int varArg = 1;
        List<String> criteria = qOptions.getCriteria();
        for(String crit : criteria) {
            critIdx++;
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if(!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
//            List<String> arrList = new ArrayList<>();
//            String key;
            switch(crit) {
                case "SHAND_ENTERPRISE_ID":
                    sql.append("(");
                    enterpriseId(sql, curr, qOptions.getLists(), varArg);
                    varArg++;
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_SUBTIER_SUPP":
                    sql.append("( ");
                    subtierSupplier(sql, curr);
                    sql.append(") ");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_PART_NUMBER":
                    sql.append("( ");
                    partNumber(sql, curr, qOptions.getLists());
                    sql.append(") ");
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if ( "AND".equals(curr.getRelation()) ) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
        if(specIdx > -1) {
            specialHandlingJoins(qOptions);
        }

    }

    private void partNumber(StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables) {
        List<String> columns = new ArrayList<>();
        columns.add("SR_PART_NUMBER_STATUS.PART_NUMBER");
        columns.add("SR_PN_CERT.PART_NUMBER");
        String key = "QBSMpartNumber";

        queryService.textSpecial(columns, sql, curr, variables, key);
    }

    public SupplierListResponseDTO getSupplierList ( QueryRequestDTO req ) throws Throwable {

        SupplierBySiteCodeDTO buInfo = supplierMasterDAO.getSupplierBySiteCode( userInfo.getBusinessUnit() );
        QueryOptionsDTO qOptions = queryService.processQuery( req.getQueryType(), req.getConditions() );
        if ( StringUtils.isNotEmpty( userInfo.getRestrictSupplier() ) ) {
            List supList = userInfo.getSuppliers();
            if ( supList == null ) {
                throw new IllegalStateException( "ERROR: Supplier login setup is incorrect." );
            }
            String sql = "AND G_VENDOR.V_NUMBER IN (:SM1)";
            qOptions.getCriteria().add( sql );
            qOptions.getLists().put( "SM1", supList );
        }
        
        if(!qOptions.getSpecialRequests().isEmpty()) {
            specialHandling(qOptions);
        }
        removeSiteCodeJoins(qOptions, buInfo);

        List<String> businessUnits = new ArrayList<>();
        String businessUnit = userInfo.getBusinessUnit();
        businessUnits.add(businessUnit);
        if (Boolean.TRUE.equals(req.getQueryLbu())) {
            businessUnits.addAll(businessUnitService.getChildBusinessUnits(businessUnit));
        }
        // TFS 2555393 — feature-flag gate for the Supplier Master duplicate-row collapse (BUs not
        // managed by site code). When disabled, the DAO keeps the pre-fix (unconditional) join.
        boolean collapseNonSiteManagedSupplierRows = featureFlagService.isEnabled(
                com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys.SUPPLIER_MASTER_SITE_ROW_COLLAPSE);
        Pair<Long, List<SupplierListResultDTO>> resultPair = supplierMasterDAO.getSupplierList(businessUnits, buInfo, qOptions, req, collapseNonSiteManagedSupplierRows);
        List<SupplierListResultDTO> temp = resultPair.getRight();
        List<SupplierListResultDTO> supList = new ArrayList<>();

        for ( SupplierListResultDTO result : temp ) {
            boolean hasSite = utilService.hasSupplierSiteCodeAccess( result.getSupplier(), result.getSiteCode() );
            if ( hasSite ) {
                if ( ( result.getBusinessUnit() != null ) && result.getBusinessUnit().equals( userInfo.getBusinessUnit() ) ) {
                    result.setIsSupplierViewOnly( false );
                } else {
                    result.setIsSupplierViewOnly( true );
                }
                supList.add( result );
            }
        }

        SupplierListResponseDTO response = new SupplierListResponseDTO();
        response.setTotalCount(resultPair.getLeft());
        response.setSupplierListResponseDTO( supList );
        response.setBusinessUnit( userInfo.getBusinessUnit() );
        response.setActivateSupplierBySiteCode(buInfo.getActivateSupplierBySiteCode());

        return response;
    }

    private void removeSiteCodeJoins(QueryOptionsDTO qOptions, SupplierBySiteCodeDTO buInfo) {
        List<String> joins = new ArrayList<>();
        for(String join :qOptions.getJoins()) {
            if(!"T".equals(buInfo.getActivateSupplierBySiteCode()) && join.contains("AND G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE"))  {
                joins.add(join.replace("AND G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE", ""));
            } else if(!"T".equals(buInfo.getActivateSupplierBySiteCode()) && join.contains("AND SR_COMMODITY_STATUS.SITE_CODE = G_VENDOR_SITES.SITE_CODE"))  {
                joins.add(join.replace("AND SR_COMMODITY_STATUS.SITE_CODE = G_VENDOR_SITES.SITE_CODE", ""));
            } else {
                joins.add(join);
            }
        }
        qOptions.setJoins(joins);
    }

    public SupplierDefaultResponseDTO getDefaultVNumbers () throws Throwable {
        String queryType = "SM";
        QSavedQuery query = queryService.getUserDefaultQuery( queryType );
        SupplierDefaultResponseDTO response = new SupplierDefaultResponseDTO();
        List<String> temp;
        if ( query != null ) { //only if default query is there
            // get supplier list
            QueryOptionsDTO qOptions = queryService.processQuery( queryType, query.getConditions() );
            List<String> businesUnits = businessUnitService.getBusinessUnitList( userInfo.getBusinessUnit() );
            temp = supplierMasterDAO.getVNumbers( businesUnits, qOptions, userInfo.getBusinessUnit() );
            // add to supplierList
            response.setVnumbers( temp );
        } else {
            temp = new ArrayList<>();
            response.setVnumbers( temp );
        }
        return response;
    }

    public SupplierBySiteCodeResponseDTO getSupplierBySiteCode ( SupplierBySiteCodeRequestDTO req ) {
        SupplierBySiteCodeResponseDTO siteCode = new SupplierBySiteCodeResponseDTO();
        SupplierBySiteCodeDTO temp = supplierMasterDAO.getSupplierBySiteCode( req.getBusinessUnit() );
        siteCode.setGetSupplierBySiteCode( temp.getActivateSupplierBySiteCode() );
        return siteCode;

    }

    // Safely copies DTO fields to GVendor entity, preserving existing NOT NULL flag values when not provided in the request.
    private void copySmRequestToRecord( SmCreateOrUpdateRequestDTO request, GVendor smRecord ) {
        String[] excluded = { "dateLastLogin", "hostLastImportDate", "dockDate", "VLastRec",
                "VStatus", "appliesToFracas", "fromHost", "toolMfgOnly",
                "calibrationSupplier", "suppressEscalationEmail" };
        BeanUtils.copyProperties( request, smRecord, excluded );
        if ( !isNullorEmpty( request.getVStatus() ) ) {
            smRecord.setVStatus( request.getVStatus() );
        }
        if ( !isNullorEmpty( request.getAppliesToFracas() ) ) {
            smRecord.setAppliesToFracas( request.getAppliesToFracas() );
        }
        if ( !isNullorEmpty( request.getFromHost() ) ) {
            smRecord.setFromHost( request.getFromHost() );
        }
        if ( !isNullorEmpty( request.getToolMfgOnly() ) ) {
            smRecord.setToolMfgOnly( request.getToolMfgOnly() );
        }
        if ( !isNullorEmpty( request.getCalibrationSupplier() ) ) {
            smRecord.setCalibrationSupplier( request.getCalibrationSupplier() );
        }
        if ( !isNullorEmpty( request.getSuppressEscalationEmail() ) ) {
            smRecord.setSuppressEscalationEmail( request.getSuppressEscalationEmail() );
        }
    }

    public SmCreateOrUpdateResponseDTO createOrUpdate ( SmCreateOrUpdateRequestDTO request ) throws Exception {
        SmCreateOrUpdateResponseDTO response = new SmCreateOrUpdateResponseDTO();
        boolean isSuccess = false;
        boolean canSave = false;

        GVendor smRecord = null;
        GVendor originalSmRecord = new GVendor();
        SrSetup srSetup = srSetupDAO.getActiveCategory(request.getSrCategory(), request.getBusinessUnit());
        if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) ) {
            smRecord = gVendorDAO.getGVendor( request.getVNumber(), request.getBusinessUnit() );
            if ( smRecord == null ) {
                response.setMessage( "VENDOR_NOT_FOUND" );
                response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
                return response;
            }
            BeanUtils.copyProperties( smRecord, originalSmRecord );
            this.updateSmMemoText( request );

//            if ( ! smRecord.getSubtierType().equals(request.getSubtierType()) ) {
//                if ( "P".equals(request.getSubtierType()) ) {
//                    // check if it is allowed, i.e., not in use as a subtier
//                    int count = gVendorDAO.getSubtierParentCount(smRecord.getGVendorPk());
//                    if ( count > 0 ) {
//                        response.setMessage("SUBTIER_TYPE_CHILD_WARNING_MESSAGE");
//                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//                    }
//                }
//                if ( "S".equals(request.getSubtierType()) ) {
//                    int count = gVendorDAO.getSubtierChildCount(smRecord.getVNumber(),smRecord.getBusinessUnit());
//                    if ( count > 0 ) {
//                        response.setMessage("SUBTIER_TYPE_PARENT_WARNING_MESSAGE");
//                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//                    }
//                }
//            }
        } else if ( "T".equalsIgnoreCase( request.getIsSmCreating() ) ) {
            List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
            List<GVendor> smRecordList = gVendorDAO.getGVendorListForSaveUpdate(request.getVNumber(), businessUnits );
            if ( !smRecordList.isEmpty() ) {
                response.setMessage( "VENDOR_ALREADY_EXIST" );
                response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
                return response;
            }
            this.updateSmMemoText( request );
            smRecord = new GVendor();
            canSave = true;
        }

        String errorMsg = validateSupplierMasterRecord(request, srSetup);
        if (!isNullorEmpty(errorMsg)) {
            response.setMessage(errorMsg);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setValidationFailed(true);
            return response;
        }

        if ( ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) || "T".equalsIgnoreCase( request.getIsSmCreating() ) ) && isNullorEmpty( response.getMessage() ) ) {
            copySmRequestToRecord( request, smRecord );
            //this.initializeOrUpdateSM(request, smRecord);
            if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) ) {
                String[] excludedProperties = { "isCommentsRevised" };
                canSave = ( PropertyHelper.isModified( originalSmRecord, smRecord, false, excludedProperties )
                        || ( "T".equalsIgnoreCase( request.getIsCommentsRevised() ) ) );
            }
            // Insert/updateRelation record into CORRECT/history table.
            if ( canSave ) {
                isSuccess = gVendorDAO.updateSmRecord( smRecord, utilService.getCurrentLoginId(), dateUtils.getCurrentUTCDate() );//
                if ( isSuccess ) {
                    //update category qic data
                    if(!smRecord.getSrCategory().equals(originalSmRecord.getSrCategory())){
                        updateCategoryUicRanks(smRecord, originalSmRecord);
                    }
                    response.setSmRecord( smRecord );
                    //Create default site if supplier is managed by sites
                    if ( !request.isManageSupplierBySiteCode() && "T".equalsIgnoreCase( request.getIsSmCreating() ) ) {
                        this.createDefaultSite( response, request );
                    }
                }
            } else {
                response.setSmRecord( originalSmRecord );
            }
        }
        response.setIsSuccess( isSuccess );
        return response;
    }

    public void updateCategoryUicRanks(GVendor smRecord, GVendor originalSmRecord) throws SQLException {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GBusinessUnit businessUnit = businessUnitDao.getGBusinessUnit(smRecord.getBusinessUnit());
            List<GVendorSites> siteList;
            Date currentDate = dateUtils.getCurrentUTCDate();
            if (businessUnit.getActivateSupplierBySiteCode().equals("F")) {
                GVendorSites site = new GVendorSites();
                site.setSiteCode(userInfo.getDefaultSiteCode());
                siteList = new ArrayList();
                siteList.add(site);
            } else {
                //get all vendor sites
                siteList = supplierMasterDAO.getSiteDetailsList(smRecord.getBusinessUnit(), smRecord.getVNumber(), "A");
            }
            
            for(GVendorSites site : siteList){
                //get current list
                List<SrQicRanks> srQicRanksFromDb = qicRanksDAO.getSrQICRankList( originalSmRecord.getSrCategory(), smRecord.getBusinessUnit(), site.getSiteCode(), smRecord.getVNumber() );
                //get new possible list 
                List<SrQicWeights> qicWeights = srSetupDAO.getQicWeights(smRecord.getSrCategory(), smRecord.getBusinessUnit());
                for(SrQicWeights weights : qicWeights){ 
                    SrQicRanks tmpRank = new SrQicRanks();
                    //check if rank already exists to reuse
                    for(SrQicRanks ranks : srQicRanksFromDb) {
                        if(weights.getQicCode().equals(ranks.getQicCode())){
                            //calculate new rank based on new weight and old score. we are matching users score
                            ranks.setQicWeight(weights.getQicWeight());
                            ranks.setScore(BigDecimal.valueOf((ranks.getRank()/ranks.getQicWeight())*100L));
                            ranks.setSrCategory(smRecord.getSrCategory());
                            tmpRank = ranks;
                            tmpRank.setRevision(tmpRank.getRevision() + 1);
                        }
                    }
                    //create new rank if old rank does not exist
                    if(isNullorEmpty(tmpRank.getQicCode())){
                        tmpRank = new SrQicRanks(smRecord.getVNumber(), weights.getQicCode(), weights.getQicWeight(), 100L, weights.getBusinessUnit(), weights.getSrCategory(), site.getSiteCode(), BigDecimal.valueOf(weights.getQicWeight()),userInfo.getLoginId(), dateUtils.getCurrentUTCDate(),1);
                    }
                    //save rank
                    qicRanksDAO.addQicOnCategoryUpdate(session, tmpRank.getSupplierNumber(), tmpRank.getSrCategory(), tmpRank.getQicCode(), tmpRank.getBusinessUnit(),
                            tmpRank.getQicWeight(), tmpRank.getSiteCode(), tmpRank.getRank(), tmpRank.getAttachmentGrp(), tmpRank.getRevision(), userInfo.getLoginId(), currentDate);
                }
            }
            //delete old ranks
            qicRanksDAO.deleteQicPerSupplier(session, smRecord.getVNumber(), originalSmRecord.getSrCategory(), smRecord.getBusinessUnit(), false);
            qicRanksDAO.deleteQicPerSupplier(session, smRecord.getVNumber(), originalSmRecord.getSrCategory(), smRecord.getBusinessUnit(), true);
            
            tx.commit();
            session.close ();
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            if(tx != null) {
                tx.rollback();
                session.close();
            }
            throw e;
        }
    }

    public SmCreateOrUpdateResponseDTO toggleSupplier ( BaseSupplierRequestDTO request, String action ) throws Exception {
        SmCreateOrUpdateResponseDTO response = new SmCreateOrUpdateResponseDTO();
        GVendor smRecord = gVendorDAO.getGVendor( request.getSupplierNumber(), request.getBusinessUnit() );
        smRecord.setRStatus( action );
        boolean isSuccess = gVendorDAO.updateSmRecord( smRecord, utilService.getCurrentLoginId(), dateUtils.getCurrentUTCDate() );//
        response.setIsSuccess( isSuccess );
        return response;
    }

    private void createDefaultSite ( SmCreateOrUpdateResponseDTO response, SmCreateOrUpdateRequestDTO request ) throws Exception {
        SiteDetailsCreateOrUpdateRequestDTO siteCreateReq = new SiteDetailsCreateOrUpdateRequestDTO();
        String siteCode = StringUtils.isNotEmpty(request.getDefaultSiteCode()) ? request.getDefaultSiteCode() : userInfo.getDefaultSiteCode();
        siteCreateReq.setVNumber( request.getVNumber() );
        siteCreateReq.setSiteCode( siteCode );
        siteCreateReq.setBusinessUnit( request.getBusinessUnit() );
        siteCreateReq.setSrCategory( request.getSrCategory() );
        siteCreateReq.setIsSmCreating( "T" );
        siteCreateReq.setUseForReports( "F" );
        siteCreateReq.setRStatus( "A" );
        siteCreateReq.setIacDCageCode( "F" );
        siteCreateReq.setIacLbAnsiTi220( "F" );
        siteCreateReq.setIacLdDoDaac( "F" );
        siteCreateReq.setIacLhEhibcc( "F" );
        siteCreateReq.setIacUnDuns( "F" );
        siteCreateReq.setIacEanUcc0( "F" );
        siteCreateReq.setIacEanUcc1( "F" );
        siteCreateReq.setIacEanUcc2( "F" );
        siteCreateReq.setIacEanUcc3( "F" );
        siteCreateReq.setIacEanUcc4( "F" );
        siteCreateReq.setIacEanUcc5( "F" );
        siteCreateReq.setIacEanUcc6( "F" );
        siteCreateReq.setIacEanUcc7( "F" );
        siteCreateReq.setIacEanUcc8( "F" );
        siteCreateReq.setIacEanUcc9( "F" );
        siteCreateReq.setCodeUsedForUid( "F" );
        siteCreateReq.setBypassFaiEngineering( "F" );
        siteCreateReq.setBypassFaiManufacturing( "F" );
        siteCreateReq.setBypassFaiRepair( "F" );
        SiteDetailsCreateOrUpdateResponseDTO result = this.createOrUpdateSiteDetails( siteCreateReq );
        if ( !isNullorEmpty( result.getMessage() ) ) {
            response.setMessage( result.getMessage() );
        } else {
            response.setDefualtSiteCreated( true );
        }
    }

    public SiteDetailsResultDTO getSiteDetails ( SiteDetailsRequestDTO req ) {

        SiteDetailsResultDTO temp = supplierMasterDAO.getSiteDetails( req.getBusinessUnit(), req.getSupplierNumber(), req.getSiteCode(), true );
        List<GVendorSites> tempList = gVendorSitesDAO.getVendorSiteList( req.getSupplierNumber(), req.getBusinessUnit(), "A", null, userInfo.getDefaultSiteCode());
        if ( tempList.size() == 1 ) {
            temp.setIsOnlySiteCode( true );
        } else {
            for ( GVendorSites list : tempList ) {
                if ( !isSiteDetailsAddressEmpty( list ) ) {
                    temp.setListHasAddress( true );
                    break;
                }
            }
        }
        return temp;
    }
    
    public SiteDetailsListResultDTO getSiteDetailsList ( BaseSupplierRequestDTO req ) {
        SiteDetailsListResultDTO response = new SiteDetailsListResultDTO();
        boolean listHasAddress = false;
        
        List<GVendorSites> siteList =  supplierMasterDAO.getSiteDetailsList(req.getBusinessUnit(), req.getSupplierNumber(), "A");
        boolean onlySiteCode = (siteList.size() == 1);
        
        for ( GVendorSites site : siteList ) {
            if ( !isSiteDetailsAddressEmpty( site ) ) {
                listHasAddress = true;
                break;
            }
        }
        
        List<SiteDetailsResultDTO> dtoList = new ArrayList<>();
        for ( GVendorSites site : siteList ) {
            SiteDetailsResultDTO dto = new SiteDetailsResultDTO();
            PropertyHelper.copyProperties(site, dto);
            dto.setIsOnlySiteCode(onlySiteCode);
            dto.setListHasAddress(listHasAddress);
            // Supplier Master shouldn't display N/A value
            if(!userInfo.getDefaultSiteCode().equals(dto.getSiteCode())){
                dtoList.add(dto);
            }
        }
        
        response.setAddressDtoList(dtoList);
        
        return response;
    }

//    private void initializeOrUpdateSM ( SmCreateOrUpdateRequestDTO req, GVendor smRecord ) {
//
//        if ( "T".equalsIgnoreCase( req.getIsSmCreating() ) ) {
//            smRecord.setBusinessUnit( req.getBusinessUnit() );
//            smRecord.setSupplierMtsn( new Long( 0 ) );
//        }
//    }

    private void updateSmMemoText ( SmCreateOrUpdateRequestDTO smRecord ) {
        if ( smRecord.getIsCommentsRevised().equalsIgnoreCase( "T" ) ) {
            long mtsn = ( smRecord.getSupplierMtsn() == null ? 0 : smRecord.getSupplierMtsn() );
            smRecord.setSupplierMtsn( memoService.saveMemo( "G", smRecord.getBusinessUnit(), smRecord.getComments(), mtsn ) );
        }
    }

    private void updateVendorSurveyMemoText ( VendorSurveyCreateOrUpdateRequestDTO smRecord ) {
        if ( "T".equalsIgnoreCase( smRecord.getIsCommentsRevised() ) ) {
            long mtsn = ( smRecord.getSurveyMtsn() == null ? 0 : smRecord.getSurveyMtsn() );
            smRecord.setSurveyMtsn( memoService.saveMemo( "G", smRecord.getBusinessUnit(), smRecord.getComments(), mtsn ) );
        }
    }

//    private void mapRequestToGVendor ( SmCreateOrUpdateRequestDTO req, GVendor smRecord ) {
//        smRecord.setVNumber( req.getVNumber() );
//        smRecord.setVName( req.getVName() );
//        smRecord.setVStatus( req.getVStatus() );
//        smRecord.setParentVNumber( req.getParentVNumber() );
//        smRecord.setVLastRec( req.getVLastRec() );
//        smRecord.setVType( req.getVType() );
//        smRecord.setPoYrToDateAmt( req.getPoYrToDateAmt() );
//        smRecord.setPrevsYrPoTotalAmt( req.getPrevsYrPoTotalAmt() );
//        smRecord.setAppliesToFracas( req.getAppliesToFracas() );
//        smRecord.setToolMfgOnly( req.getToolMfgOnly() );
//        smRecord.setBusinessUnit( req.getBusinessUnit() );
//        smRecord.setSrCategory( req.getSrCategory() );
//        smRecord.setSubtierType( req.getSubtierType() );
//        smRecord.setDateLastLogin( req.getDateLastLogin() );
//        smRecord.setPymntYrToDateAmt( req.getPymntYrToDateAmt() );
//        smRecord.setSupplierMtsn( req.getSupplierMtsn() );
//        smRecord.setSupplierStatus( req.getVStatus() );
//        smRecord.setAttachmentGrp( req.getAttachmentGrp() );
//    }

    public SubtierSupplierResponseDTO getSupplierSubtiers ( SupplierListRequestDTO req ) {

        List<String> temp = gVendorDAO.getSubtierSuppliers( req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit() );

        SubtierSupplierResponseDTO response = new SubtierSupplierResponseDTO();

        response.setSubtierSuppliers( temp );
        return response;
    }

    public SubtierSupplierListResponseDTO getSupplierSubtiersList ( SupplierListRequestDTO req ) {
        SubtierSupplierListResponseDTO response = new SubtierSupplierListResponseDTO();
        GBusinessUnit businessUnit = businessUnitDao.getGBusinessUnit(req.getBusinessUnit());

        if (businessUnit.getActivateSupplierBySiteCode().equals("T") && StringUtils.isEmpty(req.getSiteCode())) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING");
            return response;
        }

        if(businessUnit.getActivateSupplierBySiteCode().equals("F")) {
            req.setSiteCode(userInfo.getDefaultSiteCode());
        }
        
        if(!isNullorEmpty(req.getSiteCode())) {
            response = gVendorDAO.getSubtierSuppliersList( req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit());
        } else {
            response.setSubtiers(new ArrayList());
        }

        return response;
    }

    public SubtierSupplierListResponseDTO addSubtierSupplier ( SubtierSupplierAddDTO req ) {
        SubtierSupplierListResponseDTO response = new SubtierSupplierListResponseDTO();
        // check for valid new sub
        GVendor subvend = gVendorDAO.getGVendor( req.getNewSubtierNumber(), businessUnitService.getBusinessUnitList(req.getBusinessUnit()) );
        if ( subvend == null ) {
            logger.log( Level.DEBUG, "addSubtierSupplier: subtier vendor not found" );
            response.setMessage( "INVALID_SUBTIER_SUPPLIER" );
            return response;
        }
        if ( "P".equals( subvend.getSubtierType() ) || !"A".equals( subvend.getRStatus() ) ) {
            // not a valid type
            logger.log( Level.DEBUG, "addSubtierSupplier: " + subvend.getSubtierType() + ":" + subvend.getRStatus() );
            response.setMessage( "INVALID_SUBTIER_SUPPLIER" );
            return response;
        }

        // Validate subtier's site code if provided
        if ( req.getNewSubtierSiteCode() != null && !req.getNewSubtierSiteCode().isEmpty() ) {
            GVendorSites subtierSiteInfo = gVendorSitesDAO.getVendorDetails( req.getBusinessUnit(), req.getNewSubtierSiteCode(), req.getNewSubtierNumber() );
            if ( subtierSiteInfo == null ) {
                logger.log( Level.DEBUG, "addSubtierSupplier: subtier site code not found for supplier" );
                response.setMessage( "INVALID_SUBTIER_SITE_CODE" );
                return response;
            }
            logger.log( Level.DEBUG, "addSubtierSupplier: validated subtier site code: " + req.getNewSubtierSiteCode() );
        }

        // Prevent circular reference (supplier adding itself as subtier)
        if (req.getSupplierNumber().equals(req.getNewSubtierNumber())) {
            // Check if same site code or both null
            if ((req.getSiteCode() == null && req.getNewSubtierSiteCode() == null) ||
                (req.getSiteCode() != null && req.getSiteCode().equals(req.getNewSubtierSiteCode()))) {
                logger.log(Level.DEBUG, "addSubtierSupplier: circular reference detected - cannot add supplier as its own subtier");
                response.setMessage("CIRCULAR_REFERENCE_NOT_ALLOWED");
                return response;
            }
        }

        // Check for existing link - same supplier and site code combination
        SubtierSupplierListResponseDTO currentList = gVendorDAO.getSubtierSuppliersList( req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit() );
        if ( req.getNewSubtierSiteCode() != null && !req.getNewSubtierSiteCode().isEmpty() ) {
            // Check if this specific site code already exists
            for(SubtierSupplierListItemDTO temp : currentList.getSubtiers()){
                if(temp.getgVendorPk() == subvend.getGVendorPk()
                   && temp.getSiteCode() != null
                   && temp.getSiteCode().equals(req.getNewSubtierSiteCode())){
                    logger.log( Level.DEBUG, "addSubtierSupplier: subtier with this site code already exists" );
                    response.setMessage( "SUBTIER_ALREADY_EXISTS" );
                    return response;
                }
            }
        } else {
            // No site code provided, check if supplier already exists with null site code
            for(SubtierSupplierListItemDTO temp : currentList.getSubtiers()){
                if(temp.getgVendorPk() == subvend.getGVendorPk() && temp.getSiteCode() == null){
                    logger.log( Level.DEBUG, "addSubtierSupplier: subtier already exists" );
                    response.setMessage( "SUBTIER_ALREADY_EXISTS" );
                    return response;
                }
            }
        }

        // get parent site pk
        GVendorSites siteInfo = gVendorSitesDAO.getVendorDetails( req.getBusinessUnit(), req.getSiteCode(), req.getSupplierNumber() );

        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(siteInfo.getVNumber(), siteInfo.getBusinessUnit());

        // insert site xref - wrap in try-catch to handle duplicate key constraint violations
        GVendorSubtiers link = null;
        try {
            link = gVendorSubtierDAO.CreateSubtierLink( siteInfo.getGVendorSitesPk(), subvend.getGVendorPk(), req.getNewSubtierSiteCode(), latestSupplierRevision );
        } catch (Exception e) {
            // Check if it's a duplicate key constraint violation
            if (e.getMessage() != null && e.getMessage().contains("duplicate key")) {
                logger.log( Level.DEBUG, "addSubtierSupplier: duplicate key constraint - subtier already exists" );
                response.setMessage( "SUBTIER_ALREADY_EXISTS" );
                return response;
            }
            // For other exceptions, log and return generic error
            logger.log( Level.ERROR, "addSubtierSupplier: error creating subtier link", e );
            response.setMessage( "SUBTIER_CREATE_FAILED" );
            return response;
        }

        if ( link == null ) {
            response.setMessage( "SUBTIER_CREATE_FAILED" );
            return response;
        }
        //
        response = gVendorDAO.getSubtierSuppliersList( req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit() );

        return response;
    }

    public SubtierSupplierListResponseDTO delSubtierSupplier ( SubtierSupplierDeleteDTO req ) {

        SubtierSupplierListResponseDTO response = new SubtierSupplierListResponseDTO();

        GVendor subvend = gVendorDAO.getGVendor( req.getDelSubtierNumber(), businessUnitService.getBusinessUnitList(req.getBusinessUnit()) );
        GVendorSites siteInfo = gVendorSitesDAO.getVendorDetails( req.getBusinessUnit(), req.getSiteCode(), req.getSupplierNumber() );

        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(siteInfo.getVNumber(), siteInfo.getBusinessUnit());
        boolean success = gVendorSubtierDAO.DeleteSubtierLink( siteInfo.getGVendorSitesPk(), subvend.getGVendorPk(), req.getDelSubtierSiteCode(), latestSupplierRevision );

        if ( !success ) {
            response.setMessage( "SUBTIER_DELETE_FAILED" );
            return response;
        }

        response = gVendorDAO.getSubtierSuppliersList( req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit() );

        return response;
    }

    public List<SupplierRecoveryDocTypeResponseDTO> getSupplierRecoveryDocumentTypeList ( BaseRequestDTO request ) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        List<SupplierRecoveryDocTypeResponseDTO> response = (List<SupplierRecoveryDocTypeResponseDTO>) (Object) gDllCodesDao.getGDllCodeList( businessUnitList, 57 );

        return response;
    }

    public SupplierRecoveryList  getSupplierRecoveryList ( SupplierRecoveryRequestDTO req ) {
        SupplierRecoveryList response = new SupplierRecoveryList();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }
        List<SupplierRecoveryDetails> supRecovery = supplierRecoveryDAO.getSupplierRecoveryList( req.getSupplierList(), req.getCaNumberList(),
                req.getReferenceDocumentList(), req.getDocTypeList(), businessUnitList, maxplus );
        if (supRecovery != null && max > 0 && supRecovery.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            supRecovery.subList(max, supRecovery.size()).clear();
        }
        response.setSupplierRecovery( supRecovery );
        return response;
    }

    public SiteDetailsCreateOrUpdateResponseDTO reactivateSiteDetails ( SiteDetailsReactivateRequestDTO request ) throws Exception {

        SiteDetailsCreateOrUpdateResponseDTO response = new SiteDetailsCreateOrUpdateResponseDTO();
        GVendorSites smRecord = gVendorSitesDAO.getVendorDetails( request.getBusinessUnit(), request.getSiteCode(), request.getVNumber() );
        smRecord.setRStatus("A");
        boolean isSuccess = gVendorSitesDAO.updateSmRecord( smRecord );
        if ( isSuccess ) {
            response.setSmRecord(smRecord);
        }
        response.setIsSuccess(isSuccess);

        return response;
    }

    public SiteDetailsCreateOrUpdateResponseDTO createOrUpdateSiteDetails ( SiteDetailsCreateOrUpdateRequestDTO request ) throws Exception {

        SiteDetailsCreateOrUpdateResponseDTO response = new SiteDetailsCreateOrUpdateResponseDTO();

        boolean isSuccess = false;
        boolean canSave = false;
        GVendorSites smRecord = null;
        GVendorSites originalSmRecord = new GVendorSites();

        if ( "T".equalsIgnoreCase(request.getIsSmUpdating()) ) {
            if (request.getGVendorSitesPk() != null) {
                smRecord = gVendorSitesDAO.getVendorDetails( request.getGVendorSitesPk().longValue() );
                if ( smRecord == null ) {
                    response.setMessage( "VENDOR_NOT_FOUND" );
                    response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
                } else {
                    BeanUtils.copyProperties( smRecord, originalSmRecord );
                }
            } else {
                response.setMessage( "INVALID_REQUEST" );
                response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            }
        } else {
            // creating
            // check for existing
            smRecord = gVendorSitesDAO.getVendorDetails( request.getBusinessUnit(), request.getSiteCode(), request.getVNumber() );
            if ( smRecord == null ) {
                smRecord = new GVendorSites();
                canSave = true;
            } else {
                if ("I".equals(smRecord.getRStatus())) {
                    response.setMessage("REACTIVATE_SITE_CODE");
                } else {
                    response.setMessage("SITE_CODE_ALREADY_EXISTS");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                }
            }
        }

        if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) || "T".equalsIgnoreCase( request.getIsSmCreating() ) && isNullorEmpty( response.getMessage() ) ) {
            String[] excludedProperties = { "GVendorSitesPk" };
            BeanUtils.copyProperties( request, smRecord, excludedProperties );
            if ( "T".equalsIgnoreCase( request.getIsSmCreating() ) ) {
                //If user doesn't set report flag to "T" when creating first new site we need to set it to "T"
                List<GVendorSites> list = gVendorSitesDAO.getVendorSiteList( request.getVNumber(), request.getBusinessUnit(), "A", null, userInfo.getDefaultSiteCode());
                if ( list.isEmpty() ) {
                    smRecord.setUseForReports( "T" );
                }
            }
            if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) ) {//if it is updating
                canSave = ( PropertyHelper.isModified( originalSmRecord, smRecord, false ) );
            }
            // Insert/updateRelation record into G_VENDOR_SITES table.
            if ( canSave ) {
                isSuccess = gVendorSitesDAO.updateSmRecord( smRecord );
                if ( isSuccess ) {
                    response.setSmRecord( smRecord );
                    //Create supplier master data for Qalitative Tab
                    GBusinessUnit buObj = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
                    if ( "T".equals( request.getIsSmCreating()) && buObj.getActivateSupplierBySiteCode().equals("T") ) {
                        supplierCategoryService.addQicInSupplierMaster( smRecord.getVNumber(), smRecord.getSiteCode(), request.getSrCategory(), smRecord.getBusinessUnit() );
                    }
                    //Update "Use for reports" flag for other sites
                    this.updateUseForReportsFlag( request, smRecord );
                }
            } else {
                response.setSmRecord( originalSmRecord );
            }

        }
        response.setIsSuccess( isSuccess );
        return response;
    }

    private void updateUseForReportsFlag ( SiteDetailsCreateOrUpdateRequestDTO request, GVendorSites smRecord ) throws Exception {
        if ( smRecord != null && "T".equalsIgnoreCase( request.getIsReportsUpdating() ) && //if the reports flag is being set to "T"               
                "T".equalsIgnoreCase( request.getUseForReports() ) ) {
            //if there are multiple sites and the current one has the reports flag "T".
            List<GVendorSites> list = gVendorSitesDAO.getVendorSiteList( request.getVNumber(), request.getBusinessUnit(), "A", null, userInfo.getDefaultSiteCode());
            for ( GVendorSites site : list ) {//set all site (useForReports) to F because there can be only one king (T)
                if ( "T".equalsIgnoreCase( site.getUseForReports() ) && !request.getSiteCode().equals( site.getSiteCode() ) ) {
                    site.setUseForReports( "F" );
                    gVendorSitesDAO.updateSmRecord( site );
                }
            }
        }
    }

    private boolean isSiteDetailsAddressEmpty ( GVendorSites site ) {
        if ( isNullorEmpty( site.getAdd1() ) && isNullorEmpty( site.getAdd2() )
                && isNullorEmpty( site.getAdd3() ) && isNullorEmpty( site.getAdd4() )
                && isNullorEmpty( site.getAdd5() ) && isNullorEmpty( site.getAdd6() ) ) {
            return true;
        }
        return false;
    }

    public VendorSurveyResponseDTO getSurveyRecord ( VendorSurveyRequestDTO req ) {
        GVendorSurvey vendorSurvey = null;
        VendorSurveyResponseDTO vendorSurveyDTO;
        logger.debug( "getSurveyRecord: " + req.isManageSupplierBySiteCode() + ":" + req.getSiteCode() );
        if ( req.isManageSupplierBySiteCode() && StringUtils.isEmpty( req.getSiteCode() ) ) {
            vendorSurveyDTO = new VendorSurveyResponseDTO();
            vendorSurveyDTO.setMessageType( EnumTypes.MESSAGE_TYPE.WARNING );
            vendorSurveyDTO.setMessage( "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING" );
            return vendorSurveyDTO;
        }

        vendorSurvey = gVendorSurveyDAO.getSurveyRecord( req.getBusinessUnit(), req.getSupplierNumber(),
                                                         req.isManageSupplierBySiteCode() ? req.getSiteCode() : req.getDefaultBusinessUnitSiteCode() );
        vendorSurveyDTO = new VendorSurveyResponseDTO( vendorSurvey );

        return vendorSurveyDTO;

    }

    public VendorSurveyCreateOrUpdateResponseDTO createOrUpdateVendorSurvey ( VendorSurveyCreateOrUpdateRequestDTO request ) throws Exception {

        VendorSurveyCreateOrUpdateResponseDTO response = new VendorSurveyCreateOrUpdateResponseDTO();
        response.setIsSuccess( false );

        SrSetup srSetup = srSetupDAO.getActiveCategory(request.getSrCategory(), request.getBusinessUnit());

        boolean isSuccess = false;
        boolean canSave = false;

        GVendorSurvey smRecord = null;
        GVendorSurvey originalSmRecord = new GVendorSurvey();

        if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) ) {
            smRecord = gVendorSurveyDAO.getSurveyRecord( request.getBusinessUnit(), request.getSupplier(),
                                                         request.isManageSupplierBySiteCode() ? request.getSiteCode() : request.getDefaultBusinessUnitSiteCode() );
            if ( smRecord == null ) {
                response.setMessage( "VENDOR_NOT_FOUND" );
                response.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
                return response;
            }
            BeanUtils.copyProperties( smRecord, originalSmRecord );

        } else if ( "T".equalsIgnoreCase( request.getIsSmCreating() ) ) {
            smRecord = new GVendorSurvey();
            canSave = true;
        }

        String errorMsg = validateSurveyRecord(request, srSetup);
        if (!isNullorEmpty(errorMsg)) {
            response.setMessage(errorMsg);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setValidationFailed(true);
            return response;
        }

        this.updateVendorSurveyMemoText( request );
        String[] excludedProperties = { "GVendorSurveyPk" };
        BeanUtils.copyProperties( request, smRecord, excludedProperties );

        smRecord.setSiteCode( request.isManageSupplierBySiteCode() ? request.getSiteCode() : request.getDefaultBusinessUnitSiteCode() );

        if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) ) {
            canSave = ( PropertyHelper.isModified( originalSmRecord, smRecord, false ) );
        }

        if ( canSave ) {
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(smRecord.getSupplier(), smRecord.getBusinessUnit());
            isSuccess = gVendorSurveyDAO.createOrUpdateVendorSurvey( smRecord, latestSupplierRevision );
            if ( isSuccess ) {
                response.setSmRecord( smRecord );
            }
        } else {
            response.setSmRecord( originalSmRecord );
        }

        response.setIsSuccess( isSuccess );
        return response;
    }

    public SupplierProcessCapabilityListResponseDTO getSupplierProcessCapabilityList ( BaseSupplierRequestDTO req ) {
        SupplierProcessCapabilityListResponseDTO response = new SupplierProcessCapabilityListResponseDTO();
        logger.debug( "getSupplierProcessCapabilityList: " + req.isManageSupplierBySiteCode() + ":" + req.getSiteCode() );
        if ( req.isManageSupplierBySiteCode() && StringUtils.isEmpty( req.getSiteCode() ) ) {
            response.setMessageType( EnumTypes.MESSAGE_TYPE.WARNING );
            response.setMessage( "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING" );
            return response;
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        List<ProcessCapabilityDTO> capabilities = supplierProcessCapabilityDAO.getCapabilitiesBySupplier( req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit(), businessUnitList );
        response.setSupplierProcessCapability( capabilities );
        return response;
    }

    public ProcessCapabilityUpdateResponseDTO updateSupplierProcessCapabilities ( ProcessCapabilityUpdateRequestDTO req ) throws Exception {
        ProcessCapabilityUpdateResponseDTO response = new ProcessCapabilityUpdateResponseDTO();
        List<ProcessCapabilityDTO> responseList = new ArrayList<>();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        List<ProcessCapabilityDTO> capabilitiesFromDb = supplierProcessCapabilityDAO.getCapabilitiesBySupplier( req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit(), businessUnitList );
        List<ProcessCapabilityDTO> supplierCapabilities = req.getProcessCapabilities();
        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplierNumber(), req.getBusinessUnit());
        String currentUser = utilService.getCurrentLoginId();
        Date currentDate = dateUtils.getCurrentUTCDate();
        for ( int j = 0; j < capabilitiesFromDb.size(); j++ ) {
            boolean found = false;
            for ( int i = 0; i < supplierCapabilities.size(); i++ ) {
                if ( supplierCapabilities.get( i ).getProcessCode().equals( capabilitiesFromDb.get( j ).getProcessCode() ) ) {
                    found = true;
                    supplierCapabilities.get( i ).setIsExistInDb( true );
                    supplierCapabilities.get( i ).setListIndex( j );
                }
            }
            if ( !found ) {
                SrPCodes srPCodes = new SrPCodes();
                BeanUtils.copyProperties( capabilitiesFromDb.get( j ), srPCodes );
                boolean success = supplierProcessCapabilityDAO.deleteProcessCapability( srPCodes, latestSupplierRevision, currentUser, currentDate );
                response.setSuccess(success);
            }
        }
        for ( ProcessCapabilityDTO supplierCapability : supplierCapabilities ) {
            boolean isNew = !supplierCapability.isIsExistInDb();
            boolean canSave = false;
            SrPCodes srPCode = new SrPCodes();

            this.updateProcessCapabilityMemoText( supplierCapability );
            if ( isNew ) {
                //srPCode = new SrPCodes();
                BeanUtils.copyProperties( supplierCapability, srPCode );
                List<GProcessCodes> processCodes = gProcessCodesDAO.getProcessCodesForSr( businessUnitList );
                for ( int i = 0; i < processCodes.size(); i++ ) {
                    if ( processCodes.get( i ).getProcessCode().equalsIgnoreCase( supplierCapability.getProcessCode() ) ) {
                        canSave = true;
                    }
                }
                if ( !canSave ) {
                    response.setMessage( "PROCESS_CODE_NOT_FOUND" );
                    response.setMessageType( EnumTypes.MESSAGE_TYPE.INFO );
                }
            } else {
                ProcessCapabilityDTO srPCodeDtoOriginal = capabilitiesFromDb.get( supplierCapability.getListIndex() );
                SrPCodes originalSrPCode = new SrPCodes();
                BeanUtils.copyProperties( srPCodeDtoOriginal, originalSrPCode );
                BeanUtils.copyProperties( srPCodeDtoOriginal, srPCode );
                BeanUtils.copyProperties( supplierCapability, srPCode );
                String[] excludedProperties = { "srPCodesPk", "addDate", "loginId", "RStatus" };
                canSave = ( PropertyHelper.isModified( originalSrPCode, srPCode, false, excludedProperties )
                        || ( supplierCapability.isCommentsRevised() ) );
            }

            if ( canSave ) {
                this.updateSrPCode( srPCode, req );
                boolean success = supplierProcessCapabilityDAO.updateSupplierProcessCapability( srPCode, latestSupplierRevision);
//                if (success && (supplierCapability.getBusinessUnit().equals(supplierCapability.getOrigBusinessUnit()))) {
//                    //Don't do anything on delete
//                    //Don't do anything when process code is coming from MBU
//                    this.updateGHostVendorProcess(supplierCapability, req);
//                }
                this.updateGHostVendorProcess( supplierCapability, req );
                response.setSuccess( success );
            }
        }
        responseList = supplierProcessCapabilityDAO.getCapabilitiesBySupplier( req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit(), businessUnitList );
        response.setSupplierProcessCapabilities( responseList );
        return response;
    }

    private void updateGHostVendorProcess ( ProcessCapabilityDTO srPCodes, ProcessCapabilityUpdateRequestDTO request ) throws SQLException {
        GHostVendorProcess gHostVendorProcess = supplierProcessCapabilityDAO.getGHostVendorProcess( srPCodes.getSupplierNumber(), srPCodes.getProcessCode(), srPCodes.getBusinessUnit() );
        if ( gHostVendorProcess == null ) {
            gHostVendorProcess = new GHostVendorProcess();
            gHostVendorProcess.setVNumber( srPCodes.getSupplierNumber() );
        }
        BeanUtils.copyProperties( srPCodes, gHostVendorProcess );
        gHostVendorProcess.setLoginId( request.getLoginId() );
        gHostVendorProcess.setProcessDesc( srPCodes.getProcessDescription() );
        gHostVendorProcess.setAddDate( dateUtils.getCurrentUTCDate() );
        gHostVendorProcess.setTranstat( "R" );
        supplierProcessCapabilityDAO.updateGHostVendorProcess( gHostVendorProcess );
    }

    public ProcessCodeListDTO getProcessCodes () {
        ProcessCodeListDTO response = new ProcessCodeListDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList( userInfo.getBusinessUnit() );
        List<GProcessCodes> processCodes = gProcessCodesDAO.getProcessCodesForSr( businessUnitList );
        response.setProcessCodesList( processCodes );
        return response;
    }

    private void updateSrPCode ( SrPCodes srPCodes, ProcessCapabilityUpdateRequestDTO request ) throws SQLException {
        srPCodes.setAddDate( dateUtils.getCurrentUTCDate() );
        srPCodes.setRStatus( isNullorEmpty( srPCodes.getRStatus() ) ? "A" : srPCodes.getRStatus() );
        srPCodes.setBusinessUnit( isNullorEmpty( srPCodes.getBusinessUnit() ) ? request.getBusinessUnit() : srPCodes.getBusinessUnit() );
        srPCodes.setLoginId( request.getLoginId() );
    }

    private void updateProcessCapabilityMemoText ( ProcessCapabilityDTO capability ) {
        if ( capability.isCommentsRevised() ) {
            capability.setProcessMtsn( memoService.saveMemo( "G", capability.getBusinessUnit(), capability.getCommentsText(), capability.getProcessMtsn() ) );
        }
    }

    public VendorReportSetupResponseDTO getReportSetupRecord ( VendorReportSetupRequestDTO req ) {
        GVendorReportSetup vendorReportSetup = null;
        VendorReportSetupResponseDTO vendorReportSetupDTO = null;
        logger.debug( "getReportSetupRecord: " + req.isManageSupplierBySiteCode() + ":" + req.getSiteCode() );
        if ( req.isManageSupplierBySiteCode() && StringUtils.isEmpty( req.getSiteCode() ) ) {
            vendorReportSetupDTO = new VendorReportSetupResponseDTO();
            vendorReportSetupDTO.setMessageType( EnumTypes.MESSAGE_TYPE.WARNING );
            vendorReportSetupDTO.setMessage( "MANAGE_BY_SITE_ERR" );
            return vendorReportSetupDTO;
        }
        boolean manageBySiteCode = userInfo.isActivateSupplierBySiteCode();
        vendorReportSetup = gVendorReportSetupDAO.getReportSetupRecord( req.getBusinessUnit(), req.getSupplierNumber(), req.getSiteCode(), req.getrStatus(), manageBySiteCode );
        if ( vendorReportSetup != null ) {
            vendorReportSetupDTO = new VendorReportSetupResponseDTO( vendorReportSetup );
        } else {
            vendorReportSetupDTO = new VendorReportSetupResponseDTO();
        }
        return vendorReportSetupDTO;

    }

    public VendorReportSetupSaveResponseDTO createOrUpdateVendorReportSetup ( VendorReportSetupSaveRequestDTO request ) throws Exception {

        VendorReportSetupSaveResponseDTO response = new VendorReportSetupSaveResponseDTO();

        if (!isNullorEmpty(request.getRatingAlertUser())) {
            validationAssignToDataResponseDTO invalidRatingAlertUser = nonconformanceService.validateLoginId(request.getRatingAlertUser());

            if (!isNullorEmpty(invalidRatingAlertUser.getMessage())) {
                response.setMessage("PLEASE_ENTER_A_VALID_EMAIL_LOGIN_ID");
                return response;
            }
        }

        boolean isSuccess = false;
        boolean canSave = false;

        GVendorReportSetup smRecord = null;
        GVendorReportSetup originalSmRecord = new GVendorReportSetup();
        boolean manageBySiteCode = userInfo.isActivateSupplierBySiteCode();
        if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) ) {
            smRecord = gVendorReportSetupDAO.getReportSetupRecord( request.getBusinessUnit(),
                    request.getSupplier(),
                    request.getSiteCode(),
                    request.getRStatus(),
                    manageBySiteCode );
            BeanUtils.copyProperties( smRecord, originalSmRecord );
        } else if ( "T".equalsIgnoreCase( request.getIsSmCreating() ) ) {
            smRecord = new GVendorReportSetup();
            canSave = true;
        }

        if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) || "T".equalsIgnoreCase( request.getIsSmCreating() ) && isNullorEmpty( response.getMessage() ) ) {
            String[] excludedProperties = { "GVendorReportSetupPk" };
            BeanUtils.copyProperties( request, smRecord, excludedProperties );
            
            if (isNullorEmpty(smRecord.getDestByFax())) {
                smRecord.setDestByFax("F");
            }
            if (isNullorEmpty(smRecord.getUseAlertRating())) {
                smRecord.setUseAlertRating("F");
            }
            
            if ( "T".equalsIgnoreCase( request.getIsSmUpdating() ) ) {
                canSave = ( PropertyHelper.isModified( originalSmRecord, smRecord, false ) );
            }
            // Insert/updateRelation record into G_VENDOR_REPORT_SETUP table.
            if ( canSave ) {
                long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(smRecord.getSupplier(), smRecord.getBusinessUnit());
                isSuccess = gVendorReportSetupDAO.createOrUpdateVendorReportSetup( smRecord, latestSupplierRevision );
                if ( isSuccess ) {
                    response.setSmRecord( smRecord );
                }
            } else {
                response.setSmRecord( originalSmRecord );
            }

        }
        response.setIsSuccess( isSuccess );
        return response;
    }

    //TODO remove supplier site retrieval code
    public SupplierSiteCodeListDTO getSupplierSiteCodes ( SupplierSiteCodeRequestDTO request ) {
        SupplierSiteCodeListDTO response = new SupplierSiteCodeListDTO();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit( request.getBusinessUnit() );
        List<GVendorSites> supplierSites = gVendorSitesDAO.getVendorSiteList( request.getSupplierNumber(), request.getBusinessUnit(), "A", gBusinessUnit.getActivateSupplierBySiteCode(), userInfo.getDefaultSiteCode());
        List<String> siteCodes = new ArrayList<>();
        for ( GVendorSites site : supplierSites ) {
            boolean hasSite = utilService.hasSupplierSiteCodeAccess( request.getSupplierNumber(), site.getSiteCode() );
            if ( hasSite ) {
                siteCodes.add( site.getSiteCode() );
            }
        }
        response.setSiteCodeList( siteCodes );
        return response;
    }

    public SupplierDefaultContactResponseDTO getDefaultInternalContacts ( SupplierDefaultContactRequestDTO req ) {
        SupplierDefaultContactResponseDTO response = new SupplierDefaultContactResponseDTO();
        // Get Site details
        // get appropriate site
        String name;
        SupplierContactDTO contact;
        SiteDetailsResultDTO temp = getSiteDetails( req.getBusinessUnit(), req.getSupplier(), req.getSiteCode() );
        if ( temp != null ) {
            if ( !isNullorEmpty(temp.getDefaultInternalContact1()) ) {
                name = utilService.loginOrGroup( temp.getDefaultInternalContact1(), req.getBusinessUnit() );
                contact = new SupplierContactDTO( temp.getDefaultInternalContact1(), name );
                response.getContactList().add( contact );
            }
            if ( !isNullorEmpty(temp.getDefaultInternalContact2()) ) {
                name = utilService.loginOrGroup( temp.getDefaultInternalContact2(), req.getBusinessUnit() );
                contact = new SupplierContactDTO( temp.getDefaultInternalContact2(), name );
                response.getContactList().add( contact );
            }
        }
        if ( response.getContactList().size() == 0 ) {
            // no contacts on the site, go for the sr_category
            // get supplier
            GVendor sup = gVendorDAO.getGVendor( req.getSupplier(), req.getBusinessUnit() );
            //
            // get SR Category
            SrSetup sset = null;
            if ( sup != null ) {
                sset = srSetupDAO.getActiveCategory( sup.getSrCategory(), req.getBusinessUnit() );
            }
            if ( sset != null ) {
                if ( sset.getDefaultInternalContact1() != null ) {
                    name = utilService.loginOrGroup( sset.getDefaultInternalContact1(), req.getBusinessUnit() );
                    contact = new SupplierContactDTO( sset.getDefaultInternalContact1(), name );
                    response.getContactList().add( contact );
                }
                if ( sset.getDefaultInternalContact2() != null ) {
                    name = utilService.loginOrGroup( sset.getDefaultInternalContact2(), req.getBusinessUnit() );
                    contact = new SupplierContactDTO( sset.getDefaultInternalContact2(), name );
                    response.getContactList().add( contact );
                }
            }
        }

        return response;
    }

    public SiteDetailsResultDTO getSiteDetails(String bu, String supplier, String siteCode) {
        GBusinessUnit gbu = businessUnitDao.getGBusinessUnit( bu );
        SiteDetailsResultDTO temp = supplierMasterDAO.getSiteDetails( bu, supplier, siteCode, true );
        if (temp == null || (gbu != null && "F".equals(gbu.getActivateSupplierBySiteCode()))) {
            // are we site code managed?
            String sCode = siteCode;
            sCode = gbu.getDefaultSiteCode();
            boolean isActivateSupplierBySiteCode = !"F".equals(gbu.getActivateSupplierBySiteCode());
            temp = supplierMasterDAO.getSiteDetails(bu, supplier, sCode, isActivateSupplierBySiteCode);
        }
        return temp;
    }

    public SupplierDefaultContactResponseDTO getDefaultContactsWithNames ( SupplierDefaultContactRequestDTO req ) {
        SupplierDefaultContactResponseDTO response = new SupplierDefaultContactResponseDTO();
        // Get Site details
        // get appropriate site
        AcIds name;
        SupplierContactDTO contact;
        SiteDetailsResultDTO temp = getSiteDetails( req.getBusinessUnit(), req.getSupplier(), req.getSiteCode() );
        if ( temp != null ) {
            if ( !isNullorEmpty(temp.getDefaultInternalContact1()) ) {
                name = utilService.loginDetails( temp.getDefaultInternalContact1(), req.getBusinessUnit() );
                contact = new SupplierContactDTO( temp.getDefaultInternalContact1(), name.getFirstname(), name.getLastname() );
                contact.setPrimary(true);
                response.getContactList().add( contact );
            }
            if ( !isNullorEmpty(temp.getDefaultInternalContact2()) ) {
                name = utilService.loginDetails( temp.getDefaultInternalContact2(), req.getBusinessUnit() );
                contact = new SupplierContactDTO( temp.getDefaultInternalContact2(), name.getFirstname(), name.getLastname() );
                contact.setPrimary(false);
                response.getContactList().add( contact );
            }
        }
        if ( response.getContactList().size() == 0 ) {
            // no contacts on the site, go for the sr_category
            // get supplier
            GVendor sup = gVendorDAO.getGVendor( req.getSupplier(), req.getBusinessUnit() );
            //
            // get SR Category
            SrSetup sset = null;
            if ( sup != null ) {
                sset = srSetupDAO.getActiveCategory( sup.getSrCategory(), req.getBusinessUnit() );
            }
            if ( sset != null ) {
                if ( !isNullorEmpty(sset.getDefaultInternalContact1()) ) {
                    name = utilService.loginDetails( sset.getDefaultInternalContact1(), req.getBusinessUnit() );
                    contact = new SupplierContactDTO( sset.getDefaultInternalContact1(), name.getFirstname(), name.getLastname() );
                    contact.setPrimary(true);
                    response.getContactList().add( contact );
                }
                if ( !isNullorEmpty(sset.getDefaultInternalContact2()) ) {
                    name = utilService.loginDetails( sset.getDefaultInternalContact2(), req.getBusinessUnit() );
                    contact = new SupplierContactDTO( sset.getDefaultInternalContact2(), name.getFirstname(), name.getLastname() );
                    contact.setPrimary(false);
                    response.getContactList().add( contact );
                }
            }
        }
        return response;
    }

    public SupplierStatusListResponseDTO getSupplierStatusList ( BaseSupplierRequestDTO req ) {
        SupplierStatusListResponseDTO response = new SupplierStatusListResponseDTO();
        logger.debug( "getSupplierStatusList: " + req.isManageSupplierBySiteCode() + ":" + req.getSiteCode() );
        if ( req.isManageSupplierBySiteCode() && StringUtils.isEmpty( req.getSiteCode() ) ) {
            response.setMessageType( EnumTypes.MESSAGE_TYPE.WARNING );
            response.setMessage( "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING" );
            return response;
        }
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add( req.getBusinessUnit() );
        businessUnits.add( req.getMasterBusinessUnit() );

        List<SupplierStatusDTO> status = supplierStatusCodesDao.getStatusBySupplier( req.getSupplierNumber(),
                                                                                     req.isManageSupplierBySiteCode() ? req.getSiteCode() : req.getDefaultBusinessUnitSiteCode(),
                                                                                     req.getBusinessUnit(), businessUnits );
        response.setSupplierStatusList( status );
        return response;
    }

    public SupplierStatusListResponseDTO updateSupplierStatus ( SupplierStatusUpdateRequestDTO req ) throws Exception {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add( req.getBusinessUnit() );
        businessUnits.add( req.getMasterBusinessUnit() );

        //Insert record in SR_STAT_CHANGE
        SupplierStatusDTO supplierStatusDto = req.getSupplierStatus();
        SrStatChange supplierStatus = new SrStatChange();
        supplierStatusDto.setVNumber( req.getSupplierNumber() );
        supplierStatusDto.setCDatetime( dateUtils.getCurrentUTCDate() );
        supplierStatusDto.setLoginid( req.getLoginId() );
        supplierStatusDto.setSiteCode( req.isManageSupplierBySiteCode() ? req.getSiteCode() : req.getDefaultBusinessUnitSiteCode() );
        BeanUtils.copyProperties( supplierStatusDto, supplierStatus, PropertyHelper.getNullPropertyNames(supplierStatusDto));
        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(supplierStatus.getVNumber(), supplierStatus.getBusinessUnit());
        Boolean success = supplierStatusCodesDao.createOrUpdateSupplierStatus(supplierStatus, latestSupplierRevision);

        //Update status in G_VENDOR
        GVendor vendor = gVendorDAO.getGVendor( req.getSupplierNumber(), req.getBusinessUnit() );
        if (isNull(vendor)) {
            vendor = gVendorDAO.getGVendor( req.getSupplierNumber(), req.getMasterBusinessUnit() );
        }
        if( !req.isManageSupplierBySiteCode()) {
            vendor.setVStatus( supplierStatus.getNewStatus() );
            vendor.setSupplierStatus(supplierStatus.getSupplierStatus());
            gVendorDAO.updateSmRecord( vendor, utilService.getCurrentLoginId(), dateUtils.getCurrentUTCDate() );
        }
        

        //Create outbound record
        if ( success ) {
            this.updateGHostVendorStatus( supplierStatus, supplierStatusDto, req, vendor );
        }
        supplierStatusDto.setVNumber( req.getSupplierNumber() );
        supplierStatusDto.setCDatetime( dateUtils.getCurrentUTCDate() );
        supplierStatusDto.setLoginid( req.getLoginId() );
        List<SupplierStatusDTO> supplierStatusDtoList = new ArrayList<>();
        supplierStatusDtoList.add(supplierStatusDto);

        SupplierStatusListResponseDTO response = new SupplierStatusListResponseDTO();
        response.setSupplierStatusList( supplierStatusDtoList );
        return response;
    }

    private void updateGHostVendorStatus ( SrStatChange supplierStatus, SupplierStatusDTO supplierStatusDto, SupplierStatusUpdateRequestDTO req, GVendor gVendor ) throws SQLException {
        GHostVendorStatus gHostVendorStatus = new GHostVendorStatus();
        BeanUtils.copyProperties( supplierStatus, gHostVendorStatus );
        gHostVendorStatus.setVStatus( supplierStatus.getNewStatus() );
        gHostVendorStatus.setTranstat( "R" );
        gHostVendorStatus.setHostOrganization( gVendor.getHostOrganization() );

        //Put status description
        gHostVendorStatus.setStatusDesc( supplierStatusDto.getStatusDescription() );

        //Set the rating in outbound record
        BaseSupplierRequestDTO params = new BaseSupplierRequestDTO();
        BeanUtils.copyProperties( req, params );
        SupplierRatingDTO ratings = supplierRatingService.getCurrentRating( params );
        gHostVendorStatus.setVOverall( ratings.getOverall1Month() );
        gHostVendorStatus.setVOverall3( ratings.getOverall3Month() );
        gHostVendorStatus.setVOverall6( ratings.getOverall6Month() );
        gHostVendorStatus.setVOverall12( ratings.getOverall12Month() );
        supplierStatusCodesDao.updateGHostVendorStatus( gHostVendorStatus );
    }

    public PartStatusMassUpdateResponseDTO processPartStatusMassUpdate ( PartStatusMassUpdateRequestDTO req ) throws Exception {
        PartStatusMassUpdateResponseDTO response = new PartStatusMassUpdateResponseDTO();

        List<PartStatusSaveRequestDTO> partStatusRecords = req.getPartStatusRecords();
        List<PartStatusSaveResponseDTO> responseRecords = new ArrayList<PartStatusSaveResponseDTO>();

        boolean haveFailure = false;
        SrPartNumberStatus partStatus = null;
        PartStatusSaveResponseDTO partStatusResponse = null;
        for ( PartStatusSaveRequestDTO record : partStatusRecords ) {
            // if we don't have a PK, see if we can get one
            if ( record.getSrPartNumberStatusPk() == 0 ) {
                partStatus = srPartNumberStatusDAO.getPartStatusRecord(
                        record.getSupplierNumber(),
                        record.getPartNumber(),
                        record.getSiteCode(),
                        record.getBusinessUnit(),
                        record.getHostOrganization() );
                if ( partStatus != null ) {
                    record.setSrPartNumberStatusPk( partStatus.getSrPartNumberStatusPk() );
                }
            }
            //
            partStatusResponse = this.createOrUpdatePartStatus( record );
            if ( !partStatusResponse.isIsSuccess() ) {
                haveFailure = true;
            } else {
                this.updateGHostPartStatus( record, false );
            }
            responseRecords.add( partStatusResponse );
        }
        removeSupplierSiteCodeAssociationFromDocument(partStatusRecords);
        response.setPartStatusSaveResponseDTOList( responseRecords );
        if ( haveFailure ) {
            response.setMessage( "Something Failed" );
        }
        return response;
    }

    private void updateGHostPartStatus ( PartStatusSaveRequestDTO partStatus, boolean isDeleting ) throws SQLException {
        //get record from G_HOST_VENDOR_PART_STATUS for associated supplier, siteCode, part Number, BU and Host organization
        //create new record in G_HOST_VENDOR_PART_STATUS if doesn't exist
        //If record already exist than updateRelation TRANSTAT = 'R'
        GVendor vendor = gVendorDAO.getGVendor(partStatus.getSupplierNumber(), partStatus.getBusinessUnit());
        boolean isNewRecord = false;
        GHostVendorPartStatus gHostVendorPartStatus = srPartNumberStatusDAO.getGHostVendorPartStatus( partStatus.getSupplierNumber(), partStatus.getPartNumber(), partStatus.getBusinessUnit(), partStatus.getSiteCode(), partStatus.getHostOrganization() );
        if ( gHostVendorPartStatus == null ) {
            gHostVendorPartStatus = new GHostVendorPartStatus();
            gHostVendorPartStatus.setSupplierNumber( gHostVendorPartStatus.getSupplierNumber() );
            GItemMaster part = itemDAO.getItemMaster(partStatus.getPartNumber(), partStatus.getBusinessUnit());
            if (!isNull(part)) {
                gHostVendorPartStatus.setHostMrpType(part.getHostMrpType());
            }
            isNewRecord = true;
        } else if( "A".equals(gHostVendorPartStatus.getTransType())) {
            gHostVendorPartStatus.setGHostVendorPartStatusPk(0);
            gHostVendorPartStatus.setTransId(0);
        }
        BeanUtils.copyProperties( partStatus, gHostVendorPartStatus );
        gHostVendorPartStatus.setHostOrganizationAsl( partStatus.getHostOrganization() );
        gHostVendorPartStatus.setHostOrganizationPart( partStatus.getHostOrganization() );
        gHostVendorPartStatus.setHostOrganizationVendor(vendor.getHostOrganization());
        if ( isDeleting ) {
            gHostVendorPartStatus.setTransType( "D" );
        } else {
            gHostVendorPartStatus.setTransType( isNewRecord ? "A" : "U" );
        }
        gHostVendorPartStatus.setTranstat( "R" );
        srPartNumberStatusDAO.updateGHostVendorPartStatus( gHostVendorPartStatus );
    }

    public PartStatusListResponseDTO getPartStatusList ( PartStatusRequestDTO req ) {
        PartStatusListResponseDTO response = new PartStatusListResponseDTO();
        logger.debug( "getPartStatusList: " + req.isManageSupplierBySiteCode() + ":" + req.getSiteCode() );
        if ( req.isManageSupplierBySiteCode() && StringUtils.isEmpty( req.getSiteCode() ) ) {
            response.setMessageType( EnumTypes.MESSAGE_TYPE.WARNING );
            response.setMessage( "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING" );
            return response;
        }
        List<PartStatusResponseDTO> responseList = null;
        responseList = supplierMasterDAO.getPartStatusList( req.getBusinessUnit(),
                req.getSupplierNumber(),
                req.getSiteCode() );

        response.setPartStatusResponseDTO( responseList );
        response.setBusinessUnit( req.getBusinessUnit() );
        return response;
    }

    public PartStatusSaveResponseDTO createOrUpdatePartStatus ( PartStatusSaveRequestDTO req ) throws Exception {
        PartStatusSaveResponseDTO response = new PartStatusSaveResponseDTO();

        SrPartNumberStatus partStatus = new SrPartNumberStatus();
        BeanUtils.copyProperties( req, partStatus, "" );

        String userId = userInfo.getLoginId();
        Date now = dateUtils.getCurrentUTCDate();
        // set who and date
        partStatus.setWhoModified( userId );
        partStatus.setDateModified( now );
        long supplierRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplierNumber(), req.getBusinessUnit());
        boolean success = srPartNumberStatusDAO.updateSmRecord( partStatus, supplierRevision);
        response.setIsSuccess( success );
        response.setSmRecord( partStatus );
        return response;
    }

    public boolean createOrUpdatePartStatus ( SrPartNumberStatus partStatus) throws Exception {
        long supplierRevision = gVendorDAO.getMaxSupplierRevision(partStatus.getSupplierNumber(), partStatus.getBusinessUnit());
        boolean success = srPartNumberStatusDAO.updateSmRecord( partStatus, supplierRevision);
        return success;
    }

    public PartStatusResponseDTO getPartStatusRecord ( PartStatusRequestDTO req ) {
        PartStatusResponseDTO response = new PartStatusResponseDTO();
        SrPartNumberStatus record = null;
        record = srPartNumberStatusDAO.getPartStatusRecord( req.getSupplierNumber(),
                req.getPartNumber(),
                req.getSiteCode(),
                req.getBusinessUnit(),
                req.getHostOrganization() );
        if ( record == null ) {
            return response;
        } else {
            BeanUtils.copyProperties( record, response, "" );
            return response;
        }
    }

    public GBusinessUnitResponseDTO getHostOrganization ( CodeRequestDTO req ) {

        GBusinessUnitResponseDTO response = null;
        response = supplierMasterDAO.getHostOrganization( req.getBusinessUnit() );
        return response;
    }

    public EffectiveDateFlagsResponseDTO getEffectiveDateFlags ( VendorSurveyRequestDTO req ) {
        return supplierMasterDAO.getEffectiveDateFlags( req.getBusinessUnit(), req.getSupplierNumber() );
    }

    public Boolean deletePartStatus ( PartStatusSaveRequestDTO req ) throws SQLException {

        SrPartNumberStatus partStatus = srPartNumberStatusDAO.getPartStatusRecord( req.getSupplierNumber(),
                req.getPartNumber(),
                req.getSiteCode(),
                req.getBusinessUnit(),
                req.getHostOrganization() );
        long supplierRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplierNumber(), req.getBusinessUnit());
        boolean response = srPartNumberStatusDAO.deletePartNumberStatus(partStatus, supplierRevision, utilService.getCurrentLoginId(), dateUtils.getCurrentUTCDate());
        if ( response ) {
            this.updateGHostPartStatus( req, true );
        }
        return response;

    }

    public SrCommodityStatusMassUpdateResponseDTO processSrCommodityStatusMassUpdate ( SrCommodityStatusMassUpdateRequestDTO req ) throws Exception {
        SrCommodityStatusMassUpdateResponseDTO response = new SrCommodityStatusMassUpdateResponseDTO();

        List<SrCommodityStatusSaveRequestDTO> commodityRecords = req.getCommodityRecords();
        
        SrCommodityStatus partStatus = null;
        long latestSupplierRevision = 1L;
        if(!commodityRecords.isEmpty()) {
            latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(commodityRecords.get(0).getSupplierNumber(), commodityRecords.get(0).getBusinessUnit());
        }
        for ( SrCommodityStatusSaveRequestDTO record : commodityRecords ) {
            partStatus = srCommodityStatusDAO.getCommodityStatus( record.getCommRefNum(), record.getSupplierNumber(), record.getSiteCode(), record.getBusinessUnit() );
            if ( partStatus == null ) {
                record.setSrCommodityStatusPk( 0L );
            } else {
                record.setSrCommodityStatusPk( partStatus.getSrCommodityStatusPk() );
            }
            SrCommodityStatus commodityStatus = new SrCommodityStatus();
            BeanUtils.copyProperties( record, commodityStatus, "" );

            boolean success = srCommodityStatusDAO.saveCommodityStatus( commodityStatus, latestSupplierRevision );

            if ( success ) {
                srCommodityStatusDAO.updateGHostVendorCommodityStatus( record.getBusinessUnit(), record.getSupplierNumber(), record.getSupplierStatus(), record.getSiteCode(), record.getCommRefNum() );
            }

            //responseRecords.add(partStatusResponse);
        }
        //response.setSrCommodityStatusSaveResponseDTOList(responseRecords);
        return response;
    }

    public SrCommodityStatusListResponseDTO getCommodityStatusList ( SrCommodityStatusRequestDTO req ) {
        SrCommodityStatusListResponseDTO response = new SrCommodityStatusListResponseDTO();
        List<SrCommodityStatusResponseDTO> responseList = null;
        logger.debug( "getCommodityStatusList: " + req.isManageSupplierBySiteCode() + ":" + req.getSiteCode() );
        if ( req.isManageSupplierBySiteCode() && StringUtils.isEmpty( req.getSiteCode() ) ) {
            response.setMessageType( EnumTypes.MESSAGE_TYPE.WARNING );
            response.setMessage( "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING" );
            return response;
        }
        responseList = srCommodityStatusDAO.getCommodityStatusList( req.getBusinessUnit(),
                req.getSupplierNumber(),
                req.getSiteCode() );

        response.setCommodityStatusResponseDTO( responseList );
        response.setBusinessUnit( req.getBusinessUnit() );
        return response;
    }

    public SrCommodityStatusSaveResponseDTO saveSrCommodityStatus ( SrCommodityStatusSaveRequestDTO req ) throws Exception {
        SrCommodityStatusSaveResponseDTO response = new SrCommodityStatusSaveResponseDTO();
        long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplierNumber(), req.getBusinessUnit());
        SrCommodityStatus commodityStatus = srCommodityStatusDAO.getCommodityStatus(req.getCommRefNum(), req.getSupplierNumber(), req.getSiteCode(), req.getBusinessUnit());
        if(isNull(commodityStatus)){
            commodityStatus = new SrCommodityStatus();
        }
        String[] ignoreProperties = {"hostMrpType", "hostOrganization", "hostLastImportDate"};
        BeanUtils.copyProperties( req, commodityStatus, ignoreProperties );
        commodityStatus.setDateModified(dateUtils.getCurrentUTCDate());

        boolean success = srCommodityStatusDAO.saveCommodityStatus( commodityStatus, latestSupplierRevision );

        if ( success ) {
            BeanUtils.copyProperties( commodityStatus, req );
            insertIntoHostCommodityVendorTable(req);
        }
        response.setIsSuccess( success );
        response.setSmRecord( commodityStatus );
        return response;
    }

    public SrCommodityStatusResponseDTO getSrCommodityStatusRecord ( SrCommodityStatusRequestDTO req ) {
        SrCommodityStatusResponseDTO response = new SrCommodityStatusResponseDTO();
        SrCommodityStatus record = null;
        record = srCommodityStatusDAO.getCommodityStatus( req.getCommRefNum(),
                req.getSupplierNumber(),
                req.getSiteCode(),
                req.getBusinessUnit() );

        BeanUtils.copyProperties( record, response, "" );

        return response;
    }
    
    public SrQICRanksAuditResponseDTO getSrQICRanksAudit ( SrQICRanksAuditRequestDTO req ) {
        SrQICRanksAuditResponseDTO response = new SrQICRanksAuditResponseDTO();
        List<SrQicRanksAudit> srQICRanksAudit = qicRanksDAO.getSrQICRanksAudit(req.getSrCategory(), req.getBusinessUnit(), req.getSiteCode(), req.getSupplierNumber(),req.getQicCode());
         for (int i = 0; i < srQICRanksAudit.size(); i++) {
            if (srQICRanksAudit.get(i).getCommentsMtsn() != null) {
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("SR");
                memoReq.setMtsn(srQICRanksAudit.get(i).getCommentsMtsn());
                memoReq.setrStatus("A");
                memoReq.setBusinessUnit(userInfo.getBusinessUnit());
                MemoResponseDTO memoText = memoService.getMemoText(memoReq, srQICRanksAudit.get(i).getBusinessUnit());
                srQICRanksAudit.get(i).setCommentText(memoText.getText());
            }
        }
        response.setSrQICRanksAuditList(srQICRanksAudit);
        return response;
    }
    
    public SrQICRanksResponseDTO getQualitativeAnalysisData ( SrQICRanksRequestDTO req ) {
        SrQICRanksResponseDTO response = new SrQICRanksResponseDTO();
        logger.debug( "getQualitativeAnalysisData: " + req.isManageSupplierBySiteCode() + ":" + req.getSiteCode() );
        if ( req.isManageSupplierBySiteCode() && StringUtils.isEmpty( req.getSiteCode() ) ) {
            response.setMessageType( EnumTypes.MESSAGE_TYPE.WARNING );
            response.setMessage( "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING" );
            return response;
        }
        List<SrQicRanks> qicRanksList = qicRanksDAO.getSrQICRankList( req.getSrCategory(), req.getBusinessUnit(), req.getSiteCode(), req.getSupplierNumber() );
        this.getSrQICRankMemoText(qicRanksList);
        response.setSrQICRanksList( qicRanksList );
        return response;
    }

    public SrQICRanksSaveResponseDTO updateSrQICRanksRecords ( SrQICRanksSaveRequestDTO req ) throws SQLException {
        SrQICRanksSaveResponseDTO response = new SrQICRanksSaveResponseDTO();
        List<SrQicRanks> srQicListResponse = new ArrayList<>();
        List<SrQicRanks> srQicRanksList = req.getSrQicRanksList();
        List<SrQicRanks> srQicRanksFromDb = qicRanksDAO.getSrQICRankList( req.getSrCategory(), req.getBusinessUnit(), req.getSiteCode(), req.getSupplierNumber() );
        for ( SrQicRanks srQicRanks : srQicRanksList ) {
            SrQicRanks srQicRanksUpdate = null;
            SrQicRanks fetchedSrQicRanks = null;
//            nclineC.setNcsn(req.getNcsn());
            boolean found = false;
            for ( int i = 0; i < srQicRanksFromDb.size() && !found; i++ ) {
                if ( srQicRanksFromDb.get( i ).getQicCode().equals( srQicRanks.getQicCode() ) ) {
                    fetchedSrQicRanks = srQicRanksFromDb.get( i );
                    found = true;
                }
            }
            this.updateSrQICRankMemoText( srQicRanks );
            boolean canSave = false;
            SrQicRanks updatesSrQicRanks = new SrQicRanks();
            BeanUtils.copyProperties( srQicRanks, updatesSrQicRanks, PropertyHelper.getNullPropertyNames( srQicRanks ) );

            String[] excludedProperties = {"supplierNumber","qicCode","qicWeight","businessUnit","srCategory","siteCode","score","commentText","commentsRevised","revisedBy","dateRevised","revision"};
            canSave = PropertyHelper.isModified( fetchedSrQicRanks, updatesSrQicRanks, false, excludedProperties );
            srQicRanksUpdate = fetchedSrQicRanks;
            if ( !canSave ) {
                srQicListResponse.add( srQicRanksUpdate );
            }
            if ( !canSave ) {
                continue;
            }

            String[] excludedProperties_ = {};
            BeanUtils.copyProperties( updatesSrQicRanks, srQicRanksUpdate, excludedProperties_ );
            srQicRanksUpdate.setRevisedBy(userInfo.getLoginId());
            srQicRanksUpdate.setDateRevised(dateUtils.getCurrentUTCDate());
            srQicRanksUpdate.setRevision(srQicRanksUpdate.getRevision() + 1);
            qicRanksDAO.updateSrQICRanksRecord( srQicRanksUpdate );
            srQicListResponse.add( srQicRanksUpdate );
            this.getSrQICRankMemoText( srQicListResponse );
            srQicRanksUpdate.setCommentsRevised(false);         
        }
        response.setSrQICRanksList( srQicListResponse );
        return response;
    }
    
    public SrQICRanksPreviewResponseDTO previewSrQICRanks (SrQICRanksPreviewRequestDTO req) throws SQLException{
        SrQICRanksPreviewResponseDTO response = new SrQICRanksPreviewResponseDTO();
        List<SrQICRanksPreviewDTO> previewList = new ArrayList<>();
        GVendor vendor = gVendorDAO.getGVendor(req.getSupplierNumber(), req.getBusinessUnit());
        GBusinessUnit bu = businessUnitDao.getGBusinessUnit(req.getBusinessUnit());
        if(!vendor.getSrCategory().equals(req.getSrCategory())){
            response.setNewPreview(Boolean.TRUE);
            //get all vendor sites
            List<GVendorSites> siteList = supplierMasterDAO.getSiteDetailsList(vendor.getBusinessUnit(), req.getSupplierNumber(), "A", bu.getActivateSupplierBySiteCode(), userInfo.getDefaultSiteCode());
            for(GVendorSites site : siteList){
                //get current list
                List<SrQicRanks> srQicRanksFromDb = qicRanksDAO.getSrQICRankList( vendor.getSrCategory(), vendor.getBusinessUnit(), site.getSiteCode(), req.getSupplierNumber() );
                //get new possible list 
                List<SrQicWeights> qicWeights = srSetupDAO.getQicWeights(req.getSrCategory(), req.getBusinessUnit());
                SrQICRanksPreviewDTO preview = new SrQICRanksPreviewDTO(site.getSiteCode());
                for(SrQicWeights weights : qicWeights){ 
                    SrQicRanks tmpRank = new SrQicRanks();
                    for(SrQicRanks ranks : srQicRanksFromDb) {
                        if(weights.getQicCode().equals(ranks.getQicCode())){
                            //calculate new rank based on new weight and old score. we are matching users score
                            ranks.setQicWeight(weights.getQicWeight());
                            ranks.setScore(BigDecimal.valueOf((double)((double)ranks.getRank()/100L)*ranks.getQicWeight()));
                            ranks.setSrCategory(req.getSrCategory());
                            tmpRank.setRevision(tmpRank.getRevision() + 1);
                            tmpRank = ranks;
                        }
                    }
                    if(isNullorEmpty(tmpRank.getQicCode())){
                        tmpRank = new SrQicRanks(req.getSupplierNumber(), weights.getQicCode(), weights.getQicWeight(), 100L, weights.getBusinessUnit(), weights.getSrCategory(), site.getSiteCode(), BigDecimal.valueOf(weights.getQicWeight()),userInfo.getLoginId(), dateUtils.getCurrentUTCDate(),1);
                    }
                    preview.addSrQicRanks(tmpRank);
                }
                previewList.add(preview);
            }
        }
        response.setSrQICRanksList(previewList);
        return response;
    }
    
    private void updateSrQICRankMemoText(SrQicRanks srQicRanks) {
        if (srQicRanks.isCommentsRevised()) {
            srQicRanks.setCommentsMtsn(memoService.saveMemo("SR", srQicRanks.getBusinessUnit(), srQicRanks.getCommentText(), 0L));
        }
    }

    private void getSrQICRankMemoText(List<SrQicRanks> srQicRanks) {
        for (int i = 0; i < srQicRanks.size(); i++) {
            if (srQicRanks.get(i).getCommentsMtsn() != null) {
                MemoRequestDTO memoReq = new MemoRequestDTO();
                memoReq.setModuleType("SR");
                memoReq.setMtsn(srQicRanks.get(i).getCommentsMtsn());
                memoReq.setrStatus("A");
                memoReq.setBusinessUnit(userInfo.getBusinessUnit());
                MemoResponseDTO memoText = memoService.getMemoText(memoReq, srQicRanks.get(i).getBusinessUnit());
                srQicRanks.get(i).setCommentText(memoText.getText());
            }
        }
    }

    public Boolean deleteCommodityStatus ( SrCommodityStatusSaveRequestDTO req ) {
        Boolean result = false;
        SrCommodityStatus commodityStatus = srCommodityStatusDAO.getCommodityStatus( req.getCommRefNum(),
                req.getSupplierNumber(),
                req.getSiteCode(),
                req.getBusinessUnit() );
        if ( commodityStatus == null ) {
            return false;
        } else {
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplierNumber(), req.getBusinessUnit());
            result = srCommodityStatusDAO.deleteCommodityStatus( commodityStatus, latestSupplierRevision, utilService.getCurrentLoginId(), dateUtils.getCurrentUTCDate());
        }
        // mark G_HOST record deleted
        if ( result ) {
            result = srCommodityStatusDAO.deleteGHostVendorCommodityStatus( req.getBusinessUnit(), req.getSupplierNumber(), req.getSiteCode(), req.getCommRefNum() );
        }
        return result;
    }

    public CommCodeListResponseDTO getCommCodeList ( CodeRequestDTO req ) {

        CommCodeListResponseDTO response = new CommCodeListResponseDTO();
        List<GCommCode> commCodeList = null;
        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        commCodeList = gCommCodeDAO.getCommCodeList( buList );
        response.setCommCodeList( commCodeList );

        return response;
    }

    public DmDocumentListResultDTO validateRequest(DmDocumentRequestDTO req ) {
        DmDocumentListResultDTO response = new DmDocumentListResultDTO();
        if ( StringUtils.isEmpty(req.getSiteCode()) ) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.WARNING);
            response.setMessage("PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING");
        }
        return response;
    }

    public List<DmDocumentResultDTO> getDmDocumentList ( DmDocumentRequestDTO req ) throws SQLException {
        //DmDocumentListResponseDTO response = new DmDocumentListResponseDTO();
        List<DmDocumentResultDTO> responseList = null;
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        Map<String, List<String> > allowDenyMap = userService.getAllowDenyMap(req.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        List<String> allowedDmTypes = allowDenyMap.get("DMTypesView");
        responseList = dmDocumentDAO.getDmDocumentList(req.getBusinessUnit(),
                req.getSupplierNumber(),
                req.getSiteCode(), userInfo.getLoginId(), allowedDmTypes);

        //response.setPartStatusResponseDTO(responseList);
        //response.setBusinessUnit(req.getBusinessUnit());
        return responseList;
    }

    public DmDocumentResultDTO getMaxDmDocument ( DmDocumentRequestDTO req ) {

        DmDocumentResultDTO response = null;
        response = dmDocumentDAO.getMaxDmDocument( req.getBusinessUnit() );
        return response;
    }

    public DmDocumentResultDTO getDmDocument ( DmDocumentRequestDTO req ) {

        DmDocumentResultDTO response = null;
        response = dmDocumentDAO.getDmDocument( req.getDmsn(),
                req.getBusinessUnit() );
        return response;
    }

    public DmDocumentResultDTO isDmsnUnique ( DmDocumentRequestDTO req ) {

        DmDocumentResultDTO response = null;
        response = dmDocumentDAO.getDmDocument( req.getDmsn(),
                req.getBusinessUnit() );
        if ( response.getFilename().length() > 0 ) {
            response.setSuccess( true );
        } else {
            response.setSuccess( false );
        }

        return response;
    }

    public DMRepositoryResultDTO getMaxDmRepository ( DMRepositoryRequestDTO req ) {

        DMRepositoryResultDTO response = null;
        response = dmRepositoryDAO.getMaxDmRepository( req.getBusinessUnit() );
        return response;
    }

    public DMRepositoryResultDTO getDmRepository ( DMRepositoryRequestDTO req ) {

        DMRepositoryResultDTO response = null;
        response = dmRepositoryDAO.getDmRepository( req.getDmrsn(),
                req.getBusinessUnit() );
        return response;
    }

    public DMRepositoryResultDTO addDmDocument ( DmDocumentSaveRequestDTO req ) throws Exception {
        DMRepositoryResultDTO response = new DMRepositoryResultDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits( req.getBusinessUnit() );
        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(req.getBusinessUnit());
        boolean activeBySiteCode = gBusinessUnit != null && "T".equals(gBusinessUnit.getActivateSupplierBySiteCode());
        List<DmAppr> apprList = null;
        Set<String> emailSet = null;
        Set<String> notifySet = null;
        // validate
        RiRecord riRec = null;
        DmType dmType = null;
        if ( StringUtils.isNotEmpty( req.getDmTypeCode() ) ) {
            dmType = dmTypeDAO.getDmType( businessUnitList, req.getDmTypeCode() );
            if ( dmType == null ) {
                response.setMessage( "DM_TYPE_REQUIRED" );
                return response;
            }
            if ( "R".equals( dmType.getAutoLinkDoc() ) ) {
                if ( StringUtils.isEmpty( req.getReceiverNum() ) ) {
                    response.setMessage( "RECEIVER_REQUIRED" );
                    return response;
                }
                // lookup the risn
                String siteCode =  ("F".equals(gBusinessUnit.getActivateSupplierBySiteCode()) && req.getSiteCode().equals(userInfo.getDefaultSiteCode())) ? null : req.getSiteCode();
                List<RiRecord> riList = riRecordDAO.getRiRecordsBySupplier( req.getReceiverNum(), buList, req.getSupplier(), siteCode);
                switch ( riList.size() ) {
                    case 0:
                        response.setMessage( "RECEIVER_REQUIRED" );
                        return response;
                    case 1:
                        riRec = riList.get( 0 );
                    default:
                        // see if my bu is present
                        for ( RiRecord rec : riList ) {
                            if ( rec.getBusinessUnit().equals( req.getBusinessUnit() ) ) {
                                riRec = rec;
                                break;
                            }
                        }
                        if ( riRec == null ) {
                            // take the first...
                            riRec = riList.get( 0 );
                        }
                        break;
                }
            }
            if ( "P".equals( dmType.getAutoLinkDoc() ) ) {
                FindFormPoListRequestDTO poreq = new FindFormPoListRequestDTO();
                if ( StringUtils.isEmpty( req.getPoNumber() ) || req.getPoLine() == null
                        || req.getReleaseNum() == null ) {
                    response.setMessage( "PO_SET_VALID_REQUIRED" );
                    return response;
                }
                poreq.setPoNumber( req.getPoNumber() );
                poreq.setPoLineNumber( req.getPoLine() );
                poreq.setReleaseNumber( req.getReleaseNum() );
                poreq.setSupplier(req.getSupplier());
                poreq.setSiteCode(req.getSiteCode());
                List<RiPoLineItemDTO> poList = poLineItemDAO.getPoNumberPerModule( buList, poreq, activeBySiteCode);
                if ( poList.size() == 0 ) {
                    response.setMessage( "PO_SET_VALID_REQUIRED" );
                    return response;
                }
            }
        }

        Date now = dateUtils.getCurrentUTCDate();
        Date tnow = DateUtils.truncate( now );
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );

            DmDocument document = new DmDocument();
            document.setDefaults();
            document.setRevision( 1L );
            document.setBusinessUnit( req.getBusinessUnit() );
            document.setDocRev( "1A" );
            document.setWhoResp( userInfo.getLoginId() );
            document.setDmrsn(req.getDmrsn());

            if ( dmType != null && "T".equals( dmType.getAutoAssignDocAuthor() ) ) {
                document.setDocAuthor( userInfo.getLoginId() );
            } else if ( StringUtils.isEmpty( req.getDocAuthor() ) ) {
                document.setDocAuthor( userInfo.getLoginId() );
            } else {
                document.setDocAuthor( req.getDocAuthor() );
            }

            if ( dmType != null && StringUtils.isNotEmpty( dmType.getAutoAssignDocOwner() ) ) {
                document.setOwner( dmType.getAutoAssignDocOwner() );
            } else if ( StringUtils.isNotEmpty( req.getOwner() ) ) {
                document.setOwner( req.getOwner() );
            } else {
                document.setOwner( document.getDocAuthor() );
            }

            // DM Status
            if ( StringUtils.isEmpty( req.getDmStatus() ) ) {
                document.setDmStatus( "WE" );
            } else {
                document.setDmStatus( req.getDmStatus() );
            }
            if ( dmType != null && "T".equals( dmType.getAutoProcessFromWe() ) ) {
                List<DmTypeToAprovals> tappr = dmTypeDAO.getDmTypeAprovals( req.getBusinessUnit(), req.getDmTypeCode() );
                document.setDmStatus( "WA" );

                if ( "T".equals( dmType.getAutoReleaseDoc() ) ) {
                    document.setDmStatus( "REL" );
                } else {
                    document.setDmStatus( "WA" );
                }

                switch ( document.getDmStatus() ) {
                    case "WA":
                        // create DM_APPR records.
                        apprList = new ArrayList<>();
                        emailSet = new HashSet<>();
                        boolean first = true;
                        for ( DmTypeToAprovals item : tappr ) {
                            if ( !"T".equals( item.getApprovals() ) ) {
                                continue;
                            }
                            if ( first ) {
                                document.setWhoResp( item.getApprovalGroup() );
                                first = false;
                                if ( StringHelper.isUpperCase( document.getWhoResp() ) ) {
                                    // group
                                    List<String> logins = approvalGroupService.getApprovalGroupsModulePrimaryUsers( item.getApprovalGroup(), req.getBusinessUnit(), "DM" );
                                    if ( logins.size() > 0 ) {
                                        emailSet.add( logins.get( 0 ) );
                                    }
                                } else {
                                    // login
                                    emailSet.add( document.getWhoResp() );
                                }
                            } else if ( "T".equals( dmType.getActivateParallelEmails() ) ) {
                                if ( StringHelper.isUpperCase( item.getApprovalGroup() ) ) {
                                    // group
                                    List<String> logins = approvalGroupService.getApprovalGroupsModulePrimaryUsers( item.getApprovalGroup(), req.getBusinessUnit(), "DM" );
                                    emailSet.addAll( logins );
                                } else {
                                    // login
                                    emailSet.add( item.getApprovalGroup() );
                                }
                            }
                            DmAppr newAppr = new DmAppr();
                            newAppr.setAsmntOrder( item.getAsmntOrder() );
                            newAppr.setDocRev( document.getDocRev() );
                            newAppr.setPresp( item.getApprovalGroup() );
                            newAppr.setBusinessUnit( document.getBusinessUnit() );
                            apprList.add( newAppr );
                        }
                        break;
                    case "REL":
                        notifySet = new HashSet<>();
                        for ( DmTypeToAprovals item : tappr ) {
                            if ( !"T".equals( item.getNotification() ) ) {
                                continue;
                            }
                            Set<String> tlog = approvalGroupService.getLoginIdsForNotification(null,  MODULE_NAME.DM, EMAIL_TYPE.ASSIGN, buList, item.getApprovalGroup() );
                            notifySet.addAll( tlog );
                        }
                        break;
                    default:
                        break;
                }
            }

            if ( dmType != null && "T".equals( dmType.getAutoFillTitle() ) ) {
                document.setDocTitle( req.getFilename() );
            } else {
                document.setDocTitle( req.getDocTitle() );
            }

            document.setDmCategory( req.getDmCategory() );
            document.setDeptNumber( req.getDeptNumber() );
            document.setDmTypeCode( req.getDmTypeCode() );
            document.setDateModified( now );
            document.setWhoModified( userInfo.getLoginId() );
            document.setDateReleased( now );
            document.setFilename( req.getFilename() );
            if ( dmType != null ) {
                switch ( dmType.getAutoLinkDoc() ) {
                    case "R":
                        document.setDocLinkFrom( "RI" );
                        document.setDocLinkSn( riRec.getRisn() );
                        break;
                    case "P":
                        document.setPoNumber( req.getPoNumber() );
                        document.setPoLine( req.getPoLine() );
                        document.setReleaseNum( req.getReleaseNum() );
                        break;
                    default:
                        break;
                }
            }

            // periodic review
            Date revDate = null;
            if ( dmType != null ) {
                if ( "T".equals( dmType.getReqReviewScheduled() ) ) {

                    Short sres = dmType.getFrequencyNumber();
                    int cnt = sres != null ? sres : 0;

                    switch ( dmType.getFrequencyType() ) {
                        case "D":
                            revDate = dateUtils.addDay( tnow, cnt );
                            break;
                        case "W":
                            revDate = dateUtils.addDay( tnow, cnt * 7 );
                            break;
                        case "M":
                            revDate = DateUtils.addOrSubtractMonths( tnow, cnt );
                            break;
                        case "Y":
                            revDate = DateUtils.addOrSubtractMonths( tnow, cnt * 12 );
                            break;
                        default:
                            revDate = tnow;
                            break;
                    }
                    if ( revDate.before( now ) ) {
                        revDate = now;
                    }
                    document.setDocReviewDate( revDate );
                }

                // escalation date
                Integer ires = null;
                Date baseDate = tnow;
                switch ( document.getDmStatus() ) {
                    case "REL":
                        ires = dmType.getEscNotifyRel();
                        baseDate = revDate != null ? revDate : tnow;
                        break;
                    case "WA":
                        ires = dmType.getEscNotifyWa();
                        break;
                    case "WE":
                        ires = dmType.getEscNotifyWe();
                        break;
                    default:
                        break;
                }
                int notify = ires != null ? ires : 0;

                Date warnDate = nextDateInRange.calculateNextDate( baseDate, notify, document.getBusinessUnit() );
                if ( warnDate.before( now ) ) {
                    warnDate = now;
                }
                document.setNextEscDate( warnDate );

            }

            dmDocumentDAO.saveDmDocument( document, session );

            if ( apprList != null && apprList.size() > 0 ) {
                for ( DmAppr appr : apprList ) {
                    appr.setDmsn( document.getDmsn() );
                    dmDocumentDAO.saveDmAppr( appr, session );
                }
            }

            if ( emailSet != null && emailSet.size() > 0 ) {
                for ( String login : emailSet ) {
                    dmDocumentService.sendDocumentEmail( login, "approval", document, session );
                }
            }
            if ( notifySet != null && notifySet.size() > 0 ) {
                for ( String login : notifySet ) {
                    dmDocumentService.sendDocumentEmail( login, "notify", document, session );
                }
            }

            GDmVendorRel gDmVendorRel = new GDmVendorRel();
            gDmVendorRel.setDmsn( document.getDmsn() );

            gDmVendorRel.setBusinessUnit( req.getBusinessUnit() );
            gDmVendorRel.setSiteCode( req.getSiteCode() );
            gDmVendorRel.setSupplier( req.getSupplier() );
            gDmVendorRel.setWhoModified( req.getOwner() );
            gDmVendorRel.setDateModified(dateUtils.getCurrentUTCDate());
            gDmVendorRel.setNotification("T");
            long supplierRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplier(), req.getBusinessUnit());
            gDmVendorRelDAO.saveGDmVendorRel( gDmVendorRel, supplierRevision, session);

            // aging
            DmAging aging = new DmAging();
            aging.setDmsn( document.getDmsn() );
            aging.setDocRev( document.getDocRev() );
            aging.setBusinessUnit( document.getBusinessUnit() );
            aging.setBeforeStat( "_" );
            aging.setAfterStat( document.getDmStatus() );
            aging.setAfterResp( document.getWhoResp() );
            aging.setActionBy( userInfo.getLoginId() );
            Date nextDate = document.getNextEscDate();
            aging.setActionDate( nextDate == null ? now : nextDate );
            aging.setPrevActionDate( now );
            aging.setAgingMtsn( Long.valueOf( 0 ) );
            aging.setDelayMin( Long.valueOf( 0 ) );
            dmDocumentDAO.saveAgingInfo( aging, session );

            if ( dmType == null || "T".equals( dmType.getAutoReleaseDoc() ) ) {
                // TODO validations? on IDENTIFIER_VALIDATE, TITLE_VALIDATE, REFERENCEDOC_VALIDATE,
                //                      DOCUMENTREV_VALIDATE
                DmReleased dmReleased = new DmReleased();
                dmReleased.setDmsn( document.getDmsn() );
                dmReleased.setDmrsn(req.getDmrsn());
                dmReleased.setDocRev( document.getDocRev() );
                dmReleased.setFilename( document.getFilename() );
                dmReleased.setDateReleased( now );
                dmReleased.setDocSuperseded( "F" );
                dmReleased.setRevSupersedesPreRev( "F" );
                dmReleased.setBusinessUnit( req.getBusinessUnit() );
                dmReleased.setNcsn( 0L );
                dmReleased.setDocumentStoredAs("P");

                dmReleasedDAO.saveDmReleased( dmReleased, session );
            }
        
            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }        

        return response;
    }

    public DMRepositoryResultDTO addGDmVendorRel ( DmDocumentSaveRequestDTO req ) throws Exception {
        DMRepositoryResultDTO response = new DMRepositoryResultDTO(); 
        GDmVendorRel existingGDmVendorRel = gDmVendorRelDAO.getGDmVendorRel(req.getDmsn(), req.getSupplier(), req.getSiteCode(), req.getBusinessUnit());
        
        if (existingGDmVendorRel != null) {
            response.setMessage("DUPLICATE_DM_DOCUMENT_FOR_SUPPLIER");
        } else {
            GDmVendorRel gDmVendorRel = new GDmVendorRel();
            gDmVendorRel.setDmsn( req.getDmsn() );

            gDmVendorRel.setBusinessUnit( req.getBusinessUnit() );
            gDmVendorRel.setSiteCode( req.getSiteCode() );
            gDmVendorRel.setSupplier( req.getSupplier() );
            gDmVendorRel.setWhoModified( req.getOwner() );
            gDmVendorRel.setDateModified( req.getDateModified() );
            if(isNullorEmpty(gDmVendorRel.getNotification())){
                gDmVendorRel.setNotification("T");
            }
            long supplierRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplier(), req.getBusinessUnit());
            gDmVendorRelDAO.saveGDmVendorRel( gDmVendorRel, supplierRevision );
        }

        return response;
    }

    public Boolean deleteGDmVendorRel ( DmDocumentSaveRequestDTO req ) throws Exception {

        Boolean success = false;

        GDmVendorRel gDmVendorRel = gDmVendorRelDAO.getGDmVendorRel( req.getDmsn(),
                req.getSupplier(),
                req.getSiteCode(),
                req.getBusinessUnit() );
        long latestRevision = gVendorDAO.getMaxSupplierRevision(req.getSupplier(), req.getBusinessUnit());
        success = gDmVendorRelDAO.deleteGDmVendorRel(gDmVendorRel, latestRevision, utilService.getCurrentLoginId(), dateUtils.getCurrentUTCDate());

        return success;
    }

    public ZNextIdResultDTO getZNextId ( ZNextIdRequestDTO req ) {

        ZNextIdResultDTO response = null;
        response = zNextIdDAO.getZNextId( req.getTableName(),
                req.getFieldName(),
                req.getBusinessUnit() );
        return response;
    }

    public GVendorResultDTO getGVendor ( GVendorRequestDTO req ) {

        GVendorResultDTO response = new GVendorResultDTO();
        if ( req.getVnumber() != null && req.getBusinessUnit() != null ) {
            GVendor gVendor = null;
            gVendor = gVendorDAO.getGVendor( req.getVnumber(),
                    req.getBusinessUnit() );

            // Check if siteCode is populated and apply status logic
            if ( gVendor != null && !isNullorEmpty(req.getSiteCode()) ) {
                SupplierBySiteCodeDTO suppLierSiteCodeInfo = supplierMasterDAO.getSupplierBySiteCode(req.getBusinessUnit());
                if (suppLierSiteCodeInfo != null) {
                    Object[] statusResult = gVendorDAO.getStatusChangeBySiteCode(
                        req.getVnumber(),
                        req.getBusinessUnit(),
                        req.getSiteCode(),
                        suppLierSiteCodeInfo.getActivateSupplierBySiteCode()
                    );

                    // Update mrp_status and supplier_status if new_status is found
                    if (statusResult != null) {
                        String supplierStatus = (String) statusResult[0];
                        String newStatus = (String) statusResult[1];

                        if (newStatus != null || supplierStatus != null) {
                            gVendor.setSupplierStatus(supplierStatus);
                            gVendor.setVStatus(newStatus);
                        }
                    }
                }
            }

            String[] excludedProperties_ = {};
            BeanUtils.copyProperties( gVendor, response, excludedProperties_ );
            response.setIsVendorSubtier( gVendorSubtiersDAO.checkIfVendorIsSubtier( gVendor ) );
            if ( !isNullorEmpty( response.getSrCategory() ) ) {
                SrSetup srSetup = srSetupDAO.getActiveCategory( response.getSrCategory(), response.getBusinessUnit() );
                response.setSrSetup( srSetup );
            }

        }
        return response;
    }

    public UserSavedQueryResponseDTO createOrUpdateUserSavedQuery ( UserSavedQueryDTO request ) throws Exception {

        GUserSettings userSettings = supplierMasterDAO.updateGUserSettings( request.getLoginId(), request.getQueryName(), request.getQueryDetails(), request.isIsDefault() );
        UserSavedQueryResponseDTO response = new UserSavedQueryResponseDTO();
        response.setGUserSettingsPk( userSettings.getGUserSettingsPk() );
        return response;
    }

    public List<UserSavedQueryDTO> getUserSavedQueries ( String loginId ) throws SQLException {
        List<GUserSettings> userSavedQueriesList = supplierMasterDAO.getUserSavedQueries( loginId );

        List<UserSavedQueryDTO> response = new ArrayList<>();
        response = userSavedQueriesList.stream().map( query -> {
            UserSavedQueryDTO res = new UserSavedQueryDTO();
            try {
                Clob clob = query.getLData();
                res.setQueryDetails( clob.getSubString( 1, (int) clob.length() ) );
                res.setQueryName( query.getSData() );
                if ( ( (Long) 1L ).equals( query.getVersion() ) ) {
                    res.setIsDefault( true );
                } else {
                    res.setIsDefault( false );
                }

                return res;
            } catch ( SQLException ex ) {
            }
            return res;
        } ).collect( Collectors.toList() );
        return response;
    }

    public void deleteUserSavedQuery ( UserSavedQueryDTO req ) {
        supplierMasterDAO.deleteUserSavedQuery( req.getLoginId(), req.getQueryName() );
    }
    
    public ReportResponseDTO generateSupplierMasterReport(GVendorRequestDTO request) throws JRException, IOException, Exception {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator+"WEB-INF"+File.separator+"reports"+File.separator+"supplierMasterReport" + File.separator + "supplierMaster.jasper";
        if ("listOfAllSm".equals(request.getReportOption())) {
            response = this.generateDynamicSupplierListReport(request);
        } else if (("allSmInCq".equals(request.getReportOption()) || "allSelectedSm".equals(request.getReportOption()))
                && !request.isIncludeAllInOneReport()) {
            response = this.fillJasperReportForAllSupplier(compiledReportFilePath, request);
        } else {
            response = this.fillSupplierMasterReport(compiledReportFilePath, request);
        }
        return response;
    }

    private ReportResponseDTO generateDynamicSupplierListReport(GVendorRequestDTO request)  {
        ReportResponseDTO response = new ReportResponseDTO();

        try {
            DynamicReportRequestDTO dynamicRequest = new DynamicReportRequestDTO();
            dynamicRequest.setReportHeader("Supplier Master List Report");
            dynamicRequest.setReportFooter("Rating information is based on the 3 Month Blended Ratings");

            List<DynamicReportColumnDTO> columns = new ArrayList<>();
            columns.add(new DynamicReportColumnDTO("supplier", "Supplier", "string"));
            columns.add(new DynamicReportColumnDTO("supplierName", "Supplier Name", "string"));
            columns.add(new DynamicReportColumnDTO("supplierStatus", "Supplier Status", "string"));
            columns.add(new DynamicReportColumnDTO("siteCode", "Site Code", "string"));
            columns.add(new DynamicReportColumnDTO("quality3Month", "Quality Rating", "bigdecimal"));
            columns.add(new DynamicReportColumnDTO("delivery3Month", "Delivery Rating", "bigdecimal"));
            columns.add(new DynamicReportColumnDTO("lastReceipt", "Date Last Received", "string"));

            dynamicRequest.setColumns(columns);
            dynamicRequest.setData(getReportData(request.getSmListJson()));

            JasperPrint jasperPrint = dynamicReportService.createDynamicTableReport(dynamicRequest);
            if (jasperPrint != null) {
                reportService.exportToPdf(jasperPrint, response, "Supplier Master List Report.pdf");
            } else {
                response.setMessage("Failed to generate Supplier Master List Report");
            }
        } catch (Exception e) {
            response.setMessage("Error generating report: " + e.getMessage());
        }

        return response;
    }

    private List<DynamicReportDataDTO> getReportData(String smListJson) throws JsonProcessingException {
        List<DynamicReportDataDTO> reportData = new ArrayList<>();
        ObjectMapper mapper = new ObjectMapper();
        List<SupplierListResultDTO> smDetailList = mapper.readValue(smListJson, new TypeReference<>() {});

        for (SupplierListResultDTO supplier : smDetailList) {
            Map<String, Object> rowData = new HashMap<>();
            rowData.put("supplier", supplier.getSupplier());
            rowData.put("supplierName", supplier.getSupplierName());
            rowData.put("supplierStatus", supplier.getSupplierStatus());
            rowData.put("siteCode", supplier.getSiteCode());

            BigDecimal quality3Month = supplier.getQuality3Month();
            if (quality3Month != null) {
                quality3Month = quality3Month.setScale(2, RoundingMode.HALF_UP);
            }
            rowData.put("quality3Month", quality3Month);

            BigDecimal delivery3Month = supplier.getDelivery3Month();
            if (delivery3Month != null) {
                delivery3Month = delivery3Month.setScale(2, RoundingMode.HALF_UP);
            }
            rowData.put("delivery3Month", delivery3Month);

            DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
            String lastReceipt = "";
            if(supplier.getLastReceipt() != null) {
                lastReceipt = df.format(supplier.getLastReceipt());
            }
            rowData.put("lastReceipt", lastReceipt);

            reportData.add(new DynamicReportDataDTO(rowData));
        }

        return reportData;
    }

    public ReportResponseDTO fillJasperReportForAllSupplier(String compiledReportFilePath, GVendorRequestDTO request) throws JRException, SQLException, IOException, IllegalAccessException {

        ReportResponseDTO response = new ReportResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        String webAppContextPath = context.getRealPath("");
        String reportTempFolder = webAppContextPath + "WEB-INF"+File.separator+"reports"+File.separator+"supplierMasterProcReport";
        File parentFolder = new File(webAppContextPath + "WEB-INF"+File.separator+"reports");
        String strDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH-mm-ss-SSS"));
        String zipFileName = "SupplierMasterReports";
        String folderName = zipFileName+ "_" +strDate;
        String actualfolderPath = reportTempFolder + File.separator + folderName;
        File file = new File(actualfolderPath);

        if(file.mkdirs() && parentFolder.exists() && parentFolder.canWrite()){
            GVendorRequestDTO requestDTO = new GVendorRequestDTO();
            BeanUtils.copyProperties(request, requestDTO);
            List<String> vnumbers = request.getVnumberList();
            for ( String vnumber : vnumbers ) {
                requestDTO.setVnumber(vnumber);
                List<String> vnumberList = new ArrayList<>();
                vnumberList.add(vnumber);
                requestDTO.setVnumberList(vnumberList);
                ReportResponseDTO responsePdf = this.fillSupplierMasterReport(compiledReportFilePath, requestDTO);
                if (vnumbers.size() == 1) {
                    response = responsePdf;
                    return response;
                }
                String insideFolderName = responsePdf.getFilename().replace(".pdf", "");
                File insideFolder = new File(actualfolderPath + File.separator + insideFolderName);
                if (insideFolder.mkdir()) {
                    OutputStream pdfOutStream = new FileOutputStream(actualfolderPath + File.separator + insideFolderName
                            + File.separator + responsePdf.getFilename());
                    if(responsePdf.getAttachment() != null) {
                        pdfOutStream.write(responsePdf.getAttachment());
                    }
                    pdfOutStream.close();
                }
            }

            if(!vnumbers.isEmpty()){
                ZipOutputStream reportZip = new ZipOutputStream(new FileOutputStream(actualfolderPath+".zip"));
                reportService.convertToZipIncludingSubFolders(file, reportZip, actualfolderPath);
                reportZip.close();
                File zipFile = new File(actualfolderPath+".zip");
                byte[] zipByteArr = Files.readAllBytes(zipFile.toPath());
                response.setAttachment(zipByteArr);
                response.setFilename(zipFileName+".zip");
                if (file.exists()) {
                    FileUtils.forceDelete(file);
                }
                if (zipFile.exists()) {
                    FileUtils.forceDelete(zipFile);
                }
            }
        } else {
            throw new IOException("No write permission");
        }
        return response;
    }

   public ReportResponseDTO fillSupplierMasterReport(String compiledReportFilePath, GVendorRequestDTO request) throws IOException, JRException, IllegalArgumentException, IllegalAccessException, SQLException {

        ReportResponseDTO response = new ReportResponseDTO();
        List<JasperPrint> reportList = new ArrayList();
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        List<GVendor> gVendorList = gVendorDAO.getGVendorList(request.getVnumberList(), buList);

        for (GVendor vendor : gVendorList ) {
            List<GVendor> gVendorListData =  new ArrayList();
            gVendorListData.add(vendor);
            JRBeanCollectionDataSource gVendorDataSource = new JRBeanCollectionDataSource(gVendorListData,false);
            Map parameters = new HashMap();
            // GVendorSites dataset where use for report=T;
            List<GVendorSites> gVendorSitesList = gVendorSitesDAO.getVendorSiteDetails(vendor.getBusinessUnit(), vendor.getVNumber(), "T");
            JRBeanCollectionDataSource gVendorSitesDataSource = new JRBeanCollectionDataSource(gVendorSitesList,false);

            // GVendorSites dataset  // GVendorSites dataset where use for report=F; For Other Data in reports
            List<GVendorSites> gVendorSitesList1 = gVendorSitesDAO.getVendorSiteDetails(vendor.getBusinessUnit(), vendor.getVNumber(), "F");
            JRBeanCollectionDataSource vendorSitesDataSource = new JRBeanCollectionDataSource(gVendorSitesList1,false);

            // GVendorReportSetup dataset
            List<GVendorReportSetup> gVendorReportSetupList = new ArrayList<>();
            GVendorReportSetup vendorReportSetup = gVendorReportSetupDAO.getReportSetupRecord( vendor.getBusinessUnit(), vendor.getVNumber(), null, "A", false );
            if (vendorReportSetup != null) {
                parameters.put("vQualEmail", vendorReportSetup.getVQualEmail());
                parameters.put("vQualFirst", vendorReportSetup.getVQualFirst() != null ? vendorReportSetup.getVQualFirst(): "");
                parameters.put("vQualLast", vendorReportSetup.getVQualLast() != null ? vendorReportSetup.getVQualLast(): "");
                parameters.put("qltyPrfmTrgt", vendorReportSetup.getQltyPrfmTrgt());
                parameters.put("rStatus", vendorReportSetup.getRStatus());
                parameters.put("dlvrPrfmTrgt", vendorReportSetup.getDlvrPrfmTrgt());
                parameters.put("letterGroup", vendorReportSetup.getLetterGroup());
            } else {
                parameters.put("vQualFirst", "");
                parameters.put("vQualLast", "");
            }

            gVendorReportSetupList.add(vendorReportSetup);
            JRBeanCollectionDataSource gVendorReportSetupDataSource = new JRBeanCollectionDataSource(gVendorReportSetupList,false);

            JRBeanCollectionDataSource capabilitiesDataSource = null;
            JRBeanCollectionDataSource statusUpdatesDataSource = null;
            JRBeanCollectionDataSource srPnCertListDataSource = null;
            JRBeanCollectionDataSource gVendorSurveyDataSource = null;
            JRBeanCollectionDataSource documentsListDataSource = null;

            if (!ListUtils.isListNullOrEmpty(gVendorSitesList)) {
                // GVendorSurvey dataset
                List<GVendorSurvey> gVendorSurveyList = new ArrayList<>();
                GVendorSurvey vendorSurvey = gVendorSurveyDAO.getSurveyRecord( vendor.getBusinessUnit(), vendor.getVNumber(), gVendorSitesList.get(0).getSiteCode() );
                gVendorSurveyList.add(vendorSurvey);
                gVendorSurveyDataSource = new JRBeanCollectionDataSource(gVendorSurveyList,false);

                // ProcessCapabilityDTO dataset
                List<ProcessCapabilityDTO> capabilities = supplierProcessCapabilityDAO.getCapabilitiesBySupplier( vendor.getVNumber(), gVendorSitesList.get(0).getSiteCode(), vendor.getBusinessUnit(), buList );
                capabilitiesDataSource = new JRBeanCollectionDataSource(capabilities,false);

                // statusUpdates dataSet
                List<SupplierStatusDTO> statusUpdates = supplierStatusCodesDao.getStatusBySupplier( vendor.getVNumber(), gVendorSitesList.get(0).getSiteCode(), vendor.getBusinessUnit(), buList );
                statusUpdatesDataSource = new JRBeanCollectionDataSource(statusUpdates,false);

                // PN Certifications dataSet
                List<SrPnCert> srPnCertList = supplierPartCertificationsDAO.getPartCertifications(vendor.getVNumber(), gVendorSitesList.get(0).getSiteCode(), vendor.getBusinessUnit(), true);
                srPnCertListDataSource = new JRBeanCollectionDataSource(srPnCertList,false);

                List<SupplierMasterAssocitedDocumentsForReportDTO> documentsList = supplierMasterDAO.getGDmVendorRelListForReport(vendor.getBusinessUnit(), vendor.getVNumber(), gVendorSitesList.get(0).getSiteCode(), userInfo.getLoginId());
                documentsListDataSource = new JRBeanCollectionDataSource(documentsList,false);

                if(request.isIncludeRatingHistory()) {
                    // Supplier Ratings dataSet
                    List<SRVendorRateQmDTO> supplierRatingList = supplierRatingDAO.getSupplierRatingForReport(vendor.getBusinessUnit(), vendor.getVNumber(), gVendorSitesList.get(0).getSiteCode());
                    JRBeanCollectionDataSource supplierRatingsListDataSource = new JRBeanCollectionDataSource(supplierRatingList,false);
                    parameters.put("supplierRatingsListDataSource", supplierRatingsListDataSource);
                }
            }

            try {
                String siteCodeForRating = null;

                if (!ListUtils.isListNullOrEmpty(gVendorSitesList)) {
                    siteCodeForRating = gVendorSitesList.get(0).getSiteCode();
                } else if (!ListUtils.isListNullOrEmpty(gVendorSitesList1)) {
                    siteCodeForRating = gVendorSitesList1.get(0).getSiteCode();
                } else {
                    siteCodeForRating = "";
                }

                List<SRVendorRateQmDTO> currentRatingList = supplierRatingDAO.getSupplierRatingForReport(
                    vendor.getBusinessUnit(),
                    vendor.getVNumber(),
                    siteCodeForRating
                );

                if ((currentRatingList == null || currentRatingList.isEmpty()) &&
                    siteCodeForRating != null && !siteCodeForRating.trim().isEmpty()) {

                    currentRatingList = supplierRatingDAO.getSupplierRatingForReport(
                        vendor.getBusinessUnit(),
                        vendor.getVNumber(),
                        ""
                    );
                }

                if (currentRatingList != null && !currentRatingList.isEmpty()) {
                    SRVendorRateQmDTO latestRating = currentRatingList.get(0);

                    vendor.setVBussCode(latestRating.getBC() != null ? latestRating.getBC().toString() : null);
                    vendor.setVLaborType(latestRating.getLT() != null ? latestRating.getLT().toString() : null);
                    vendor.setVQualityRate(latestRating.getQR() != null ? latestRating.getQR().toString() : null);
                    vendor.setVDeliverRate(latestRating.getDR() != null ? latestRating.getDR().toString() : null);
                    vendor.setVPriceRate(latestRating.getPR() != null ? latestRating.getPR().toString() : null);
                    vendor.setVOtherRate(latestRating.getOR() != null ? latestRating.getOR().toString() : null);

                    vendor.setVOverall(latestRating.getOverall());
                    vendor.setVOverall3(latestRating.getO3Month());
                    vendor.setVOverall6(latestRating.getO6Month());
                    vendor.setVOverall12(latestRating.getO12Month());
                    vendor.setVQuality(latestRating.getQOverall());
                    vendor.setVQuality3(latestRating.getQ3Month());
                    vendor.setVQuality6(latestRating.getQ6Month());
                    vendor.setVQuality12(latestRating.getQ12Month());

                    vendor.setRatemonth(latestRating.getRMnt() != null ? latestRating.getRMnt().longValue() : null);
                    vendor.setRateyear(latestRating.getRYr() != null ? latestRating.getRYr().longValue() : null);
                    vendor.setActivity(latestRating.getActivity());
                }
            } catch (Exception e) {
                logger.error("Error populating Current Ratings data for vendor " + vendor.getVNumber(), e);
            }

            parameters.put("reportHeader", "Supplier Master");
            parameters.put("VNumber", vendor.getVNumber());
            parameters.put("VName", vendor.getVName());
            parameters.put("appliesToFracas", vendor.getAppliesToFracas());
            parameters.put("businessUnit", vendor.getBusinessUnit());
            parameters.put("srCategory", vendor.getSrCategory());
            parameters.put("parentVNumber", vendor.getParentVNumber());
            parameters.put("VType", vendor.getVType());
            parameters.put("toolMfgOnly", vendor.getToolMfgOnly());
            parameters.put("poYrToDateAmt",vendor.getPoYrToDateAmt());
            parameters.put("pymntYrToDateAmt", vendor.getPymntYrToDateAmt());
            parameters.put("prevsYrPoTotalAmt", vendor.getPrevsYrPoTotalAmt());
            parameters.put("issuingAgencyCode",vendor.getIssuingAgencyCode());
            parameters.put("enterpriseIdentifier", vendor.getEnterpriseIdentifier());
            parameters.put("dateLastLogin", vendor.getDateLastLogin());
            parameters.put("subtierType", vendor.getSubtierType());
            parameters.put("SupplierStatus", vendor.getSupplierStatus());
            parameters.put("VLastRec", vendor.getVLastRec()) ;//Date

            parameters.put("bussCode",vendor.getVBussCode());
            parameters.put("laborType", vendor.getVLaborType());
            parameters.put("deliverRate",vendor.getVDeliverRate());
            parameters.put("qualityRate",vendor.getVQualityRate());
            parameters.put("priceRate",vendor.getVPriceRate());
            parameters.put("otherRate",vendor.getVOtherRate());

            parameters.put("gVendorDataSource", gVendorDataSource);
            parameters.put("vendorSitesDataSource", vendorSitesDataSource);
            parameters.put("gVendorSitesDataSource", gVendorSitesDataSource);
            parameters.put("gVendorReportSetupDataSource", gVendorReportSetupDataSource);
            parameters.put("gVendorSurveyDataSource", gVendorSurveyDataSource);
            parameters.put("capabilitiesDataSource", capabilitiesDataSource);
            parameters.put("statusUpdatesDataSource", statusUpdatesDataSource);
            parameters.put("srPnCertListDataSource", srPnCertListDataSource);
            parameters.put("documentsListDataSource", documentsListDataSource);

            JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
            if(jasperPrint != null) {
                reportList.add(jasperPrint);
            }
        }
        if (reportList.isEmpty()) {
            logger.info("Can not find any Supplier based on your inputs.");
            response.setMessage("SUPPLIER_MASTER_NOT_FOUND_TO_PRINT_REPORT");
        } else {
            reportService.setJasperReportPageNumber(reportList, "$PAGE_NUMBER", "$PAGE_COUNT");
            long start = System.currentTimeMillis();
            System.out.println("Report filling time : "+ (System.currentTimeMillis() - start));
            String outPutFileName = ( ("allSmInCq".equals(request.getReportOption()) && request.isIncludeAllInOneReport()) ? "" : request.getVnumber()+"_") + "Supplier_Master_Report.pdf";
            reportService.exportToPdf(reportList, response, outPutFileName);
        }
        return response;
    }
   
   public VendorContactDTO getReportEmail(String supplier, String siteCode, String busUnit, String type) {
        SupplierBySiteCodeDTO buInfo = supplierMasterDAO.getSupplierBySiteCode( userInfo.getBusinessUnit() );
        List<String> buList = new ArrayList();
        buList.add(busUnit);
        if(StringUtils.isNotBlank(buInfo.getParentBU()) && !busUnit.equals(buInfo.getParentBU())) {
            buList.add(buInfo.getParentBU());
        }
        
        VendorContactDTO result = new VendorContactDTO();
        // try provided site code first
        boolean hasAddress = false;
        VendorContactDTO res = null;
        if(StringUtils.isNotBlank(siteCode)) {
            
            res = supplierMasterDAO.getVendorContactInfo(supplier, siteCode, buList);
            if(res != null && "Q".equals(type) && StringUtils.isNotBlank(res.getContact2Email())) {
                hasAddress = true;
                result = res;
            }
            if(res != null && "R".equals(type) && StringUtils.isNotBlank(res.getvQualEmail())) {
                hasAddress = true;
                result = res;
            }
        }
        if(!hasAddress) {
            // Try for report site
            List<VendorContactDTO> vlist = supplierMasterDAO.getVendorContactList(supplier, buList);
            for(VendorContactDTO dto : vlist) {
                if("T".equals(dto.getUseForReports())) {
                    res = dto;
                    break;
                }
            }
            if(res != null && "Q".equals(type) && StringUtils.isNotBlank(res.getContact2Email())) {
                hasAddress = true;
                result = res;
            }
            if(res != null && "R".equals(type) && StringUtils.isNotBlank(res.getvQualEmail())) {
                hasAddress = true;
                result = res;
            }
            if(!hasAddress) {
                // take first one with valid address of type needed
                for(VendorContactDTO dto : vlist) {
                    if(dto != null && "Q".equals(type) && StringUtils.isNotBlank(dto.getContact2Email())) {
                        hasAddress = true;
                        result = dto;
                        break;
                    }
                    if(dto != null && "R".equals(type) && StringUtils.isNotBlank(dto.getvQualEmail())) {
                        hasAddress = true;
                        result = dto;
                        break;
                    }
                }
            }
        }
        return result;
   }
   
   public ValidateGVendorsResponseDTO validateGVendors(ValidateGVendorsRequestDTO request){
       ValidateGVendorsResponseDTO response = new ValidateGVendorsResponseDTO();
       response.setIsValid(true);
       List<String> supplierNumList = request.getSupplierNumList();
       List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
       List<GVendor> gVendorList = gVendorDAO.getGVendorList(supplierNumList, businessUnitList);
       response.setSuppliers(gVendorList);
       if(gVendorList.size() != supplierNumList.size()){
           response.setIsValid(false);
           response.setMessage("THE_SUPPLIER_NUMBER_IS_NOT_VALID_DO_YOU_WISH_TO_CONTINUE");
       }
       return response;
   }

   private void insertIntoHostCommodityVendorTable(SrCommodityStatusSaveRequestDTO req) throws SQLException {
       if(interfaceService.interfaceExistsforBu(EnumTypes.MRP_TYPE.ORACLE.getValue(), req.getBusinessUnit())){
           srCommodityStatusDAO.updateGHostVendorCommodityStatus( req.getBusinessUnit(), req.getSupplierNumber(),
                   req.getSupplierStatus(), req.getSiteCode(), req.getCommRefNum(), "ORACLE", req.getHostOrganization());
       }else if(interfaceService.interfaceExistsforBu(EnumTypes.MRP_TYPE.TIPQA.getValue(), req.getBusinessUnit())){
           srCommodityStatusDAO.updateGHostVendorCommodityStatus( req.getBusinessUnit(), req.getSupplierNumber(),
                   req.getSupplierStatus(), req.getSiteCode(), req.getCommRefNum(), null, req.getHostOrganization());
       }
   }

    public SrPwAdminResponseDTO getPwAdmin(pwAdminRequestDTO req) throws Exception{
        SrPwadmin srPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), SrPwadmin.class);
        SrPwAdminResponseDTO response = new SrPwAdminResponseDTO();
        response.setSrPwadmin(srPwadmin);
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getSupplierHistory(BaseSupplierHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<GVendorHist> entityHistory = supplierMasterHistDAO.getSupplierHistoryList(req.getSupplierNumber(), req.getBusinessUnit());
        for(GVendorHist hist: entityHistory) {
            SupplierHistory supplierHistory = new SupplierHistory();
            BeanUtils.copyProperties(hist, supplierHistory);
            response.addHistoryRecord(supplierHistory);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getCapabilitiesBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SmProcessCapabilityHistory> historyList = supplierMasterHistDAO.getCapabilitiesBySupplierRevision(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit(),
                businessUnitService.getBusinessUnitList(req.getBusinessUnit()));
        for(SmProcessCapabilityHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getPartStatusBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SmPartStatusHistory> historyList = supplierMasterHistDAO.getPartStatusHistory(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit());
        for(SmPartStatusHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getAddressesBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SmAddressHistory> historyList = supplierMasterHistDAO.getAddressesBySupplierRevision(req.getSupplierNumber(),
                req.isActivateSupplierBySiteCode() ? req.getSiteCode(): null,
                req.getSupplierRevision(), req.getBusinessUnit());
        for(SmAddressHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getSupplierReportSetupBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SmReportSetupHistory> historyList = supplierMasterHistDAO.getSupplierReportSetupBySupplierRevision(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit());
        for(SmReportSetupHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getCommodityStatusBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SmCommodityStatusHistory> historyList = supplierMasterHistDAO.getCommodityStatusBySupplierRevision(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit());
        for(SmCommodityStatusHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getDocumentsForSupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(req.getBusinessUnit(), businessUnitList, userInfo.getSecurityGroups());
        List<String> allowedDmTypes = allowDenyMap.get("DMTypesView");
        List<SmDocumentHistory> historyList = supplierMasterHistDAO.getDocumentsForSupplierRevision(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit(), allowedDmTypes);
        for(SmDocumentHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getSubtiersForSupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        GVendorSites site = gVendorSitesDAO.getVendorDetails(req.getBusinessUnit(), req.getSiteCode(), req.getSupplierNumber());
        if(site != null) {
            List<SubtierSupplierHistory> historyList = supplierMasterHistDAO.getSubtiersForSupplierRevision(site.getGVendorSitesPk(), req.getSupplierRevision());
            for(SubtierSupplierHistory hist: historyList) {
                response.addHistoryRecord(hist);
            }
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getPartCertificationBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SmPartCertificationHistory> historyList = supplierMasterHistDAO.getPartCertificationBySupplierRevision(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit(),
                businessUnitService.getBusinessUnitList(req.getBusinessUnit()));
        for(SmPartCertificationHistory hist: historyList) {
            if (!exportLicenseSvc.exportRestricted(hist.getPartNumber(), "", true)) {
                response.addHistoryRecord(hist);
            }
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getSupplierStatusBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SmSupplierStatusHistory> historyList = supplierMasterHistDAO.getSupplierStatusBySupplierRevision(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit());
        for(SmSupplierStatusHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getSupplierCurrentRatingBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SmCurrentRatingHistory> historyList = supplierMasterHistDAO.getSupplierCurrentRatingBySupplierRevision(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit(), req.isActivateSupplierBySiteCode());
        for(SmCurrentRatingHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public BaseSupplierHistoryListResponseDTO getSupplierSurveyResultsBySupplierRevision(BaseSupplierChildHistoryRequestDTO req) {
        BaseSupplierHistoryListResponseDTO response = new BaseSupplierHistoryListResponseDTO();
        List<SupplierSurveyResultsHistory> historyList = supplierMasterHistDAO.getSupplierSurveyResultsBySupplierRevision(req.getSupplierNumber(),
                req.getSiteCode(), req.getSupplierRevision(), req.getBusinessUnit());
        for(SupplierSurveyResultsHistory hist: historyList) {
            response.addHistoryRecord(hist);
        }
        return response;
    }

    public VendorContactDTO getVendorContactInfo(VendorContactInfoRequestDTO req) {
        return getReportEmail(req.getSupplier(), req.getSiteCode(), req.getBusinessUnit(), req.getContactType());
    }


    private String validateSupplierMasterRecord(SmCreateOrUpdateRequestDTO request, SrSetup srSetup) throws JsonProcessingException {
        Map<String, String> fails = new HashMap<>();
        String businessUnit = request.getBusinessUnit();
        boolean userAcceptAllWarning = request.isAcceptWarning();
        ResultAndMessage resultPair;
        ValidationType validationType;

        validationType = ValidationType.fromString(srSetup.getVendorTypeValidate());
        resultPair = validationService.validateSupplierType(request.getVType(), request.getBusinessUnit(), validationType);
        if (addThisFailure(resultPair, validationType, userAcceptAllWarning)) {
            fails.put("supplierType", validationType.getText());
        }

        validationType = ValidationType.fromString(srSetup.getParentVNumberValidate());
        resultPair = validationService.validateSupplier(request.getParentVNumber(), businessUnit, validationType);
        if (addThisFailure(resultPair, validationType, userAcceptAllWarning)) {
            fails.put("parentSupplierID", validationType.getText());
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private String validateSurveyRecord(VendorSurveyCreateOrUpdateRequestDTO request, SrSetup srSetup) throws JsonProcessingException {
        Map<String, String> fails = new HashMap<>();
        String businessUnit = request.getBusinessUnit();
        boolean userAcceptAllWarning = request.isAcceptWarning();
        ResultAndMessage resultPair;
        ValidationType validationType;


        validationType = ValidationType.fromString(srSetup.getSurveyByValidate());
        resultPair = validationService.validateSurveyBy(request.getSurveyBy(), businessUnit, validationType);
        if (addThisFailure(resultPair, validationType, userAcceptAllWarning)) {
            fails.put("surveyBy", validationType.getText());
        }

        String tempMessage = "";
        if (fails.size() > 0) {
            tempMessage = new ObjectMapper().writeValueAsString(fails);
        }

        return tempMessage.trim();
    }

    private boolean addThisFailure(ResultAndMessage resultPair, ValidationType validation, boolean userAcceptedWarnings) {
        return !resultPair.isSuccessful && (validation != ValidationType.Lookup || !userAcceptedWarnings);
    }

    public List<DmDocumentResultDTO> validateRelationWithDmAndSmUsingPn(DmVendorRelValidationRequestDTO request) {
        Set<DmDocumentResultDTO> resultDTOS = new HashSet<>();
        for(PartStatusSaveRequestDTO partStatusRecord: request.getPartStatusRecords()){
            SrValidStatus srValidStatus = supplierStatusCodesDao.getSupplierStatusCode(partStatusRecord.getSupplierStatus(), partStatusRecord.getBusinessUnit());
            if("D".equals(srValidStatus.getStatusCode())) {
                continue;
            }
            List<GDmItemMasterRel> dmItemMasterRelByPnList = dmDocumentDAO.getDmItemMasterRelByPn(partStatusRecord.getPartNumber(), partStatusRecord.getBusinessUnit());
            for(GDmItemMasterRel dmItemMasterRel: dmItemMasterRelByPnList) {
                List<GDmVendorRel> dmVendorRelations = dmDocumentDAO.getDmVendorRelByPn(dmItemMasterRel.getDmsn(), dmItemMasterRel.getBusinessUnit());
                boolean isSmSiteCodeAssociated = isSmSiteCodeAssociated(dmVendorRelations, partStatusRecord);
                if (shouldSkipDmForSmSiteCode(request, isSmSiteCodeAssociated)) {
                    continue;
                }
                DmDocumentResultDTO dmDocument = dmDocumentDAO.getDmDocument(dmItemMasterRel.getDmsn(), dmItemMasterRel.getBusinessUnit());
                if (shouldSkipDmForStatus(dmDocument)) {
                    continue;
                }
                resultDTOS.add(dmDocument);
            }
        }

        return new ArrayList<>(resultDTOS);
    }

    private boolean isSmSiteCodeAssociated(List<GDmVendorRel> dmVendorRelations, PartStatusSaveRequestDTO partStatusRecord) {
        return dmVendorRelations.stream()
                .anyMatch(dmVendorRel -> dmVendorRel.getSupplier().equals(partStatusRecord.getSupplierNumber())
                        && dmVendorRel.getSiteCode().equals(partStatusRecord.getSiteCode()));
    }

    private boolean shouldSkipDmForSmSiteCode(DmVendorRelValidationRequestDTO request, boolean isSmSiteCodeAssociated) {
        return request.getIsPartStatusDeleting() != isSmSiteCodeAssociated;
    }

    private boolean shouldSkipDmForStatus(DmDocumentResultDTO dmDocument) {
        return "VD".equals(dmDocument.getDmStatus());
    }

    private void removeSupplierSiteCodeAssociationFromDocument(List<PartStatusSaveRequestDTO> partStatusRecords) {
        if( partStatusRecords != null && partStatusRecords.size() > 0 ) {
            String supplierNumber = partStatusRecords.get(0).getSupplierNumber();
            String businessUnit = partStatusRecords.get(0).getBusinessUnit();
            String siteCode = partStatusRecords.get(0).getSiteCode();
            if( checkIntegrateSmPartStatusDm(supplierNumber, businessUnit) ) {
                List<Long> dmListToSkip = dmDocumentDAO.getDmToSkipRemovingSupplierSiteCodeAssociation(supplierNumber, siteCode, businessUnit);
                for (PartStatusSaveRequestDTO partStatusRecord : partStatusRecords) {
                    if (partStatusRecord.getSrPartNumberStatusPk() != 0) {
                        dmDocumentDAO.removeSupplierSiteCodeAssociationFromDocument(dmListToSkip, partStatusRecord.getSupplierNumber(), partStatusRecord.getSiteCode(), partStatusRecord.getPartNumber(), partStatusRecord.getBusinessUnit());
                    }
                }
            }
        }
    }

    private boolean checkIntegrateSmPartStatusDm(String supplierNumber, String businessUnit) {
        GVendor gVendor = gVendorDAO.getGVendor(supplierNumber, businessUnit);
        SrSetup srSetup = srSetupDAO.getActiveCategory(gVendor.getSrCategory(), gVendor.getBusinessUnit());
        return srSetup != null && ("T").equals(srSetup.getIntegrateSmPartStatusDm());
    }
}
