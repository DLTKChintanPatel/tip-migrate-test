// LINT_TAG 4FAFA7FFA9BFA474AB9C30DA3ECA17BBB944AA27A1240C4E34EEFB8242E0B3D0
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorHist;
import com.tiptech.tipqadatamodel.dto.SmCommodityStatusHistory;
import com.tiptech.tipqadatamodel.dto.SmCurrentRatingHistory;
import com.tiptech.tipqadatamodel.dto.SmDocumentHistory;
import com.tiptech.tipqadatamodel.dto.SmPartCertificationHistory;
import com.tiptech.tipqadatamodel.dto.SmPartStatusHistory;
import com.tiptech.tipqadatamodel.dto.SmAddressHistory;
import com.tiptech.tipqadatamodel.dto.SmProcessCapabilityHistory;
import com.tiptech.tipqadatamodel.dto.SmSupplierStatusHistory;
import com.tiptech.tipqadatamodel.dto.SupplierSurveyResultsHistory;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierHistory;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.dto.SmReportSetupHistory;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static java.util.Objects.isNull;

@Repository(value = "SupplierMasterHistDAO")
@Transactional
public class SupplierMasterHistDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(SupplierMasterHistDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<GVendorHist> getSupplierHistoryList(String vnumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", vnumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(GVendorHist.class, conditions);
    }

    public String getHistPkConditionForSupplierChild(String tableName,
                                                     Pair<String, String> supplier,
                                                     Pair<String, String> siteCode,
                                                     Pair<String, String> businessUnit,
                                                     Pair<String, String> supplierRevision,
                                                     String mainTableIdentityColumn,
                                                     String histTableIdentityColumn) {
        return getHistPkConditionForSupplierChild(tableName, supplier, siteCode, businessUnit, supplierRevision,
                                                                             mainTableIdentityColumn, histTableIdentityColumn, null, null);
    }

    public String getHistPkConditionForSupplierChild(String tableName,
                                                     Pair<String, String> supplier,
                                                     Pair<String, String> siteCode,
                                                     Pair<String, String> businessUnit,
                                                     Pair<String, String> supplierRevision,
                                                     String mainTableIdentityColumn,
                                                     String histTableIdentityColumn,
                                                     String siteCodeVal,
                                                     Boolean isBuSiteCodeManaged) {
        StringBuilder sb = new StringBuilder();
        sb.append(" (")
                .append(String.format("SELECT MAX(%s) FROM %s \n", histTableIdentityColumn, tableName))
                .append(String.format("WHERE %s = %s\n", supplier.getLeft(), supplier.getRight()));
        if (!isNull(siteCode) && (isNull(isBuSiteCodeManaged) || (isBuSiteCodeManaged && !StringUtils.isEmpty(siteCodeVal)))) {
            sb.append(String.format("AND %s = %s\n", siteCode.getLeft(), siteCode.getRight()));
        }
        sb.append(String.format("AND %s = %s\n", businessUnit.getLeft(), businessUnit.getRight()))
                .append(String.format("AND %s <= %s\n", supplierRevision.getLeft(), supplierRevision.getRight()))
                .append("GROUP BY ").append(mainTableIdentityColumn)
                .append(")\n");
        return sb.toString();
    }

    public String getHistPkConditionForSupplierChildWithExt(String tableName,
                                                            Pair<String, String> supplier,
                                                            Pair<String, String> siteCode,
                                                            Pair<String, String> businessUnit,
                                                            Pair<String, String> supplierRevision,
                                                            String mainTableIdentityColumn,
                                                            String histTableIdentityColumn,
                                                            String extensionHistTableName) {
        StringBuilder sb = new StringBuilder();
        sb.append(" (")
                .append(String.format("SELECT MAX(%s.%s) FROM %s \n", tableName, histTableIdentityColumn, tableName))
                .append(String.format("INNER JOIN %s ON %s.%s = %s.%s \n", extensionHistTableName, tableName, histTableIdentityColumn, extensionHistTableName, histTableIdentityColumn))
                .append(String.format("WHERE %s.%s = %s\n", tableName, supplier.getLeft(), supplier.getRight()))
                .append(String.format("AND %s.%s = %s\n", tableName, siteCode.getLeft(), siteCode.getRight()))
                .append(String.format("AND %s.%s = %s\n", tableName, businessUnit.getLeft(), businessUnit.getRight()))
                .append(String.format("AND %s.%s <= %s\n", extensionHistTableName, supplierRevision.getLeft(), supplierRevision.getRight()))
                .append(String.format("AND %s.%s IS NOT NULL\n", extensionHistTableName, mainTableIdentityColumn))
                .append(String.format("GROUP BY %s.%s", extensionHistTableName, mainTableIdentityColumn))
                .append(" )\n");
        return sb.toString();
    }

    public List<SmProcessCapabilityHistory> getCapabilitiesBySupplierRevision(String supplierNumber, String siteCode, long supplierRevision, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT ");
        sql.append("SR_P_CODES_HIST.SR_P_CODES_HIST_PK, \n");
        sql.append("SR_P_CODES_HIST.SUPPLIER_REVISION, \n");
        sql.append("SR_P_CODES_HIST.SR_P_CODES_PK, \n");
        sql.append("SR_P_CODES_HIST.PROCESS_CODE, \n");
        sql.append("G_PROCESS_CODES.PROCESS_DESC, \n");
        sql.append("SR_P_CODES_HIST.SUPPLIER_NUMBER, \n");
        sql.append("SR_P_CODES_HIST.ADD_DATE, \n");
        sql.append("SR_P_CODES_HIST.STATUS, \n");
        sql.append("SR_P_CODE_STATUS.STATUS_DESC, \n");
        sql.append("SR_P_CODES_HIST.LOGIN_ID, \n");
        sql.append("SR_P_CODES_HIST.R_STATUS, \n");
        sql.append("SR_P_CODES_HIST.BUSINESS_UNIT, \n");
        sql.append("SR_P_CODES_HIST.SITE_CODE, \n");
        sql.append("SR_P_CODES_HIST.PROCESS_MTSN, \n");
        sql.append("SR_P_CODES_HIST.ATTACHMENT_GRP, \n");
        sql.append("SR_P_CODES_HIST.ORIG_BUSINESS_UNIT, \n");
        sql.append("G_PROCESS_CODES.PROCESS_SPEC, \n");
        sql.append("G_PROCESS_CODES.PROCESS_S_REV, \n");
        sql.append("G_PROCESS_CODES.PROCESS_CATEGORY, \n");
        sql.append("G_PROCESS_CODES.PROCESS_INT_S, \n");
        sql.append("G_PROCESS_CODES.PROCESS_INT_S_REV \n");
        sql.append("FROM SR_P_CODES_HIST\n");
        sql.append("LEFT JOIN SR_P_CODE_STATUS ON SR_P_CODES_HIST.STATUS = SR_P_CODE_STATUS.STATUS_CODE \n");
        sql.append("    AND SR_P_CODE_STATUS.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) \n");
        sql.append("    AND SR_P_CODE_STATUS.R_STATUS = 'A' \n");
        sql.append("LEFT JOIN G_PROCESS_CODES ON SR_P_CODES_HIST.PROCESS_CODE = G_PROCESS_CODES.PROCESS_CODE  \n");
        sql.append("    AND G_PROCESS_CODES.BUSINESS_UNIT = SR_P_CODES_HIST.ORIG_BUSINESS_UNIT \n");
        sql.append("WHERE SR_P_CODES_HIST.R_STATUS = 'A' \n");
        sql.append("AND SR_P_CODES_HIST.SR_P_CODES_HIST_PK IN ")
                .append(getHistPkConditionForSupplierChild("SR_P_CODES_HIST",
                        new Pair<>("SUPPLIER_NUMBER", ":SUPPLIER"),
                        new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                        new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                        new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                        "SR_P_CODES_PK",
                        "SR_P_CODES_HIST_PK"
                ));
        sql.append("ORDER BY SR_P_CODES_HIST.SR_P_CODES_PK DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("BUSINESS_UNIT_LIST", businessUnitList);
        List<Object[]> resultList = query.list();
        List<SmProcessCapabilityHistory> processCapability = new ArrayList<>();
        for (Object[] process : resultList) {
            SmProcessCapabilityHistory capability = new SmProcessCapabilityHistory();
            int i = 0;
            capability.setSrPCodesHistPk(((BigDecimal) process[i++]).longValueExact());
            capability.setSupplierRevision(((BigDecimal) process[i++]).longValueExact());
            capability.setSrPCodesPk(((BigDecimal) process[i++]).longValueExact());
            capability.setProcessCode(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setProcessDescription(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setSupplierNumber(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setAddDate((Date) process[i++]);
            capability.setStatus(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setStatusDescription(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setLoginId(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setRStatus(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setBusinessUnit(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setSiteCode(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setProcessMtsn((process[i] != null) ? ((BigDecimal) process[i]).longValueExact() : 0L);
            i++;
            capability.setAttachmentGrp(((BigDecimal) process[i++]).longValueExact());
            capability.setOrigBusinessUnit(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setProcessSpec(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setProcessSRev(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setProcessCategory(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setProcessIntS(StringHelper.getStringValueFromQueryResult(process[i++]));
            capability.setProcessIntSRev(StringHelper.getStringValueFromQueryResult(process[i++]));
            processCapability.add(capability);
        }
        return processCapability;
    }

    public List<SmDocumentHistory> getDocumentsForSupplierRevision(String supplierNumber, String siteCode, long supplierRevision, String businessUnit, List<String> allowedDmTypes) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT DM_DOCUMENT.DMSN, \n");
        sql.append("       DM_DOCUMENT.DOCUMENT_IDENTIFIER, \n");
        sql.append("       DM_DOCUMENT.DOC_TITLE, \n");
        sql.append("       DM_DOCUMENT.DOC_REV, \n");
        sql.append("       DM_DOCUMENT.DM_STATUS, \n");
        sql.append("       DM_DOCUMENT.DM_TYPE_CODE, \n");
        sql.append("       DM_DOCUMENT.DM_CATEGORY, \n");
        sql.append("       DM_DOCUMENT.DEPT_NUMBER, \n");
        sql.append("       DM_DOCUMENT.DOC_AUTHOR, \n");
        sql.append("       DM_DOCUMENT.OWNER, \n");
        sql.append("       DM_DOCUMENT.DATE_MODIFIED, \n");
        sql.append("       DM_DOCUMENT.FILENAME, \n");
        sql.append("       DM_DOCUMENT.DOC_REVIEW_DATE, \n");
        sql.append("       DM_DOCUMENT.DMRSN, \n");
        sql.append("       G_DM_VENDOR_REL_HIST.G_DM_VENDOR_REL_HIST_PK, \n");
        sql.append("       G_DM_VENDOR_REL_HIST.R_STATUS, \n");
        sql.append("       G_DM_VENDOR_REL_HIST.SUPPLIER_REVISION \n");
        sql.append("FROM DM_DOCUMENT \n");
        sql.append("INNER JOIN G_DM_VENDOR_REL_HIST ON G_DM_VENDOR_REL_HIST.DMSN = DM_DOCUMENT.DMSN \n");
        sql.append("    AND G_DM_VENDOR_REL_HIST.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT \n");
        sql.append("WHERE G_DM_VENDOR_REL_HIST.R_STATUS = 'A' \n");
        sql.append("AND G_DM_VENDOR_REL_HIST.G_DM_VENDOR_REL_HIST_PK IN ")
                .append(getHistPkConditionForSupplierChild("G_DM_VENDOR_REL_HIST",
                        new Pair<>("SUPPLIER", ":SUPPLIER"),
                        new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                        new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                        new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                        "G_DM_VENDOR_REL_PK",
                        "G_DM_VENDOR_REL_HIST_PK"
                ));
        if(allowedDmTypes != null) {
            sql.append( "AND DM_DOCUMENT.DM_TYPE_CODE IN (:allowedDmTypes) \n" );
        }
        String extraSelects = " 0 as G_DM_VENDOR_REL_HIST_PK, 'A' as R_STATUS, 0 as SUPPLIER_REVISION";
        sql.append(" UNION ")
                .append(DMDocumentDAO.getSQLForReleasesDocumentForPortal("BUSINESS_UNIT", extraSelects,false, allowedDmTypes));
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        if(allowedDmTypes != null) {
            query.setParameterList("allowedDmTypes", allowedDmTypes);
        }
        List<Object[]> resultList = query.list();

        List<SmDocumentHistory> documentHistoryList = new ArrayList<>();
        for (Object[] item : resultList) {
            SmDocumentHistory document = new SmDocumentHistory();
            document.setDmsn(item[0] == null ? 0L : (((BigDecimal) item[0]).longValueExact()));
            document.setDocumentIdentifier(StringHelper.getStringValueFromQueryResult(item[1]));
            document.setDocTitle(StringHelper.getStringValueFromQueryResult(item[2]));
            document.setDocRev(StringHelper.getStringValueFromQueryResult(item[3]));
            document.setDmStatus(StringHelper.getStringValueFromQueryResult(item[4]));
            document.setDmTypeCode(StringHelper.getStringValueFromQueryResult(item[5]));
            document.setDmCategory(StringHelper.getStringValueFromQueryResult(item[6]));
            document.setDeptNumber(StringHelper.getStringValueFromQueryResult(item[7]));
            document.setDocAuthor(StringHelper.getStringValueFromQueryResult(item[8]));
            document.setOwner(StringHelper.getStringValueFromQueryResult(item[9]));
            document.setDateModified((Date) item[10]);
            document.setFilename(StringHelper.getStringValueFromQueryResult(item[11]));
            document.setDocReviewDate((Date) item[12]);
            document.setDmrsn(item[13] == null ? 0L : (((BigDecimal) item[13]).longValueExact()));
            document.setgDmVendorRelHistPk(item[14] == null ? 0L : (((BigDecimal) item[14]).longValueExact()));
            document.setRStatus(StringHelper.getStringValueFromQueryResult(item[15]));
            document.setSupplierRevision(item[16] == null ? 0L : (((BigDecimal) item[16]).longValueExact()));
            documentHistoryList.add(document);
        }
        return documentHistoryList;
    }

    public List<SubtierSupplierHistory> getSubtiersForSupplierRevision(long siteCodePk, long supplierRevision) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT V.V_NUMBER, \n");
        sql.append("       V.V_NAME, \n");
        sql.append("       V.V_TYPE, \n");
        sql.append("       V.V_STATUS, \n");
        sql.append("       V.SUPPLIER_STATUS, \n");
        sql.append("       V.PARENT_V_NUMBER, \n");
        sql.append("       V.SR_CATEGORY, \n");
        sql.append("       V.V_BUSS_CODE, \n");
        sql.append("       V.TOOL_MFG_ONLY, \n");
        sql.append("       V.SUBTIER_TYPE, \n");
        sql.append("       V.BUSINESS_UNIT, \n");
        sql.append("       V.ISSUING_AGENCY_CODE, \n");
        sql.append("       V.ENTERPRISE_IDENTIFIER, \n");
        sql.append("       V.G_VENDOR_PK, \n");
        sql.append("       VS2.SITE_CODE, \n");
        sql.append("       VSTH.SITE_SUPPLIER_REVISION, \n");
        sql.append("       VSTH.G_VENDOR_SUBTIERS_HIST_PK \n");
        sql.append("FROM G_VENDOR_SITES VS \n");
        sql.append("INNER JOIN G_VENDOR_SUBTIERS_HIST VSTH ON VSTH.G_VENDOR_SITES_PK = VS.G_VENDOR_SITES_PK \n");
        sql.append("INNER JOIN G_VENDOR V ON V.G_VENDOR_PK = VSTH.G_VENDOR_PK \n");
        sql.append("LEFT OUTER JOIN G_VENDOR_SITES VS2 ON VS2.V_NUMBER = V.V_NUMBER \n");
        sql.append("AND VS2.BUSINESS_UNIT = V.BUSINESS_UNIT \n");
        sql.append("WHERE VSTH.R_STATUS = 'A' \n");
        sql.append("AND VSTH.G_VENDOR_SUBTIERS_HIST_PK IN ")
                .append(" (")
                .append("SELECT MAX(G_VENDOR_SUBTIERS_HIST_PK) FROM G_VENDOR_SUBTIERS_HIST \n")
                .append("WHERE G_VENDOR_SITES_PK = :G_VENDOR_SITES_PK \n")
                .append("AND SITE_SUPPLIER_REVISION <= :SUPPLIER_REVISION \n")
                .append("GROUP BY G_VENDOR_PK")
                .append(")\n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("G_VENDOR_SITES_PK", siteCodePk);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        List<Object[]> resultList = query.list();

        List<SubtierSupplierHistory> subtierSupplierHistories = new ArrayList<>();
        Set<Long> vendorPks = new HashSet<>();
        for (Object[] item : resultList) {
            SubtierSupplierHistory subtierSupplierHistory = new SubtierSupplierHistory(item, "1");
            if (!vendorPks.contains(subtierSupplierHistory.getgVendorPk())) {
                subtierSupplierHistories.add(subtierSupplierHistory);
                vendorPks.add(subtierSupplierHistory.getgVendorPk());
            }
        }
        return subtierSupplierHistories;
    }

    public List<SmPartStatusHistory> getPartStatusHistory(String supplierNumber, String siteCode, long supplierRevision, String businessUnit) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT S.SUPPLIER_NUMBER, \n");             // 0
        sql.append("       S.PART_NUMBER, \n");                 // 1
        sql.append("       S.SUPPLIER_STATUS, \n");             // 2
        sql.append("       S.SITE_CODE, \n");                   // 3
        sql.append("       S.WHO_MODIFIED, \n");                // 4
        sql.append("       S.DATE_MODIFIED,"); // 5
        sql.append("       S.HOST_MRP_TYPE, \n");               // 6
        sql.append("       S.HOST_ORGANIZATION, \n");           // 7
        sql.append("       S.HOST_LAST_IMPORT_DATE, ");   // 8
        sql.append("       S.BUSINESS_UNIT, \n");               // 9
        sql.append("       S.EFFECTIVE_FROM, \n"); // 10
        sql.append("       S.EFFECTIVE_TO, \n"); // 11
        sql.append("       ext.SR_PART_NUMBER_STATUS_PK, \n");    // 12
        sql.append("       G_ITEM_MASTER.PART_DESC, \n");       // 13
        sql.append("       G_ITEM_MASTER.COMM_REF_NUM, \n");     // 14
        sql.append("       ext.USES_SUB_TIER_SUPPLIERS,  \n");     //15
        sql.append("       S.UPDATE_TYPE,  \n");     //16
        sql.append("       S.SR_PART_NUM_STATUS_AUDIT_PK,  \n");     //17
        sql.append("       ext.SUPPLIER_REVISION  \n");     //18
        sql.append("FROM SR_PART_NUMBER_STATUS_AUDIT S \n");
        sql.append("LEFT JOIN SR_PART_NUM_STATUS_AUDIT_EXT ext ON S.SR_PART_NUM_STATUS_AUDIT_PK = ext.SR_PART_NUM_STATUS_AUDIT_PK \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON S.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("     AND S.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT  \n");
        sql.append("WHERE S.UPDATE_TYPE != :UPDATE_TYPE  \n");
        sql.append("AND S.SR_PART_NUM_STATUS_AUDIT_PK IN ").append(getHistPkConditionForSupplierChildWithExt(
                "SR_PART_NUMBER_STATUS_AUDIT",
                new Pair<>("SUPPLIER_NUMBER", ":SUPPLIER"),
                new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                "SR_PART_NUMBER_STATUS_PK",
                "SR_PART_NUM_STATUS_AUDIT_PK",
                "SR_PART_NUM_STATUS_AUDIT_EXT"
        ));

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("UPDATE_TYPE", EnumTypes.SR_UPDATE_TYPE.DELETED.getValue());
        List<Object[]> queryResponse = query.list();
        List<SmPartStatusHistory> response = new ArrayList();
        for (Object item[] : queryResponse) {
            SmPartStatusHistory partStatus = new SmPartStatusHistory();
            partStatus.setSupplierNumber(StringHelper.getStringValueFromQueryResult(item[0]));
            partStatus.setPartNumber(StringHelper.getStringValueFromQueryResult(item[1]));
            partStatus.setSupplierStatus(StringHelper.getStringValueFromQueryResult(item[2]));
            partStatus.setSiteCode(StringHelper.getStringValueFromQueryResult(item[3]));
            partStatus.setWhoModified(StringHelper.getStringValueFromQueryResult(item[4]));
            partStatus.setDateModified(item[5] == null ? null : (Date) item[5]);
            partStatus.setHostMrpType(StringHelper.getStringValueFromQueryResult(item[6]));
            partStatus.setHostOrganization(StringHelper.getStringValueFromQueryResult(item[7]));
            partStatus.setBusinessUnit(StringHelper.getStringValueFromQueryResult(item[9]));
            partStatus.setEffectiveFrom((item[10] == null ? null : (Date) item[10]));
            partStatus.setEffectiveFrom((item[11] == null ? null : (Date) item[11]));
            partStatus.setSrPartNumberStatusPk(item[12] == null ? 0L : (((BigDecimal) item[12]).longValueExact()));
            partStatus.setPartDesc(StringHelper.getStringValueFromQueryResult(item[13]));
            partStatus.setCommRefNum(StringHelper.getStringValueFromQueryResult(item[14]));
            partStatus.setUsesSubTierSuppliers(StringHelper.getStringValueFromQueryResult(item[15]));
            partStatus.setUpdateType(StringHelper.getStringValueFromQueryResult(item[16]));
            partStatus.setSrPartNumStatusAuditPk(((BigDecimal) item[17]).longValueExact());
            partStatus.setSupplierRevision(item[18] == null ? 0L : (((BigDecimal) item[18]).longValueExact()));
            response.add(partStatus);
        }

        return response;
    }

    public void getSelectPortionForAddresssHistory(StringBuilder sql) {
        sql.append("SELECT ");
        sql.append("G_VENDOR_SITES_HIST.G_VENDOR_SITES_HIST_PK, \n");
        sql.append("G_VENDOR_SITES_HIST.SUPPLIER_REVISION, \n");
        sql.append("G_VENDOR_SITES_HIST.G_VENDOR_SITES_PK, \n");
        sql.append("G_VENDOR_SITES_HIST.V_NUMBER, \n");
        sql.append("G_VENDOR_SITES_HIST.SITE_CODE, \n");
        sql.append("G_VENDOR_SITES_HIST.DEFAULT_INTERNAL_CONTACT1, \n");
        sql.append("G_VENDOR_SITES_HIST.DEFAULT_INTERNAL_CONTACT2, \n");
        sql.append("G_VENDOR_SITES_HIST.HOST_SITE_ID, \n");
        sql.append("G_VENDOR_SITES_HIST.PHONE, \n");
        sql.append("G_VENDOR_SITES_HIST.ENTID_LD_DO_DAAC, \n");
        sql.append("G_VENDOR_SITES_HIST.ADD1, \n");
        sql.append("G_VENDOR_SITES_HIST.ADD2, \n");
        sql.append("G_VENDOR_SITES_HIST.ADD3, \n");
        sql.append("G_VENDOR_SITES_HIST.ADD4, \n");
        sql.append("G_VENDOR_SITES_HIST.ADD5, \n");
        sql.append("G_VENDOR_SITES_HIST.ADD6, \n");
        sql.append("G_VENDOR_SITES_HIST.FAX, \n");
        sql.append("G_VENDOR_SITES_HIST.ENTID_UN_DUNS, \n");
        sql.append("G_VENDOR_SITES_HIST.CONTACT1, \n");
        sql.append("G_VENDOR_SITES_HIST.ENTID_D_CAGE_CODE, \n");
        sql.append("G_VENDOR_SITES_HIST.CONTACT1_PHONE, \n");
        sql.append("G_VENDOR_SITES_HIST.CITY, \n");
        sql.append("G_VENDOR_SITES_HIST.CONTACT1_EMAIL, \n");
        sql.append("G_VENDOR_SITES_HIST.STATE, \n");
        sql.append("G_VENDOR_SITES_HIST.CONTACT2, \n");
        sql.append("G_VENDOR_SITES_HIST.COUNTY, \n");
        sql.append("G_VENDOR_SITES_HIST.CONTACT2_PHONE, \n");
        sql.append("G_VENDOR_SITES_HIST.ZIP, \n");
        sql.append("G_VENDOR_SITES_HIST.CONTACT2_EMAIL, \n");
        sql.append("G_VENDOR_SITES_HIST.PROVINCE, \n");
        sql.append("G_VENDOR_SITES_HIST.COUNTRY, \n");
        sql.append("G_VENDOR_SITES_HIST.WWW, \n");
        sql.append("G_VENDOR_SITES_HIST.USE_FOR_REPORTS, \n");
        sql.append("G_VENDOR_SITES_HIST.BUSINESS_UNIT, \n");
        sql.append("G_VENDOR_SITES_HIST.R_STATUS \n");
    }

    public List<SmAddressHistory> getAddressesBySupplierRevision(String supplierNumber, String siteCode, long supplierRevision, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        getSelectPortionForAddresssHistory(sql);
        sql.append("FROM G_VENDOR_SITES_HIST\n");
        sql.append("WHERE G_VENDOR_SITES_HIST.R_STATUS = 'A' \n");
        sql.append("AND G_VENDOR_SITES_HIST.G_VENDOR_SITES_HIST_PK IN ")
                .append(getHistPkConditionForSupplierChild("G_VENDOR_SITES_HIST",
                        new Pair<>("V_NUMBER", ":SUPPLIER"),
                        StringHelper.isNullorEmpty(siteCode) ? null : new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                        new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                        new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                        "G_VENDOR_SITES_PK",
                        "G_VENDOR_SITES_HIST_PK"
                ));
        sql.append("ORDER BY G_VENDOR_SITES_HIST.G_VENDOR_SITES_PK DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        if (!StringHelper.isNullorEmpty(siteCode)) {
            query.setParameter("SUPPLIER_SITE", siteCode);
        }
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> resultList = query.list();
        List<SmAddressHistory> addressHistoryList = new ArrayList<>();
        for (Object[] item : resultList) {
            SmAddressHistory addressHistory = new SmAddressHistory();
            int i = 0;
            addressHistory.setGVendorSitesHistPk(((BigDecimal) item[i++]).longValueExact());
            addressHistory.setSupplierRevision(item[i] != null ? ((BigDecimal) item[i]).longValueExact() : 0L);
            i++;
            addressHistory.setGVendorSitesPk(item[i] != null ? ((BigDecimal) item[i]).longValueExact() : 0L);
            i++;
            addressHistory.setVNumber(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setSiteCode(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setDefaultInternalContact1(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setDefaultInternalContact2(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setHostSiteId(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setPhone(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setEntidLdDoDaac(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setAdd1(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setAdd2(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setAdd3(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setAdd4(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setAdd5(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setAdd6(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setFax(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setEntidUnDuns(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setContact1(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setEntidDCageCode(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setContact1Phone(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setCity(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setContact1Email(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setState(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setContact2(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setCounty(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setContact2Phone(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setZip(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setContact2Email(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setProvince(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setCountry(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setWww(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setUseForReports(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setBusinessUnit(StringHelper.getStringValueFromQueryResult(item[i++]));
            addressHistory.setRStatus(StringHelper.getStringValueFromQueryResult(item[i]));
            addressHistoryList.add(addressHistory);
        }
        return addressHistoryList;
    }

    public void getSelectPortionForSupplierReportSetupHistory(StringBuilder sql) {
        sql.append("SELECT ");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.G_VENDOR_REPORT_SETUP_HIST_PK, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.SUPPLIER_REVISION, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.G_VENDOR_REPORT_SETUP_PK, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.SUPPLIER, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.SITE_CODE, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.BUSINESS_UNIT, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.R_STATUS, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.V_QUAL_FIRST, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.V_QUAL_LAST, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.V_QUAL_EMAIL, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.DLVR_PRFM_TRGT, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.QLTY_PRFM_TRGT, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.LETTER_GROUP, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.DEST_BY_PRINTER, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.DEST_BY_EMAIL, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.DEST_BY_FAX, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.USE_ALERT_RATING, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.RATING_ALERT_USER, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.ALERT_RATING_PERCNT, \n");
        sql.append("G_VENDOR_REPORT_SETUP_HIST.ALERT_USE_RATE \n");
    }

    public List<SmReportSetupHistory> getSupplierReportSetupBySupplierRevision(String supplierNumber, String siteCode, long supplierRevision, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        getSelectPortionForSupplierReportSetupHistory(sql);
        sql.append("FROM G_VENDOR_REPORT_SETUP_HIST \n");
        sql.append("WHERE G_VENDOR_REPORT_SETUP_HIST.R_STATUS = 'A' \n");
        sql.append("AND G_VENDOR_REPORT_SETUP_HIST.G_VENDOR_REPORT_SETUP_HIST_PK IN ")
                .append(getHistPkConditionForSupplierChild("G_VENDOR_REPORT_SETUP_HIST",
                        new Pair<>("SUPPLIER", ":SUPPLIER"),
                        new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                        new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                        new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                        "G_VENDOR_REPORT_SETUP_PK",
                        "G_VENDOR_REPORT_SETUP_HIST_PK"
                ));
        sql.append("ORDER BY G_VENDOR_REPORT_SETUP_HIST.G_VENDOR_REPORT_SETUP_PK DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> resultList = query.list();
        List<SmReportSetupHistory> reportSetupHistoryList = new ArrayList<>();
        for (Object[] item : resultList) {
            SmReportSetupHistory reportSetupHistory = new SmReportSetupHistory();
            int i = 0;
            reportSetupHistory.setGVendorReportSetupHistPk(((BigDecimal) item[i++]).longValueExact());
            reportSetupHistory.setSupplierRevision(item[i] != null ? ((BigDecimal) item[i]).longValueExact() : 0L);
            i++;
            reportSetupHistory.setGVendorReportSetupPk(item[i] != null ? ((BigDecimal) item[i]).longValueExact() : 0L);
            i++;
            reportSetupHistory.setSupplier(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setSiteCode(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setBusinessUnit(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setRStatus(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setVQualFirst(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setVQualLast(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setVQualEmail(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setDlvrPrfmTrgt(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            reportSetupHistory.setQltyPrfmTrgt(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            reportSetupHistory.setLetterGroup(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setDestByPrinter(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setDestByEmail(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setDestByFax(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setUseAlertRating(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setRatingAlertUser(StringHelper.getStringValueFromQueryResult(item[i++]));
            reportSetupHistory.setAlertRatingPercnt(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            reportSetupHistory.setAlertUseRate(StringHelper.getStringValueFromQueryResult(item[i]));

            reportSetupHistoryList.add(reportSetupHistory);
        }
        return reportSetupHistoryList;
    }

    public List<SmPartCertificationHistory> getPartCertificationBySupplierRevision(String supplierNumber, String siteCode, long supplierRevision, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT PNCA.SUPPLIER_NUMBER,\n");
        sql.append("       PNCA.PART_NUMBER,\n");
        sql.append("       IM.PART_DESC,\n");
        sql.append("       PNCA.CERTIFICATION_FLAG,\n");
        sql.append("       PNCA.LOGIN_ID,\n");
        sql.append("       PNCA.CHANGE_DATE,\n");
        sql.append("       PNCA.BUSINESS_UNIT,\n");
        sql.append("       PNCA.SITE_CODE,\n");
        sql.append("       PNCA.PN_CERT_MTSN,\n");
        sql.append("       PNCA.PN_CERT_ATTACHMENT_GRP,\n");
        sql.append("       PNCA.PN_CERT_REV_CODE,\n");
        sql.append("       PNCA.SKIP_LOT_APPROVED,\n");
        sql.append("       PNCA.MFG_PART_NUMBER,\n");
        sql.append("       PNCA.HOST_ORGANIZATION,\n");
        sql.append("       ext.SR_PN_CERT_PK,\n");
        sql.append("       PNCA.SR_PN_CERT_AUDIT_PK,\n");
        sql.append("       ext.SUPPLIER_REVISION,\n");
        sql.append("       PNCA.RECORD_STATUS\n");
        sql.append("FROM SR_PN_CERT_AUDIT PNCA \n");
        sql.append("LEFT JOIN SR_PN_CERT_AUDIT_EXT ext ON PNCA.SR_PN_CERT_AUDIT_PK = ext.SR_PN_CERT_AUDIT_PK \n");
        sql.append("LEFT JOIN G_ITEM_MASTER IM ON IM.PART_NUMBER = PNCA.PART_NUMBER \n");
        sql.append("    AND IM.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST) \n");
        sql.append("    AND IM.R_STATUS = 'A' \n");
        sql.append("WHERE PNCA.RECORD_STATUS != 'REMOVED'  \n");
        sql.append("AND PNCA.SR_PN_CERT_AUDIT_PK IN ").append(getHistPkConditionForSupplierChildWithExt(
                "SR_PN_CERT_AUDIT",
                new Pair<>("SUPPLIER_NUMBER", ":SUPPLIER"),
                new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                "SR_PN_CERT_PK",
                "SR_PN_CERT_AUDIT_PK",
                "SR_PN_CERT_AUDIT_EXT"
        ));


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("BUSINESS_UNIT_LIST", businessUnitList);
        List<Object[]> queryResponse = query.list();
        List<SmPartCertificationHistory> response = new ArrayList();
        for (Object item[] : queryResponse) {
            SmPartCertificationHistory pnCertHist = new SmPartCertificationHistory();
            pnCertHist.setSupplierNumber(StringHelper.getStringValueFromQueryResult(item[0]));
            pnCertHist.setPartNumber(StringHelper.getStringValueFromQueryResult(item[1]));
            pnCertHist.setPartDescription(StringHelper.getStringValueFromQueryResult(item[2]));
            pnCertHist.setCertificationFlag(StringHelper.getStringValueFromQueryResult(item[3]));
            pnCertHist.setLoginId(StringHelper.getStringValueFromQueryResult(item[4]));
            pnCertHist.setChangeDate((Date) item[5]);
            pnCertHist.setBusinessUnit(StringHelper.getStringValueFromQueryResult(item[6]));
            pnCertHist.setSiteCode(StringHelper.getStringValueFromQueryResult(item[7]));
            pnCertHist.setPnCertMtsn((item[8] != null) ? ((BigDecimal) item[8]).longValue() : 0);
            pnCertHist.setPnCertAttachmentGrp((item[9] != null) ? ((BigDecimal) item[9]).longValue() : 0);
            pnCertHist.setPnCertRevCode(StringHelper.getStringValueFromQueryResult(item[10]));
            pnCertHist.setSkipLotApproved(StringHelper.getStringValueFromQueryResult(item[11]));
            pnCertHist.setMfgPartNumber(StringHelper.getStringValueFromQueryResult(item[12]));
            pnCertHist.setHostOrganization(StringHelper.getStringValueFromQueryResult(item[13]));
            pnCertHist.setSrPnCertPk(((item[14] != null) ? ((BigDecimal) item[14]).longValue() : 0));
            pnCertHist.setSrPnCertAuditPk(((item[15] != null) ? ((BigDecimal) item[15]).longValue() : 0));
            pnCertHist.setSupplierRevision(((item[16] != null) ? ((BigDecimal) item[16]).longValue() : 0));
            pnCertHist.setRecordStatus(StringHelper.getStringValueFromQueryResult(item[17]));
            response.add(pnCertHist);
        }

        return response;
    }

    public void getSelectPortionForSupplierStatusHistory(StringBuilder sql) {
        sql.append("SELECT ");
        sql.append(" SR_STAT_CHANGE_HIST.SR_STAT_CHANGE_HIST_PK, \n");
        sql.append(" SR_STAT_CHANGE_HIST.SUPPLIER_REVISION, \n");
        sql.append(" SR_STAT_CHANGE_HIST.SR_STAT_CHANGE_PK, \n");
        sql.append(" SR_STAT_CHANGE_HIST.V_NUMBER, \n");
        sql.append(" SR_STAT_CHANGE_HIST.C_DATETIME, \n");
        sql.append(" SR_STAT_CHANGE_HIST.LOGINID, \n");
        sql.append(" SR_STAT_CHANGE_HIST.NEW_STATUS, \n");
        sql.append(" SR_STAT_CHANGE_HIST.C_REASON, \n");
        sql.append(" SR_STAT_CHANGE_HIST.BUSINESS_UNIT, \n");
        sql.append(" SR_STAT_CHANGE_HIST.SUPPLIER_STATUS, \n");
        sql.append(" SR_STAT_CHANGE_HIST.SITE_CODE, \n");
        sql.append(" SR_STAT_CHANGE_HIST.R_STATUS, \n");
        sql.append(" VS.STATUS_DESC \n");
    }

    public List<SmSupplierStatusHistory> getSupplierStatusBySupplierRevision(String supplierNumber, String siteCode, long supplierRevision, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        getSelectPortionForSupplierStatusHistory(sql);
        sql.append("FROM SR_STAT_CHANGE_HIST \n");
        sql.append("LEFT JOIN SR_VALID_STATUS VS \n");
        sql.append("   ON SR_STAT_CHANGE_HIST.SUPPLIER_STATUS = VS.SUPPLIER_STATUS \n");
        sql.append("   AND VS.BUSINESS_UNIT = :BUSINESS_UNIT \n");
        sql.append("WHERE SR_STAT_CHANGE_HIST.R_STATUS = 'A' \n");
        sql.append("AND SR_STAT_CHANGE_HIST.SR_STAT_CHANGE_HIST_PK IN ")
                .append(getHistPkConditionForSupplierChild("SR_STAT_CHANGE_HIST",
                        new Pair<>("V_NUMBER", ":SUPPLIER"),
                        new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                        new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                        new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                        "SR_STAT_CHANGE_PK",
                        "SR_STAT_CHANGE_HIST_PK"
                ));
        sql.append("ORDER BY SR_STAT_CHANGE_HIST.SR_STAT_CHANGE_PK DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> resultList = query.list();
        List<SmSupplierStatusHistory> response = new ArrayList<>();
        for (Object[] item : resultList) {
            SmSupplierStatusHistory statusHistory = new SmSupplierStatusHistory();
            int i = 0;
            statusHistory.setSrStatChangeHistPk(((BigDecimal) item[i++]).longValueExact());
            statusHistory.setSupplierRevision(((BigDecimal) item[i++]).longValueExact());
            statusHistory.setSrStatChangePk(((BigDecimal) item[i++]).longValueExact());
            statusHistory.setVNumber(StringHelper.getStringValueFromQueryResult(item[i++]));
            statusHistory.setCDatetime((item[i] != null ? (Date) item[i] : null));
            i++;
            statusHistory.setLoginid(StringHelper.getStringValueFromQueryResult(item[i++]));
            statusHistory.setNewStatus(StringHelper.getStringValueFromQueryResult(item[i++]));
            statusHistory.setCReason(StringHelper.getStringValueFromQueryResult(item[i++]));
            statusHistory.setBusinessUnit(StringHelper.getStringValueFromQueryResult(item[i++]));
            statusHistory.setSupplierStatus(StringHelper.getStringValueFromQueryResult(item[i++]));
            statusHistory.setSiteCode(StringHelper.getStringValueFromQueryResult(item[i++]));
            statusHistory.setRStatus(StringHelper.getStringValueFromQueryResult(item[i++]));
            statusHistory.setStatusDesc(StringHelper.getStringValueFromQueryResult(item[i]));

            response.add(statusHistory);
        }
        return response;
    }

    public List<SmCommodityStatusHistory> getCommodityStatusBySupplierRevision(String supplierNumber, String siteCode, long supplierRevision, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT audit_table.SUPPLIER_NUMBER,  \n");
        sql.append("       audit_table.SITE_CODE,  \n");
        sql.append("       audit_table.COMM_REF_NUM,  \n");
        sql.append("       G_COMM_CODE.COMM_DESC,  \n");
        sql.append("       audit_table.SUPPLIER_STATUS, \n");
        sql.append("       audit_table.WHO_MODIFIED,  \n");
        sql.append("       audit_table.DATE_MODIFIED,  \n");
        sql.append("       audit_table.BUSINESS_UNIT,  \n");
        sql.append("       ext.SR_COMMODITY_STATUS_PK, \n");
        sql.append("       audit_table.SR_COMMODITY_STATUS_AUDIT_PK, \n");
        sql.append("       audit_table.UPDATE_TYPE, \n");
        sql.append("       ext.SUPPLIER_REVISION \n");
        sql.append("FROM SR_COMMODITY_STATUS_AUDIT audit_table \n");
        sql.append("LEFT JOIN SR_COMM_STATUS_AUDIT_EXT ext ON audit_table.SR_COMMODITY_STATUS_AUDIT_PK = ext.SR_COMMODITY_STATUS_AUDIT_PK  \n");
        sql.append("LEFT JOIN G_COMM_CODE ON G_COMM_CODE.BUSINESS_UNIT = audit_table.BUSINESS_UNIT \n");
        sql.append("    AND G_COMM_CODE.COMM_REF_NUM = audit_table.COMM_REF_NUM  \n");
        sql.append("WHERE audit_table.UPDATE_TYPE != 'DELETED'  \n");
        sql.append("AND audit_table.SR_COMMODITY_STATUS_AUDIT_PK IN ").append(getHistPkConditionForSupplierChildWithExt(
                "SR_COMMODITY_STATUS_AUDIT",
                new Pair<>("SUPPLIER_NUMBER", ":SUPPLIER"),
                new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                "SR_COMMODITY_STATUS_PK",
                "SR_COMMODITY_STATUS_AUDIT_PK",
                "SR_COMM_STATUS_AUDIT_EXT"
        ));

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List<Object[]> queryResponse = query.list();
        List<SmCommodityStatusHistory> response = new ArrayList();
        for (Object item[] : queryResponse) {
            SmCommodityStatusHistory commodityStatusHistory = new SmCommodityStatusHistory();
            commodityStatusHistory.setSupplierNumber(StringHelper.getStringValueFromQueryResult(item[0]));
            commodityStatusHistory.setSiteCode(StringHelper.getStringValueFromQueryResult(item[1]));
            commodityStatusHistory.setCommRefNum(StringHelper.getStringValueFromQueryResult(item[2]));
            commodityStatusHistory.setCommDesc(StringHelper.getStringValueFromQueryResult(item[3]));
            commodityStatusHistory.setSupplierStatus(StringHelper.getStringValueFromQueryResult(item[4]));
            commodityStatusHistory.setWhoModified(StringHelper.getStringValueFromQueryResult(item[5]));
            commodityStatusHistory.setDateModified((Date) item[6]);
            commodityStatusHistory.setBusinessUnit(StringHelper.getStringValueFromQueryResult(item[7]));
            commodityStatusHistory.setSrCommodityStatusPk((item[8] != null) ? ((BigDecimal) item[8]).longValue() : 0);
            commodityStatusHistory.setSrCommodityStatusAuditPk((item[9] != null) ? ((BigDecimal) item[9]).longValue() : 0);
            commodityStatusHistory.setUpdateType(StringHelper.getStringValueFromQueryResult(item[10]));
            commodityStatusHistory.setSupplierRevision((item[11] != null) ? ((BigDecimal) item[11]).longValue() : 0);
            response.add(commodityStatusHistory);
        }

        return response;
    }

    public void getSelectPortionForSupplierCurrentRatingHistory(StringBuilder sql) {
        sql.append("SELECT ");
        sql.append(" rateHistory.SR_VENDOR_RATE_HIST_PK, \n");
        sql.append(" rateHistory.SUPPLIER_REVISION, \n");
        sql.append(" rateHistory.SR_VENDOR_RATE_PK, \n");
        sql.append(" rateHistory.BUSINESS_UNIT, \n");
        sql.append(" rateHistory.V_NUMBER, \n");
        sql.append(" rateHistory.SITE_CODE, \n");
        sql.append(" rateHistory.R_MNT, \n");
        sql.append(" rateHistory.R_YR, \n");
        sql.append(" rateHistory.R_STATUS, \n");
        sql.append(" rateHistory.Q_OVERALL, \n");
        sql.append(" rateHistory.Q_3_MONTH, \n");
        sql.append(" rateHistory.Q_6_MONTH, \n");
        sql.append(" rateHistory.Q_12_MONTH, \n");
        sql.append(" rateQm.DELIVERY_1_MONTH, \n");
        sql.append(" rateQm.DELIVERY_3_MONTH, \n");
        sql.append(" rateQm.DELIVERY_6_MONTH, \n");
        sql.append(" rateQm.DELIVERY_12_MONTH, \n");
        sql.append(" rateHistory.OVERALL, \n");
        sql.append(" rateHistory.O_3_MONTH, \n");
        sql.append(" rateHistory.O_6_MONTH, \n");
        sql.append(" rateHistory.O_12_MONTH, \n");
        sql.append(" rateActivity.RI_ACTIVITY, \n");
        sql.append(" rateActivity.RI_QUALITY_ACTIVITY, \n");
        sql.append(" rateActivity.PO_ACTIVITY, \n");
        sql.append(" rateActivity.NC_ACTIVITY, \n");
        sql.append(" GV.V_PERCENT_GOAL, \n");
        sql.append(" GV.V_NUMBER_GOAL \n");
    }

    public List<SmCurrentRatingHistory> getSupplierCurrentRatingBySupplierRevision(String supplierNumber, String siteCode,
                                                                                   long supplierRevision, String businessUnit, Boolean isBuSiteCodeManaged) {
        StringBuilder sql = new StringBuilder(2048);
        getSelectPortionForSupplierCurrentRatingHistory(sql);
        sql.append("FROM SR_VENDOR_RATE_HIST rateHistory \n");
        sql.append("LEFT JOIN SR_VENDOR_RATE_ACTIVITY rateActivity \n");
        sql.append("   ON rateActivity.RATE_FK = rateHistory.SR_VENDOR_RATE_PK AND rateActivity.RATING_TYPE = 'S' \n");
        sql.append("LEFT JOIN SR_VENDOR_RATE_QM rateQm \n");
        sql.append("   ON rateQm.RATE_FK = rateHistory.SR_VENDOR_RATE_PK AND rateQm.RATING_TYPE = 'S' \n");
        sql.append("LEFT JOIN G_VENDOR GV \n");
        sql.append("   ON GV.V_NUMBER = rateHistory.V_NUMBER AND GV.BUSINESS_UNIT = rateQm.BUSINESS_UNIT \n");
        sql.append("WHERE rateHistory.R_STATUS = 'A' \n");
        sql.append("AND rateHistory.SR_VENDOR_RATE_HIST_PK IN ")
                .append(getHistPkConditionForSupplierChild("SR_VENDOR_RATE_HIST",
                        new Pair<>("V_NUMBER", ":SUPPLIER"),
                        new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                        new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                        new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                        "SR_VENDOR_RATE_PK",
                        "SR_VENDOR_RATE_HIST_PK",
                        siteCode,
                        isBuSiteCodeManaged
                ));
        sql.append("ORDER BY rateHistory.SR_VENDOR_RATE_PK DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        if (isBuSiteCodeManaged && !StringUtils.isEmpty(siteCode)) {
            query.setParameter("SUPPLIER_SITE", siteCode);
        }
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> resultList = query.list();
        List<SmCurrentRatingHistory> response = new ArrayList<>();
        for (Object[] item : resultList) {
            SmCurrentRatingHistory ratingHistory = new SmCurrentRatingHistory();
            int i = 0;
            ratingHistory.setSrVendorRateHistPk(((BigDecimal) item[i]).longValueExact());
            i++;
            ratingHistory.setSupplierRevision(item[i] != null ? ((BigDecimal) item[i]).longValue() : 0);
            i++;
            ratingHistory.setSrVendorRatePk(item[i] != null ? ((BigDecimal) item[i]).longValue() : 0);
            i++;
            ratingHistory.setBusinessUnit(StringHelper.getStringValueFromQueryResult(item[i++]));
            ratingHistory.setSupplier(StringHelper.getStringValueFromQueryResult(item[i++]));
            ratingHistory.setSiteCode(StringHelper.getStringValueFromQueryResult(item[i++]));
            ratingHistory.setRatingMonth(item[i] != null ? ((BigDecimal) item[i]).longValue() : 0);
            i++;
            ratingHistory.setRatingYear(item[i] != null ? ((BigDecimal) item[i]).longValue() : 0);
            i++;
            ratingHistory.setRStatus(StringHelper.getStringValueFromQueryResult(item[i++]));
            ratingHistory.setQuality1Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setQuality3Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setQuality6Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setQuality12Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setDelivery1Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setDelivery3Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setDelivery6Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setDelivery12Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setOverall1Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setOverall3Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setOverall6Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setOverall12Month(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setRiActivity(StringHelper.getStringValueFromQueryResult(item[i++]));
            ratingHistory.setRiQualityActivity(StringHelper.getStringValueFromQueryResult(item[i++]));
            ratingHistory.setPoActivity(StringHelper.getStringValueFromQueryResult(item[i++]));
            ratingHistory.setNcActivity(StringHelper.getStringValueFromQueryResult(item[i++]));
            ratingHistory.setVPercentGoal(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            ratingHistory.setVNumberGoal(item[i] != null ? (BigDecimal) item[i] : null);

            response.add(ratingHistory);
        }
        return response;
    }

    public void getSelectPortionForSupplierSurveyHistory(StringBuilder sql) {
        sql.append("SELECT ");
        sql.append("G_VENDOR_SURVEY_HIST.G_VENDOR_SURVEY_HIST_PK, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SUPPLIER_REVISION, \n");
        sql.append("G_VENDOR_SURVEY_HIST.G_VENDOR_SURVEY_PK, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SUPPLIER, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SITE_CODE, \n");
        sql.append("G_VENDOR_SURVEY_HIST.BUSINESS_UNIT, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SURVEY_LAST, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SURVEY_NEXT, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SURVEY_TYPE, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SURVEY_REQ, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SURVEY_BY, \n");
        sql.append("G_VENDOR_SURVEY_HIST.S_FOLLOW_DUE, \n");
        sql.append("G_VENDOR_SURVEY_HIST.S_FOLLOW_DONE, \n");
        sql.append("G_VENDOR_SURVEY_HIST.APP_CLASS, \n");
        sql.append("G_VENDOR_SURVEY_HIST.CERTIFICATION_FLAG, \n");
        sql.append("G_VENDOR_SURVEY_HIST.AMSN, \n");
        sql.append("G_VENDOR_SURVEY_HIST.PCNT_MAX_WEIGHTED, \n");
        sql.append("G_VENDOR_SURVEY_HIST.PCNT_PASSED, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SURVEY_MTSN, \n");
        sql.append("G_VENDOR_SURVEY_HIST.ATTACHMENT_GRP, \n");
        sql.append("G_VENDOR_SURVEY_HIST.SKIP_LOT_USE_SUPPLIER, \n");
        sql.append("G_VENDOR_SURVEY_HIST.R_STATUS \n");
    }

    public List<SupplierSurveyResultsHistory> getSupplierSurveyResultsBySupplierRevision(String supplierNumber, String siteCode, long supplierRevision, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        getSelectPortionForSupplierSurveyHistory(sql);
        sql.append("FROM G_VENDOR_SURVEY_HIST \n");
        sql.append("WHERE G_VENDOR_SURVEY_HIST.R_STATUS = 'A' \n");
        sql.append("AND G_VENDOR_SURVEY_HIST.G_VENDOR_SURVEY_HIST_PK IN ")
                .append(getHistPkConditionForSupplierChild("G_VENDOR_SURVEY_HIST",
                        new Pair<>("SUPPLIER", ":SUPPLIER"),
                        new Pair<>("SITE_CODE", ":SUPPLIER_SITE"),
                        new Pair<>("BUSINESS_UNIT", ":BUSINESS_UNIT"),
                        new Pair<>("SUPPLIER_REVISION", ":SUPPLIER_REVISION"),
                        "G_VENDOR_SURVEY_PK",
                        "G_VENDOR_SURVEY_HIST_PK"
                ));
        sql.append("ORDER BY G_VENDOR_SURVEY_HIST.G_VENDOR_SURVEY_PK DESC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SUPPLIER", supplierNumber);
        query.setParameter("SUPPLIER_SITE", siteCode);
        query.setParameter("SUPPLIER_REVISION", supplierRevision);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<Object[]> resultList = query.list();
        List<SupplierSurveyResultsHistory> response = new ArrayList<>();
        for (Object[] item : resultList) {
            SupplierSurveyResultsHistory surveyHistory = new SupplierSurveyResultsHistory();
            int i = 0;
            surveyHistory.setGVendorSurveyHistPk(((BigDecimal) item[i++]).longValueExact());
            surveyHistory.setSupplierRevision(item[i] != null ? ((BigDecimal) item[i]).longValue() : 0);
            i++;
            surveyHistory.setGVendorSurveyPk(item[i] != null ? ((BigDecimal) item[i]).longValue() : 0);
            i++;
            surveyHistory.setSupplier(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setSiteCode(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setBusinessUnit(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setSurveyLast((Date) item[i++]);
            surveyHistory.setSurveyNext((Date) item[i++]);
            surveyHistory.setSurveyType(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setSurveyReq(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setSurveyBy(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setSfollowDue((Date) item[i++]);
            surveyHistory.setSfollowDone((Date) item[i++]);
            surveyHistory.setAppClass(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setCertificationFlag(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setAmsn(item[i] != null ? ((BigDecimal) item[i]).longValue() : null);
            i++;
            surveyHistory.setPcntMaxWeighted(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            surveyHistory.setPcntPassed(item[i] != null ? (BigDecimal) item[i] : null);
            i++;
            surveyHistory.setSurveyMtsn(item[i] != null ? ((BigDecimal) item[i]).longValue() : null);
            i++;
            surveyHistory.setAttachmentGrp(item[i] != null ? ((BigDecimal) item[i]).longValue() : 0);
            i++;
            surveyHistory.setSkipLotUseSupplier(StringHelper.getStringValueFromQueryResult(item[i++]));
            surveyHistory.setRStatus(StringHelper.getStringValueFromQueryResult(item[i]));

            response.add(surveyHistory);
        }
        return response;
    }
}
