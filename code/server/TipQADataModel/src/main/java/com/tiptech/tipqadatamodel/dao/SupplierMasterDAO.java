// LINT_TAG 5A24DEA99AFEF80CC80995F720EF00343BBCFFF8E685A0B419BBC37E06485051
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorSites;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.EffectiveDateFlagsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GBusinessUnitResponseDTO;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.dto.SupplierBySiteCodeDTO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqadatamodel.dto.SupplierMasterAssocitedDocumentsForReportDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartNumberRelDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSiteDataMigrationDTO;
import com.tiptech.tipqadatamodel.dto.VendorContactDTO;
import com.tiptech.tipqadatamodel.enums.SmRecordColumns;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.engine.jdbc.ClobProxy;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.function.Consumer;
import java.util.function.UnaryOperator;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static org.apache.commons.collections4.CollectionUtils.emptyIfNull;

/**
 *
 * @author rs
 */

@Repository(value = "SupplierMasterDAO")
@Transactional
public class SupplierMasterDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(SupplierMasterDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private SupplierPartCertificationsDAO supplierPartCertificationsDAO;

    @Autowired
    private SupplierProcessCapabilityDAO supplierProcessCapabilityDAO;
    
    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDAO;
    
    @Autowired
    private GVendorSurveyDAO gVendorSurveyDAO;
        
    @Autowired
    private GVendorReportSetupDAO gVendorReportSetupDAO;
    
    @Autowired
    private SrCommodityStatusDAO srCommodityStatusDAO;
    
    @Autowired
    private SrPartNumberStatusDAO srPartNumberStatusDAO;
    
    @Autowired
    private QicRanksDAO qicRanksDAO;
    
    @Autowired
    private GDmVendorRelDAO gDmVendorRelDAO;
    
    @Autowired
    private SupplierRecoveryDAO supplierRecoveryDAO;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;

    public SupplierBySiteCodeDTO getSupplierBySiteCode(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getSupplierBySiteCode(session, businessUnit);
    }

    public SupplierBySiteCodeDTO getSupplierBySiteCode(Session session, String businessUnit){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT G_BUSINESS_UNIT.ACTIVATE_SUPPLIER_BY_SITE_CODE, \n");
        sb.append("G_BUSINESS_UNIT.BU_IS_MASTER_BU, \n");
        sb.append("G_BUSINESS_UNIT.PARENT_BU \n");
        sb.append("FROM G_BUSINESS_UNIT \n");
        sb.append("WHERE (G_BUSINESS_UNIT.BUSINESS_UNIT = :businessUnit) \n");
        sb.append(" ORDER BY G_BUSINESS_UNIT.BUSINESS_UNIT_REV DESC");
        String sql = sb.toString();
      
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> temp = query.list();
        SupplierBySiteCodeDTO response = new SupplierBySiteCodeDTO();
        
        response.setActivateSupplierBySiteCode((String)temp.get(0)[0]);
        response.setBuIsMaster((String)temp.get(0)[1]);
        response.setParentBU((String)temp.get(0)[2]);
        return response;
    }

    public Pair<Long, List<SupplierListResultDTO>> getSupplierList(List<String> businessUnits, SupplierBySiteCodeDTO buInfo,
                                                                   QueryOptionsDTO qOptions, QueryRequestDTO req,
                                                                   boolean collapseNonSiteManagedSupplierRows) {
        String compositeKeyExpression = getCompositeKeyExpression(qOptions.getJoins());
        boolean siteCodeActivated = "T".equals(buInfo.getActivateSupplierBySiteCode());
        List<String> buList = new ArrayList<>(businessUnits);
        if (buInfo.getParentBU() != null) {
            buList.add(buInfo.getParentBU());
        }

        CteQueryResponseDTO supplierListCte = getSupplierListCTE("supplierListCte", qOptions, siteCodeActivated,
                compositeKeyExpression, collapseNonSiteManagedSupplierRows);

        modifySrStatCriteria(qOptions.getCriteria());

        PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .loadOptions(req.getLoadOptions())
                .exportingData(req.getExportingData())
                .baseCte(supplierListCte)
                .defaultOrderByColumn("G_VENDOR_PK")
                .columnMapping(SmRecordColumns.toMap())
                .filterClauseModifier(getFilterClauseModifier(compositeKeyExpression))
                .sortClauseModifier(getSortClauseModifier())
                .queryParametersSetter(getQueryParametersSetter(req, buList))
                .build();

        List<Object[]> queryResponse = paginationUtilDAO.executePaginationQuery(params);
        return prepareSupplierList(queryResponse, qOptions.getSelects(), siteCodeActivated);
    }

    private String getCompositeKeyExpression(List<String> joins) {
        List<String> pkList = new ArrayList<>(Arrays.asList(
                "G_VENDOR.G_VENDOR_PK",
                "G_VENDOR_SITES.G_VENDOR_SITES_PK",
                "G_VENDOR_SURVEY.G_VENDOR_SURVEY_PK",
                "G_VENDOR_REPORT_SETUP.G_VENDOR_REPORT_SETUP_PK",
                "SR_VENDOR_RATE.SR_VENDOR_RATE_PK",
                "SR_VENDOR_RATE_QM.SR_VENDOR_RATE_QM_PK",
                "SR_STAT.SR_STAT_CHANGE_PK",
                "SR_COMMODITY_STATUS.SR_COMMODITY_STATUS_PK"
        ));

        if (StringHelper.stringListHasSubstring(joins, "SR_PN_CERT ")) {
            pkList.add("SR_PN_CERT.SR_PN_CERT_PK");
        }

        if (StringHelper.stringListHasSubstring(joins, "SR_PART_NUMBER_STATUS ")) {
            pkList.add("SR_PART_NUMBER_STATUS.SR_PART_NUMBER_STATUS_PK");
        }

        if (StringHelper.stringListHasSubstring(joins, "SR_P_CODES ")) {
            pkList.add("SR_P_CODES.SR_P_CODES_PK");
        }

        if (StringHelper.stringListHasSubstring(joins, "SR_CUSTOM_DATA ")) {
            String alias = paginationUtilDAO.getAliasForJoinedTable(joins, "SR_CUSTOM_DATA ");
            pkList.add(alias + ".SR_CUSTOM_DATA_PK");
        }

        return getNestedConcatString(pkList, "'|'").toString();
    }

    public CteQueryResponseDTO getSupplierListCTE(String cteName, QueryOptionsDTO qOptions, boolean siteCodeActivated,
                                                  String compositeKeyExpression, boolean collapseNonSiteManagedSupplierRows) {
        StringBuilder sql = new StringBuilder(8192);
        sql.append(" ").append(cteName).append(" AS (\n");
        sql.append(getSelectQueryForSupplierList(qOptions.getSelects(), siteCodeActivated, compositeKeyExpression));

        sql.append("FROM G_VENDOR G_VENDOR").append(getNolockString());
        sql.append("LEFT JOIN G_VENDOR_SITES").append(getNolockString());
        sql.append("ON (G_VENDOR_SITES.V_NUMBER = G_VENDOR.V_NUMBER) \n");
        sql.append("    AND (G_VENDOR_SITES.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT) \n");
        sql.append("    AND (G_VENDOR_SITES.R_STATUS = 'A') \n");
        sql.append("    AND (G_VENDOR_SITES.SITE_CODE <> 'N/A') \n");
        if (!siteCodeActivated && collapseNonSiteManagedSupplierRows) {
            // TFS 2555393 (feature-flagged by com.deltek.tip.sm.2555393):
            // When the Business Unit is NOT managed by site code, no site column is shown in the
            // grid, yet this join still fans the result to one row per active site. That makes a
            // single supplier appear on multiple identical-looking rows (and inflates the paginated
            // record count). Collapse to one representative site per supplier so the grid shows one
            // row per supplier. Same correlated-subquery style as the SR_VENDOR_RATE / SR_STAT joins.
            sql.append("    AND G_VENDOR_SITES.G_VENDOR_SITES_PK = (SELECT MIN(GVS_REP.G_VENDOR_SITES_PK) FROM G_VENDOR_SITES GVS_REP \n");
            sql.append("        WHERE GVS_REP.V_NUMBER = G_VENDOR.V_NUMBER AND GVS_REP.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT \n");
            sql.append("        AND GVS_REP.R_STATUS = 'A' AND GVS_REP.SITE_CODE <> 'N/A') \n");
        }

        sql.append(" LEFT JOIN SR_VENDOR_RATE").append(getNolockString());
        sql.append(" ON SR_VENDOR_RATE.v_number = G_VENDOR.V_NUMBER  \n");
        sql.append(" and SR_VENDOR_RATE.business_unit = G_VENDOR.BUSINESS_UNIT  \n");
        sql.append(" and SR_VENDOR_RATE.R_YR = (select MAX(svr1.R_YR) from SR_VENDOR_RATE svr1 \n")
                .append("where svr1.v_number = SR_VENDOR_RATE.V_NUMBER and svr1.BUSINESS_UNIT = SR_VENDOR_RATE.BUSINESS_UNIT) \n");
        sql.append(" and SR_VENDOR_RATE.R_MNT = (select MAX(svr2.R_MNT) from SR_VENDOR_RATE svr2\n")
                .append("where svr2.v_number = SR_VENDOR_RATE.V_NUMBER and svr2.BUSINESS_UNIT = SR_VENDOR_RATE.BUSINESS_UNIT \n")
                .append("and svr2.r_yr = SR_VENDOR_RATE.r_yr) \n");
        if (siteCodeActivated) {
            sql.append("and SR_VENDOR_RATE.site_code = G_VENDOR_SITES.SITE_CODE \n");
        }
        sql.append(" LEFT JOIN SR_VENDOR_RATE_QM").append(getNolockString());
        sql.append("on SR_VENDOR_RATE_QM.RATE_FK = SR_VENDOR_RATE.SR_VENDOR_RATE_PK  \n");
        sql.append(" and SR_VENDOR_RATE_QM.RATING_TYPE = 'S' \n");

        sql.append("LEFT JOIN G_VENDOR_REPORT_SETUP").append(getNolockString())
                .append("ON G_VENDOR_REPORT_SETUP.SUPPLIER = G_VENDOR.V_NUMBER \n")
                .append("AND G_VENDOR_REPORT_SETUP.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT \n");
        if (siteCodeActivated) {
            sql.append(" AND G_VENDOR_REPORT_SETUP.SITE_CODE = G_VENDOR_SITES.SITE_CODE \n");
        }

        sql.append("LEFT JOIN G_VENDOR_SURVEY").append(getNolockString())
                .append("ON G_VENDOR_SURVEY.SUPPLIER = G_VENDOR.V_NUMBER \n")
                .append("AND G_VENDOR_SURVEY.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT \n");
        if (siteCodeActivated) {
            sql.append(" AND G_VENDOR_SURVEY.SITE_CODE = G_VENDOR_SITES.SITE_CODE \n");
        }

        sql.append(" LEFT JOIN SR_STAT_CHANGE SR_STAT").append(getNolockString());
        sql.append("ON SR_STAT.SR_STAT_CHANGE_PK in (SELECT max(ss1.SR_STAT_CHANGE_PK) FROM SR_STAT_CHANGE ss1 WHERE ss1.V_NUMBER = G_VENDOR.V_NUMBER AND ss1.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT ");
        if (siteCodeActivated) {
            sql.append(" AND ss1.SITE_CODE = G_VENDOR_SITES.SITE_CODE \n");
        }
        sql.append("        AND ss1.C_DATETIME = (SELECT MAX(ss2.C_DATETIME) FROM SR_STAT_CHANGE ss2 WHERE ss2.V_NUMBER = G_VENDOR.V_NUMBER ");
        if (siteCodeActivated) {
            sql.append(" AND ss2.SITE_CODE = G_VENDOR_SITES.SITE_CODE \n");
        }
        sql.append(" AND ss2.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT ))  \n");

        sql.append("LEFT JOIN SR_COMMODITY_STATUS").append(getNolockString())
                .append("ON SR_COMMODITY_STATUS.SUPPLIER_NUMBER = G_VENDOR.V_NUMBER \n")
                .append("AND SR_COMMODITY_STATUS.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT \n");
        if (siteCodeActivated) {
            sql.append("AND SR_COMMODITY_STATUS.SITE_CODE = G_VENDOR_SITES.SITE_CODE \n");
        }

        if (qOptions.getJoins() != null) {
            for (String join : qOptions.getJoins()) {
                sql.append(join);
                sql.append("\n");
            }
        }

        sql.append("WHERE G_VENDOR.R_STATUS = :rStatus \n");
        sql.append("AND G_VENDOR.BUSINESS_UNIT IN ( :buList ) \n");

        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    public StringBuilder getSelectQueryForSupplierList(List<SelectDTO> selects, boolean siteCodeActivated, String compositeKeyExpression) {
        StringBuilder sql = new StringBuilder(2056);
        sql.append("SELECT DISTINCT G_VENDOR.V_NUMBER, \n");                                //  0
        sql.append("G_VENDOR.V_NAME, \n");                                                  //  1
        sql.append("G_VENDOR.V_STATUS, \n");                                                //  2
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR.V_LAST_REC, '");                                   //  3
            sql.append(DateUtils.oracleISOSql);                                             //  3
            sql.append("') AS V_LAST_REC, \n");                                             //  3
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR.V_LAST_REC, 20) AS V_LAST_REC, \n");  //  3
        }
        sql.append("G_VENDOR.V_BUSS_CODE, \n");                                             //  4
        sql.append("G_VENDOR.V_LABOR_TYPE, \n");                                            //  5
        sql.append("SR_VENDOR_RATE.RI_QUALITY, \n");                                        //  6
        sql.append("SR_VENDOR_RATE.RI_DELIVERY, \n");                                       //  7
        sql.append("G_VENDOR.V_PRICE_RATE, \n");                                            //  8
        sql.append("G_VENDOR.V_OTHER_RATE, \n");                                            //  9
        sql.append("G_VENDOR.V_OVERALL, \n");                                               // 10
        sql.append("G_VENDOR.V_OVERALL3, \n");                                              // 11
        sql.append("G_VENDOR.V_OVERALL12, \n");                                             // 12
        sql.append("G_VENDOR.V_QUALITY, \n");                                               // 13
        sql.append("G_VENDOR.V_QUALITY3, \n");                                              // 14
        sql.append("G_VENDOR.V_QUALITY12, \n");                                             // 15
        sql.append("G_VENDOR.V_PERCENT_GOAL, \n");                                          // 16
        sql.append("G_VENDOR.V_NUMBER_GOAL, \n");                                           // 17
        sql.append("G_VENDOR.V_TYPE, \n");                                                  // 18
        sql.append("G_VENDOR.SUPPLIER_MTSN, \n");                                           // 19
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR.DOCK_DATE, '");                                    // 20
            sql.append(DateUtils.oracleISOSql);                                             // 20
            sql.append("') AS DOCK_DATE, \n");                                              // 20
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR.DOCK_DATE, 20) AS DOCK_DATE, \n");    // 20
        }
        sql.append("G_VENDOR.R_STATUS, \n");                                                // 21
        sql.append("G_VENDOR.RATEMONTH, \n");                                               // 22
        sql.append("G_VENDOR.RATEYEAR, \n");                                                // 23
        sql.append("G_VENDOR.V_BUSS_TYPE, \n");                                             // 24
        sql.append("G_VENDOR.ACTIVITY, \n");                                                // 25
        sql.append("G_VENDOR.V_OVERALL6, \n");                                              // 26
        sql.append("G_VENDOR.V_QUALITY6, \n");                                              // 27
        sql.append("G_VENDOR.BUSINESS_UNIT, \n");                                           // 28
        sql.append("G_VENDOR.ATTACHMENT_GRP, \n");                                          // 29
        sql.append("G_VENDOR.SR_CATEGORY, \n");                                             // 30
        sql.append("G_VENDOR.PO_YR_TO_DATE_AMT, \n");                                       // 31
        sql.append("G_VENDOR.PYMNT_YR_TO_DATE_AMT, \n");                                    // 32
        sql.append("G_VENDOR.PREVS_YR_PO_TOTAL_AMT, \n");                                   // 33
        sql.append("SR_STAT.SUPPLIER_STATUS, \n");                                          // 34
        sql.append("G_VENDOR.APPLIES_TO_FRACAS, \n");                                       // 35
        sql.append("G_VENDOR.PARENT_V_NUMBER, \n");                                         // 36
        sql.append("G_VENDOR.ISSUING_AGENCY_CODE, \n");                                     // 37
        sql.append("G_VENDOR.ENTERPRISE_IDENTIFIER, \n");                                   // 38
        sql.append("G_VENDOR.FROM_HOST, \n");                                               // 39
        sql.append("G_VENDOR.HOST_MRP_TYPE, \n");                                           // 40
        sql.append("G_VENDOR.HOST_ORGANIZATION, \n");                                       // 41
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR.HOST_LAST_IMPORT_DATE, '");                        // 42
            sql.append(DateUtils.oracleISOSql);                                             // 42
            sql.append("') AS LAST_IMPORT_DATE, \n");                                       // 42
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR.HOST_LAST_IMPORT_DATE, 20) AS LAST_IMPORT_DATE, \n");
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR.DATE_LAST_LOGIN, '");                              // 43
            sql.append(DateUtils.oracleISOSql);                                             // 43
            sql.append("') AS LAST_LOGIN_DATE, \n");                                        // 43
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR.DATE_LAST_LOGIN, 20) AS LAST_LOGIN_DATE, \n");
        }
        sql.append("G_VENDOR.TOOL_MFG_ONLY, \n");                                           // 44
        sql.append("G_VENDOR.G_VENDOR_PK, \n");                                             // 45
        sql.append("G_VENDOR.SUBTIER_TYPE, \n");                                            // 46
        sql.append("G_VENDOR.RI_ACTIVITY, \n");                                             // 47
        sql.append("G_VENDOR.PO_ACTIVITY, \n");                                             // 48
        sql.append("G_VENDOR.NC_ACTIVITY, \n");                                             // 49
        sql.append("SR_STAT.NEW_STATUS, \n");                                               // 50

        //For ratings
        sql.append("SR_VENDOR_RATE.overall, \n");                                           // 51
        sql.append("SR_VENDOR_RATE.o_3_month,  \n");                                        // 52
        sql.append("SR_VENDOR_RATE.o_6_month,  \n");                                        // 53
        sql.append("SR_VENDOR_RATE.o_12_month,  \n");                                       // 54
        sql.append("SR_VENDOR_RATE.q_overall,  \n");                                        // 55
        sql.append("SR_VENDOR_RATE.q_3_month,  \n");                                        // 56
        sql.append("SR_VENDOR_RATE.q_6_month,  \n");                                        // 57
        sql.append("SR_VENDOR_RATE.q_12_month,  \n");                                       // 58
        sql.append("SR_VENDOR_RATE_QM.delivery_1_month,  \n");                              // 59
        sql.append("SR_VENDOR_RATE_QM.delivery_3_month,  \n");                              // 60
        sql.append("SR_VENDOR_RATE_QM.delivery_6_month,  \n");                              // 61
        sql.append("SR_VENDOR_RATE_QM.delivery_12_month,  \n");                             // 62

        if (siteCodeActivated) {
            sql.append("G_VENDOR_SITES.ENTID_D_CAGE_CODE, \n");                             // 63
            sql.append("G_VENDOR_SITES.ENTID_LD_DO_DAAC, \n");                              // 64
            sql.append("G_VENDOR_SITES.ENTID_UN_DUNS, \n");                                 // 65
            sql.append("G_VENDOR_SITES.CONTACT1, \n");                                      // 66
            sql.append("G_VENDOR_SITES.CONTACT1_PHONE, \n");                                // 67
            sql.append("G_VENDOR_SITES.CONTACT1_EMAIL, \n");                                // 68
            sql.append("G_VENDOR_SITES.SITE_CODE, ");                                       // 69
        }

        sql.append("G_VENDOR_SURVEY.SURVEY_LAST, \n");                                      // 70
        sql.append("G_VENDOR_REPORT_SETUP.LETTER_GROUP, \n");                               // 71
        sql.append("SR_COMMODITY_STATUS.COMM_REF_NUM, \n");                                 // 72
        sql.append("G_VENDOR.CALIBRATION_SUPPLIER, \n");                                    // 73
        sql.append("G_VENDOR.SUPPRESS_ESCALATION_EMAIL, \n");                               // 74
        sql.append("G_VENDOR.HOST_LAST_IMPORT_DATE, \n");                                   // 75
        sql.append(compositeKeyExpression).append(" AS compositeKey");                      // 76

        if (selects != null) {
            for (SelectDTO s : selects) {
                sql.append(", \n");
                sql.append(s.getDbField());
                sql.append(" AS ");
                sql.append(s.getSelectAs());
            }
        }
        sql.append(" \n");

        return sql;
    }

    public void modifySrStatCriteria(List<String> criteria) {
        if (criteria == null) {
            return;
        }
        for (int i = 0; i < criteria.size(); i++) {
            String crit = criteria.get(i);
            if (crit.contains("SR_STAT.SUPPLIER_STATUS")) {
                crit = crit.replace("SR_STAT.SUPPLIER_STATUS", getReplacementStringForSupplierStatus());
                criteria.set(i, crit);

            } else if (crit.contains("SR_STAT.NEW_STATUS")) {
                crit = crit.replace("SR_STAT.NEW_STATUS", getReplacementStringForMrpStatus());
                criteria.set(i, crit);
            }
        }
    }

    // If there are no records in the Status Update tab, use Supplier Status from G_VENDOR
    public String getReplacementStringForSupplierStatus() {
        return """
                CASE WHEN SR_STAT.SUPPLIER_STATUS IS NULL AND SR_STAT.NEW_STATUS IS NULL
                THEN G_VENDOR.V_STATUS
                ELSE SR_STAT.SUPPLIER_STATUS
                END
                """;
    }

    // If there are no records in the Status Update tab, use Supplier Status from G_VENDOR
    public String getReplacementStringForMrpStatus() {
        return """
                CASE WHEN SR_STAT.SUPPLIER_STATUS IS NULL AND SR_STAT.NEW_STATUS IS NULL
                THEN G_VENDOR.V_STATUS
                ELSE SR_STAT.NEW_STATUS
                END
                """;
    }

    public UnaryOperator<String> getFilterClauseModifier(String compositeKeyExpression) {
        return filterClause -> {
            filterClause = filterClause.replace("#supplierStatus", getReplacementStringForSupplierStatus());
            filterClause = filterClause.replace("#mrp_Status", getReplacementStringForMrpStatus());
            filterClause = filterClause.replace("#compositeKey", compositeKeyExpression);
            return filterClause;
        };
    }

    public UnaryOperator<String> getSortClauseModifier() {
        return sortClause -> {
            String replacement = """
                CASE WHEN PR.SUPPLIER_STATUS IS NULL AND PR.NEW_STATUS IS NULL
                THEN PR.V_STATUS
                ELSE PR.SUPPLIER_STATUS
                END
                """;
            sortClause = sortClause.replace("#supplierStatus", replacement);

            replacement = """
                CASE WHEN PR.SUPPLIER_STATUS IS NULL AND PR.NEW_STATUS IS NULL
                THEN PR.V_STATUS
                ELSE PR.NEW_STATUS
                END
                """;
            sortClause = sortClause.replace("#mrp_Status", replacement);
            return sortClause;
        };
    }

    public Consumer<NativeQuery<Object[]>> getQueryParametersSetter(QueryRequestDTO req, List<String> buList) {
        return query -> {
            query.setParameterList("buList", buList);
            if (isNullorEmpty(req.getrStatus())) {
                query.setParameter("rStatus", 'A');
            } else {
                query.setParameter("rStatus", req.getrStatus());
            }
        };
    }

    private Pair<Long, List<SupplierListResultDTO>> prepareSupplierList(List<Object[]>queryResponse,
                                                                        List<SelectDTO> selects,
                                                                        boolean siteCodeActivated) {
        long totalCount = 0;
        List<SupplierListResultDTO> resultDTOList = new ArrayList();
        Date date;
        for(Object[] item : queryResponse){
            SupplierListResultDTO supplier = new SupplierListResultDTO();

            supplier.setSupplier((String)item[0]);
            supplier.setSupplierName((String)item[1]);
            date = DateUtils.getDateFromISOString((String)item[3]);
            supplier.setLastReceipt(date);
            supplier.setBusinessCode((String)item[4]);
            supplier.setLaborType((String)item[5]);
            supplier.setQualityRating(item[6] != null ? item[6].toString() : null );
            supplier.setDeliveryRating(item[7] != null ?  item[7].toString() : null );
            supplier.setPriceRating((String)item[8]);
            supplier.setOtherRating((String)item[9]);
            supplier.setPerGoal((item[16] != null)?((BigDecimal)item[16]) : null);
            supplier.setNumericGoal((item[17] != null)?((BigDecimal)item[17]) : null);
            supplier.setSupplierType((String)item[18]);
            supplier.setSupplierMtsn((item[19] != null )?((BigDecimal)item[19]).longValueExact():0L);
            date = DateUtils.getDateFromISOString((String)item[20]);
            supplier.setDateReceivedOnDock(date);
            supplier.setRStatus((String)item[21]);
            supplier.setLastMonthRated((item[22] != null)?((BigDecimal)item[22]) : null);
            supplier.setLastYearRated((item[23] != null)?((BigDecimal)item[23]) : null);
            supplier.setBusinessUnit((String)item[28]);
            supplier.setSrCategory((String)item[30]);
            supplier.setPoYearToDate((item[31] != null)?((BigDecimal)item[31]) : null);
            supplier.setPaymentYearToDate((item[32] != null)?((BigDecimal)item[32]) : null);
            supplier.setPreviousYearPOTotal((item[33] != null)?((BigDecimal)item[33]) : null);
            supplier.setAppliesToFRACAS((String)item[35]);
            supplier.setParentSupplierID((String)item[36]);
            date = DateUtils.getDateFromISOString((String)item[43]);
            supplier.setDateSupplierLastLoggedIn(date);
            supplier.setSupplierLimitedToToolManufacturing((String)item[44]);
            supplier.setSubtierType((String)item[46]);

            if (item[50] != null || item[34] != null) {
                supplier.setSupplierStatus((String)item[34]);
                supplier.setMRP_Status((String)item[50]);
            } else {
                // If there are no records in the Status Update tab, use Supplier Status from G_VENDOR
                supplier.setSupplierStatus((String)item[2]);
                supplier.setMRP_Status((String)item[2]);
            }

            //getRatingInfo(supplier, buInfo);
            supplier.setOverall1Month((item[51] != null)?((BigDecimal)item[51]) : null);
            supplier.setOverall3Month((item[52] != null)?((BigDecimal)item[52]) : null);
            supplier.setOverall6Month((item[53] != null)?((BigDecimal)item[53]) : null);
            supplier.setOverall12Month((item[54] != null)?((BigDecimal)item[54]) : null);
            supplier.setQuality1Month((item[55] != null)?((BigDecimal)item[55]) : null);
            supplier.setQuality3Month((item[56] != null)?((BigDecimal)item[56]) : null);
            supplier.setQuality6Month((item[57] != null)?((BigDecimal)item[57]) : null);
            supplier.setQuality12Month((item[58] != null)?((BigDecimal)item[58]) : null);
            supplier.setDelivery1Month((item[59] != null)?((BigDecimal)item[59]) : null);
            supplier.setDelivery3Month((item[60] != null)?((BigDecimal)item[60]) : null);
            supplier.setDelivery6Month((item[61] != null)?((BigDecimal)item[61]) : null);
            supplier.setDelivery12Month((item[62] != null)?((BigDecimal)item[62]) : null);
            int i = 63;

            if (siteCodeActivated) {
                supplier.setEntidDCageCode((String)item[63]);
                supplier.setEntidLdDoDaac((String)item[64]);
                supplier.setEntidUnDuns((String)item[65]);
                supplier.setQualityContact((String) item[66]);
                supplier.setQualityContactPhone((String) item[67]);
                supplier.setQualityContactEmail((String) item[68]);
                supplier.setSiteCode((String)item[69]);
                i = 70;
            }

            supplier.setDateLastSurveyed((item[i] != null) ? (Date) item[i] : null);
            i++;
            supplier.setPrintGroup((String) item[i++]);
            supplier.setCommodityCode((String) item[i++]);
            supplier.setCalibrationSupplier((String) item[i++]);
            supplier.setSuppressEscalationEmail((String) item[i++]);
            supplier.setHostLastImportDate((Date) item[i++]);
            supplier.setCompositeKey((String) item[i++]);

            // additional fields?
            List<CustomDataDTO> addFields = new ArrayList<>();
            if (selects != null) {
                for (SelectDTO s : selects) {
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(item[i]);
                    addFields.add(data);
                    i++;
                }
            }
            supplier.setAdditionalFields(addFields);

            resultDTOList.add(supplier);
            totalCount = ((Number) item[i]).longValue();
        }

        return new Pair<>(totalCount, resultDTOList);
    }
    
    public List<GVendorSites> getSiteDetailsList(String businessUnit, String vNumber, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        return getSiteDetailsList(session, businessUnit, vNumber, rStatus);
    }
    
    public List<GVendorSites> getSiteDetailsList(Session session, String businessUnit, String vNumber, String rStatus) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GVendorSites> criteria = builder.createQuery(GVendorSites.class);
        Root<GVendorSites> root = criteria.from(GVendorSites.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("VNumber"), vNumber));
        predicates.add(builder.equal(root.get("RStatus"), rStatus));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.asc(root.get("siteCode")));

        List<GVendorSites> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public List<GVendorSites> getSiteDetailsList(String businessUnit, String vNumber, String rStatus, String manageBySite, String defaultSiteCode) {
        Session session = sessionFactory.getCurrentSession();
        return getSiteDetailsList(session, businessUnit, vNumber, rStatus, manageBySite, defaultSiteCode);
    }
    
    public List<GVendorSites> getSiteDetailsList(Session session, String businessUnit, String vNumber, String rStatus, String manageBySite, String defaultSiteCode) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GVendorSites> criteria = builder.createQuery(GVendorSites.class);
        Root<GVendorSites> root = criteria.from(GVendorSites.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("VNumber"), vNumber));
        predicates.add(builder.equal(root.get("RStatus"), rStatus));
        if(!isNullorEmpty(manageBySite) && "F".equals(manageBySite)){
            predicates.add(builder.equal(root.get("siteCode"), defaultSiteCode));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.asc(root.get("siteCode")));

        List<GVendorSites> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public SiteDetailsResultDTO getSiteDetails(String businessUnit, String VNumber, String siteCode, boolean isActivateSupplierBySiteCode){
        Session session = sessionFactory.getCurrentSession();
        return getSiteDetails(session, List.of(businessUnit), VNumber, siteCode, isActivateSupplierBySiteCode);
    }
    
    public SiteDetailsResultDTO getSiteDetails(Session session, List<String> businessUnitList, String VNumber, String siteCode, boolean isActivateSupplierBySiteCode){

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT " +
                "G_VENDOR_SITES.V_NUMBER,\n" +
                "G_VENDOR_SITES.SITE_CODE,\n" +
                "G_VENDOR_SITES.BUSINESS_UNIT,\n" +
                "G_VENDOR_SITES.ADD1,\n" +
                "G_VENDOR_SITES.ADD2,\n" +
                "G_VENDOR_SITES.ADD3,\n" +
                "G_VENDOR_SITES.CITY,\n" +
                "G_VENDOR_SITES.STATE,\n" +
                "G_VENDOR_SITES.ZIP,\n" +
                "G_VENDOR_SITES.PROVINCE,\n" +
                "G_VENDOR_SITES.COUNTY,\n" +
                "G_VENDOR_SITES.COUNTRY,\n" +
                "G_VENDOR_SITES.PHONE,\n" +
                "G_VENDOR_SITES.FAX,\n" +
                "G_VENDOR_SITES.WWW,\n" +
                "G_VENDOR_SITES.CONTACT1,\n" +
                "G_VENDOR_SITES.CONTACT1_PHONE,\n" +
                "G_VENDOR_SITES.CONTACT1_EMAIL,\n" +
                "G_VENDOR_SITES.CONTACT2,\n" +
                "G_VENDOR_SITES.CONTACT2_PHONE,\n" +
                "G_VENDOR_SITES.CONTACT2_EMAIL,\n" +
                "G_VENDOR_SITES.USE_FOR_REPORTS,\n" +
                "G_VENDOR_SITES.R_STATUS,\n" +
                "G_VENDOR_SITES.ADD4,\n" +
                "G_VENDOR_SITES.ADD5,\n" +
                "G_VENDOR_SITES.ADD6,\n" +
                "G_VENDOR_SITES.V_NAME_2,\n" +
                "G_VENDOR_SITES.HOST_SITE_ID,\n" +
                "G_VENDOR_SITES.IAC_D_CAGE_CODE,\n" +
                "G_VENDOR_SITES.IAC_LB_ANSI_TI_220,\n" +
                "G_VENDOR_SITES.IAC_LD_DO_DAAC,\n" +
                "G_VENDOR_SITES.IAC_LH_EHIBCC,\n" +
                "G_VENDOR_SITES.IAC_UN_DUNS,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_0,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_1,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_2,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_3,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_4,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_5,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_6,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_7,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_8,\n" +
                "G_VENDOR_SITES.IAC_EAN_UCC_9,\n" +
                "G_VENDOR_SITES.ENTID_D_CAGE_CODE,\n" +
                "G_VENDOR_SITES.ENTID_LB_ANSI_TI_220,\n" +
                "G_VENDOR_SITES.ENTID_LD_DO_DAAC,\n" +
                "G_VENDOR_SITES.ENTID_LH_EHIBCC,\n" +
                "G_VENDOR_SITES.ENTID_UN_DUNS,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_0,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_1,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_2,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_3,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_4,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_5,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_6,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_7,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_8,\n" +
                "G_VENDOR_SITES.ENTID_EAN_UCC_9,\n" +
                "G_VENDOR_SITES.CODE_USED_FOR_UID,\n" +
                "G_VENDOR_SITES.G_VENDOR_SITES_PK,\n" +
                "G_VENDOR_SITES.DEFAULT_INTERNAL_CONTACT1,\n" +
                "G_VENDOR_SITES.DEFAULT_INTERNAL_CONTACT2,\n" +
                "G_VENDOR_SITES.BYPASS_FAI_ENGINEERING,\n" +
                "G_VENDOR_SITES.BYPASS_FAI_MANUFACTURING,\n" +
                "G_VENDOR_SITES.BYPASS_FAI_REPAIR  \n");
        sql.append("FROM G_VENDOR_SITES \n");
        sql.append("WHERE G_VENDOR_SITES.V_NUMBER = :VNumber \n");
        sql.append("AND G_VENDOR_SITES.BUSINESS_UNIT IN :businessUnitList \n");
        if (isActivateSupplierBySiteCode) {
            sql.append("AND G_VENDOR_SITES.SITE_CODE = :siteCode");
        } else {
            sql.append("AND USE_FOR_REPORTS = 'T'");
        }

        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("VNumber", VNumber);
        if (isActivateSupplierBySiteCode) {
            query.setParameter("siteCode", siteCode);
        }
        
        Object[]  item = (Object[]) query.uniqueResult();
        
        SiteDetailsResultDTO siteDetails = null;
        
        if ( item == null) {
            return siteDetails;
        } else {
            siteDetails = new SiteDetailsResultDTO();
            siteDetails.setVNumber((String)item[0]);
            siteDetails.setSiteCode((String)item[1]);
            siteDetails.setBusinessUnit((String)item[2]);
            siteDetails.setAdd1((String)item[3]);
            siteDetails.setAdd2((String)item[4]);
            siteDetails.setAdd3((String)item[5]);
            siteDetails.setCity((String)item[6]);
            siteDetails.setState((String)item[7]);
            siteDetails.setZip((String)item[8]);
            siteDetails.setProvince((String)item[9]);
            siteDetails.setCounty((String)item[10]);
            siteDetails.setPhone((String)item[12]);
            siteDetails.setFax((String)item[13]);
            siteDetails.setWww((String)item[14]);
            siteDetails.setContact1((String)item[15]);
            siteDetails.setContact1Phone((String)item[16]);
            siteDetails.setContact1Email((String)item[17]);
            siteDetails.setContact2((String)item[18]);
            siteDetails.setContact2Phone((String)item[19]);
            siteDetails.setContact2Email((String)item[20]);
            siteDetails.setRStatus((String)item[22]);
            siteDetails.setAdd4((String)item[23]);
            siteDetails.setAdd5((String)item[24]);
            siteDetails.setAdd6((String)item[25]);
            siteDetails.setHostSiteId((String)item[27]);
            siteDetails.setEntidDCageCode((String)item[43]);
            siteDetails.setEntidLdDoDaac((String)item[45]);
            siteDetails.setEntidUnDuns((String)item[47]);
            siteDetails.setGVendorSitesPk(((BigDecimal)item[59]).longValueExact());
            siteDetails.setDefaultInternalContact1((String)item[60]);
            siteDetails.setDefaultInternalContact2((String)item[61]);
            siteDetails.setIacDCageCode((String)item[28]);
            siteDetails.setIacLdDoDaac((String)item[30]);
            siteDetails.setIacUnDuns((String)item[32]);
            siteDetails.setUseForReports((String)item[21]);
            siteDetails.setIacLbAnsiTi220((String)item[29]);
            siteDetails.setIacLhEhibcc((String)item[31]);
            siteDetails.setIacEanUcc0((String)item[33]);
            siteDetails.setIacEanUcc1((String)item[34]);
            siteDetails.setIacEanUcc2((String)item[35]);
            siteDetails.setIacEanUcc3((String)item[36]);
            siteDetails.setIacEanUcc4((String)item[37]);
            siteDetails.setIacEanUcc5((String)item[38]);
            siteDetails.setIacEanUcc6((String)item[39]);
            siteDetails.setIacEanUcc7((String)item[40]);
            siteDetails.setIacEanUcc8((String)item[41]);
            siteDetails.setIacEanUcc9((String)item[42]);
            siteDetails.setCodeUsedForUid((String)item[58]);
   
        return siteDetails;
        }
    }

    public List<PartStatusResponseDTO> getPartStatusList(String businessUnit, String supplierNumber, String siteCode){
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT S.SUPPLIER_NUMBER, \n");             // 0
        sql.append("       S.PART_NUMBER, \n");                 // 1
        sql.append("       S.SUPPLIER_STATUS, \n");             // 2
        sql.append("       S.SITE_CODE, \n");                   // 3
        sql.append("       S.WHO_MODIFIED, \n");                // 4
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("       to_char(S.DATE_MODIFIED, '");    // 5
            sql.append(DateUtils.oracleISOSql); 
            sql.append("') AS DATE_MODIFIED, \n");              // 5
        } else {
            sql.append("       CONVERT(VARCHAR(19), S.DATE_MODIFIED, 20) AS DATE_MODIFIED, \n");
        }
        sql.append("       S.HOST_MRP_TYPE, \n");               // 6
        sql.append("       S.HOST_ORGANIZATION, \n");           // 7
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("       to_char(S.HOST_LAST_IMPORT_DATE, '");   // 8
            sql.append(DateUtils.oracleISOSql); // 64
            sql.append("') AS HOST_LAST_IMPORT_DATE, \n");             // 8
        } else {
            sql.append("       CONVERT(VARCHAR(19), S.HOST_LAST_IMPORT_DATE, 20) AS HOST_LAST_IMPORT_DATE, \n");
        } 
        sql.append("       S.BUSINESS_UNIT, \n");               // 9
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("       to_char(S.EFFECTIVE_FROM, '");   // 10
            sql.append(DateUtils.oracleISOSql); // 64
            sql.append("') AS EFFECTIVE_FROM, \n");             // 10
            sql.append("       to_char(S.EFFECTIVE_TO, '");     // 11
            sql.append(DateUtils.oracleISOSql); // 64
            sql.append("') AS EFFECTIVE_TO, \n");               // 11
        } else {
            sql.append("       CONVERT(VARCHAR(19), S.EFFECTIVE_FROM, 20) AS EFFECTIVE_FROM, \n"); // 10
            sql.append("       CONVERT(VARCHAR(19), S.EFFECTIVE_TO, 20) AS EFFECTIVE_TO, \n"); // 11
        }           
        sql.append("       S.SR_PART_NUMBER_STATUS_PK, \n");    // 12
        sql.append("       G_ITEM_MASTER.PART_DESC, \n");       // 13
        sql.append("       G_ITEM_MASTER.COMM_REF_NUM, \n");     // 14
        sql.append("       S.USES_SUB_TIER_SUPPLIERS  \n");     //15
        sql.append("FROM SR_PART_NUMBER_STATUS S \n");
        sql.append("LEFT OUTER JOIN G_ITEM_MASTER ON S.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("     AND S.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT  \n");
        sql.append("WHERE S.BUSINESS_UNIT = :businessUnit  \n");
        sql.append("AND S.SUPPLIER_NUMBER = :supplierNumber  \n");
        if(!isNullorEmpty(siteCode)){
            sql.append("AND S.SITE_CODE = :siteCode \n");
        }
                                        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplierNumber", supplierNumber);
        if(!isNullorEmpty(siteCode)){
            query.setParameter("siteCode", siteCode);
        }
        List<Object[]> queryResponse = query.list();
        List<PartStatusResponseDTO> response = new ArrayList();
        Date date;
        for(Object item[] : queryResponse){
            PartStatusResponseDTO partStatus = new PartStatusResponseDTO();
            partStatus.setSupplierNumber((String)item[0]);
            partStatus.setPartNumber((String)item[1]);
            partStatus.setSupplierStatus((String)item[2]);
            partStatus.setSiteCode((String)item[3]);
            partStatus.setWhoModified((String)item[4]);
            date = DateUtils.getDateFromISOString((String)item[5]);
            partStatus.setDateModified(date);
            partStatus.setHostMrpType((String)item[6]);
            partStatus.setHostOrganization((String)item[7]);
            partStatus.setBusinessUnit((String)item[9]);
            date = DateUtils.getDateFromISOString((String)item[10]);
            partStatus.setEffectiveFrom(date);
            date = DateUtils.getDateFromISOString((String)item[11]);
            partStatus.setEffectiveTo(date);
            partStatus.setSrPartNumberStatusPk(((BigDecimal)item[12]).longValueExact());
            partStatus.setPartDesc((String)item[13]);
            partStatus.setCommRefNum((String)item[14]);
            partStatus.setUsesSubTierSuppliers((String)item[15]);
           response.add(partStatus);
        }
        
        return response;
    }
    
        public GBusinessUnitResponseDTO getHostOrganization(String businessUnit){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
                     "SELECT BUSINESS_UNIT, HOST_ORGANIZATION_ASL_DEFAULT, \n" +
                        " HOST_ORGANIZATION_ASL_ENABLED, HOST_ORGANIZATION_ASL_LIST \n" +
                        " FROM G_BUSINESS_UNIT \n" +
                        " WHERE R_STATUS = 'A' AND \n" +
                        " BUSINESS_UNIT = :businessUnit " );
                
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        Object[]  item = (Object[]) query.uniqueResult();
        
        GBusinessUnitResponseDTO gbuResponse = new GBusinessUnitResponseDTO();
         
        GBusinessUnit gbu = new GBusinessUnit();
        gbu.setBusinessUnit((String)item[0]);
        gbu.setHostOrganizationAslDefault((String)item[1]);
        gbu.setHostOrganizationAslEnabled((String)item[2]);
        gbu.setHostOrganizationAslList((String)item[3]);
  
        gbuResponse.setBuRecord(gbu);
        return gbuResponse;    
    }
        
    public EffectiveDateFlagsResponseDTO getEffectiveDateFlags(String businessUnit, String supplierNumber){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
        "select sr_setup.part_status_effective_from, sr_setup.part_status_effective_to \n" +
            " from g_vendor, sr_setup \n" + 
            " where sr_setup.business_unit = g_vendor.business_unit and \n" + 
            " sr_setup.sr_category = g_vendor.sr_category and \n" +
            " g_vendor.v_number = :supplierNumber and \n" + 
            " g_vendor.business_unit = :businessUnit and \n " + 
            " sr_setup.r_status = 'A' \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplierNumber", supplierNumber);
        Object[]  item = (Object[]) query.uniqueResult();
        
        EffectiveDateFlagsResponseDTO response = new EffectiveDateFlagsResponseDTO();
         
        response.setEffectiveFromFlag((String)item[0]);
        response.setEffectiveToFlag((String)item[1]);
        
        return response;    
    }
    
    public GUserSettings updateGUserSettings(String loginId, String queryName, String queryDetails, boolean isDefault){
        
        String MODULE = "WEB";
        String SPECIFIC_NAME = "SAVED_QUERIES";
        String GENERIC_NAME = "suppliermaster";
        String SETTING_TYPE = "4";
        Long VERSION = isDefault ? 1L : 0L;
        
        
        Session session = sessionFactory.getCurrentSession();
        // If this record is default query, updateRelation the version for all the other queries to 0
        if (isDefault) {
//            Session session = sessionFactory.getCurrentSession();

            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
            conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
            conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SPECIFIC_NAME));
            conditions.add(new QueryCondition(ConditionType.EQ, "settingType", SETTING_TYPE));
            conditions.add(new QueryCondition(ConditionType.EQ, "genericName", GENERIC_NAME));
            List l = queryList(GUserSettings.class, conditions, session);
            if (l.size() > 0) {
                
                StringBuilder sql = new StringBuilder(2048);
                sql.append(" UPDATE G_USER_SETTINGS ");
                sql.append(" SET VERSION = :version ");
                sql.append(" WHERE LOGINID = :loginid ");
                sql.append(" AND MODULE = :module ");
                sql.append(" AND SETTING_TYPE = :settingType ");
                sql.append(" AND GENERIC_NAME = :genericName ");
                sql.append(" AND SPECIFIC_NAME = :specificName ");
                NativeQuery query = session.createNativeQuery(sql.toString());
                query.setParameter("version", 0);
                query.setParameter("loginid", loginId);
                query.setParameter("module", MODULE);
                query.setParameter("settingType", SETTING_TYPE);
                query.setParameter("genericName", GENERIC_NAME);
                query.setParameter("specificName", SPECIFIC_NAME);
                query.executeUpdate();
//                session.close();
            } else {
//                session.close();
            }
        }
//        Session session = sessionFactory.getCurrentSession();


        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SPECIFIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", SETTING_TYPE));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", GENERIC_NAME));
//        if(!StringHelper.isNullorEmpty(queryName)){
        conditions.add(new QueryCondition(ConditionType.EQ, "SData", queryName));
//        }else{
//            cr.add(Restrictions.isNull("SData"));
//        }
        GUserSettings gUserSettings = querySingle(session, GUserSettings.class, conditions);
//        try {
            if (gUserSettings == null) {
                gUserSettings = new GUserSettings();
                gUserSettings.setLoginid(loginId);
                gUserSettings.setModule(MODULE);
                gUserSettings.setSettingType(SETTING_TYPE);
                gUserSettings.setGenericName(GENERIC_NAME);
                gUserSettings.setSpecificName(SPECIFIC_NAME);
                gUserSettings.setSData(queryName);
                gUserSettings.setVersion(VERSION);
                //TODO: Test
                Clob clob = ClobProxy.generateProxy(queryDetails);
//                Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(queryDetails);

                gUserSettings.setLData(clob);
                session.save(gUserSettings);
                return gUserSettings;
            } else {
                // rjw: not sure why, but during updateRelation the version is being updated from 3 to 4,
                // so used executeUpdate instead to just updateRelation the 1 field
                //   gUserSettings.setLData(lData);
                //   session.updateRelation(gUserSettings);
        
                StringBuilder sql = new StringBuilder(2048);
                sql.append("UPDATE G_USER_SETTINGS ");
                sql.append("SET L_DATA = :ldata ");
                sql.append(",VERSION = :version ");
                sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
                NativeQuery query = session.createNativeQuery(sql.toString());
                query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
                query.setParameter("version", VERSION);
                // rjw: doing updateRelation via execute, needed to treat as string or
                //  the L_DATA was getting corrupted.
                query.setParameter("ldata", queryDetails);
                query.executeUpdate();
                return gUserSettings;
            }            
//        } catch (Exception e) {
//            return false;
//        }
    }

    public List<GUserSettings> getUserSavedQueries(String loginId) {
        String MODULE = "WEB";
        String SPECIFIC_NAME = "SAVED_QUERIES";
        String GENERIC_NAME = "suppliermaster";
        String SETTING_TYPE = "4";
        
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SPECIFIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", SETTING_TYPE));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", GENERIC_NAME));

        List l = queryList(GUserSettings.class, conditions, session);
//        GUserSettings gUserSettings = (GUserSettings)cr.list();
        List<GUserSettings> gUserSettings = (List<GUserSettings>)l;
        
        return gUserSettings;
    }
    
    public GUserSettings getUserDefaultQuery(String loginId) {
        String MODULE = "WEB";
        String SPECIFIC_NAME = "SAVED_QUERIES";
        String GENERIC_NAME = "suppliermaster";
        String SETTING_TYPE = "4";
        Long DEFAULT = 1L;

        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SPECIFIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", SETTING_TYPE));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", GENERIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "version", DEFAULT));

        GUserSettings settings = querySingle(session, GUserSettings.class, conditions);
        
        return settings;
    }

    public void deleteUserSavedQuery(String loginId, String queryName) {
        String MODULE = "WEB";
        String SPECIFIC_NAME = "SAVED_QUERIES";
        String GENERIC_NAME = "suppliermaster";
        String SETTING_TYPE = "4";
        
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SPECIFIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", SETTING_TYPE));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", GENERIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "SData", queryName));

        GUserSettings gUserSettings = querySingle(session, GUserSettings.class, conditions);
        
        if (gUserSettings != null) {
            session.delete(gUserSettings);
        }
        
    }
        
    public List<String> getVNumbers(List<String> businessUnits, QueryOptionsDTO qOptions, String userBu){
        SupplierBySiteCodeDTO buInfo = getSupplierBySiteCode(userBu);
        QueryRequestDTO req = new QueryRequestDTO();
        req.setrStatus("A");

        // getVNumbers only needs the distinct set of supplier V_NUMBERs; the TFS 2555393 site-row
        // collapse does not change that set, so this internal path always uses the collapsed form.
        Pair<Long, List<SupplierListResultDTO>> resultPair = getSupplierList(businessUnits, buInfo, qOptions, req, true);
        return emptyIfNull(resultPair.getRight()).stream().map(SupplierListResultDTO::getSupplier).toList();
    }

    public List<SupplierMasterAssocitedDocumentsForReportDTO> getGDmVendorRelListForReport (String businessUnit, String supplier, String siteCode, String loginId)  throws SQLException {
        List<DmDocumentResultDTO> dmResults = dmDocumentDAO.getDmDocumentList(businessUnit, supplier, siteCode, loginId, null);
        List<SupplierMasterAssocitedDocumentsForReportDTO> result = new ArrayList<>();
        for (DmDocumentResultDTO dmResult : dmResults) {
            SupplierMasterAssocitedDocumentsForReportDTO smAssociatedDmForReport = new SupplierMasterAssocitedDocumentsForReportDTO(dmResult);
            result.add(smAssociatedDmForReport);
        }
        return result;
    }

    public List<GVendor> getSuppliers(Session session, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GVendor> vendors = queryList(GVendor.class, conditions, session);

        return vendors;
    }
        
    public boolean migrateSupplierSiteData(String businessUnit,
                        String srCategory,
                        String defaultSiteCode,
                        String vendorNum,
                        String siteCode,
                        SupplierSiteDataMigrationDTO ssdmDTO,
                       long latestSupplierRevision) {
        
        boolean response = false; 
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            response = supplierPartCertificationsDAO.migratePnCerts(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getPnCerts(), ssdmDTO.getPnListForCerts(), latestSupplierRevision);
            
            if (response) {
                response = supplierProcessCapabilityDAO.migrateCapabalityCodes(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getProcessCapabilityCodes(), ssdmDTO.getProcessCodeList(), latestSupplierRevision);
            }

            if (response) {
                response = supplierStatusCodesDAO.migrateStatusChange(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getStatsChange(), ssdmDTO.getcDateList(), latestSupplierRevision);
            }
            
            if (response) {
                response = gVendorSurveyDAO.migrateSurvey(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getSurvey(), ssdmDTO.getSurveyWithSite(), latestSupplierRevision);
            }
            
            if (response) {
                response = gVendorReportSetupDAO.migrateReportSetup(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getReportSetup(), ssdmDTO.getReportSetupWithSite(), latestSupplierRevision);
            }

            if (response) {
                response = srCommodityStatusDAO.migrateCommodityStatus(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getCommodityStatuses(), ssdmDTO.getCommRefList(), latestSupplierRevision);
            }
                    
            if (response) {
             response = srPartNumberStatusDAO.migratePnStatus(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getPnStatuses(), ssdmDTO.getPnListForStatuses(), latestSupplierRevision);
            }
            
            if (response) {
                response = qicRanksDAO.migrateQicRanks(session, srCategory, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getQicRanks(), ssdmDTO.getQicList());
            }
            
            if (response) {
                response = gDmVendorRelDAO.migrateDmVendorRels(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getDmVendorRels(), ssdmDTO.getDmsnList(), latestSupplierRevision);
            }
            
            if (response) {
                response = supplierRecoveryDAO.migrateSupplierRecovery(session, vendorNum, defaultSiteCode, siteCode, businessUnit, ssdmDTO.getCaSuprecPopDetails(), ssdmDTO.getPopupIdList());
            }
            
            if (response) {
                tx.commit();
            }
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage() + " -> vendor: " + vendorNum + "; site: " + siteCode, e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        
        return response;
    }   
    
    /**
     * Remove all the records with default site codes from a child table if there
     * is any record exist in G_VENDOR_SITES for a supplier.  In other words,
     * if a supplier doesn't have any non-default site(s), the supplier will be 
     * skipped and the default value record will remain.
     * 
     */
    public boolean deleteDefaultRecords(String defaultSiteCode, String businessUnit) {
        boolean response = false; 
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            deleteDefaultExtRecords(session, defaultSiteCode, businessUnit, "SR_PN_CERT_AUDIT", "SUPPLIER_NUMBER", false, "SR_PN_CERT_AUDIT_EXT", "SR_PN_CERT_AUDIT_PK");
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_PN_CERT_AUDIT", "SUPPLIER_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_PN_CERT", "SUPPLIER_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_P_CODES_HIST", "SUPPLIER_NUMBER", true);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_P_CODES", "SUPPLIER_NUMBER", true);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_STAT_CHANGE_HIST", "V_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_STAT_CHANGE", "V_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "G_VENDOR_SURVEY_HIST", "SUPPLIER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "G_VENDOR_SURVEY", "SUPPLIER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "G_VENDOR_REPORT_SETUP_HIST", "SUPPLIER", true);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "G_VENDOR_REPORT_SETUP", "SUPPLIER", true);
            deleteDefaultExtRecords(session, defaultSiteCode, businessUnit, "SR_COMMODITY_STATUS_AUDIT", "SUPPLIER_NUMBER", false, "SR_COMM_STATUS_AUDIT_EXT", "SR_COMMODITY_STATUS_AUDIT_PK");
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_COMMODITY_STATUS_AUDIT", "SUPPLIER_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_COMMODITY_STATUS", "SUPPLIER_NUMBER", false);
            deleteDefaultExtRecords(session, defaultSiteCode, businessUnit, "SR_PART_NUMBER_STATUS_AUDIT", "SUPPLIER_NUMBER", false, "SR_PART_NUM_STATUS_AUDIT_EXT", "SR_PART_NUM_STATUS_AUDIT_PK");
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_PART_NUMBER_STATUS_AUDIT", "SUPPLIER_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_PART_NUMBER_STATUS", "SUPPLIER_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_QIC_RANKS", "SUPPLIER_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "SR_QIC_RANKS_AUDIT", "SUPPLIER_NUMBER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "G_DM_VENDOR_REL_HIST", "SUPPLIER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "G_DM_VENDOR_REL", "SUPPLIER", false);
            deleteDefaultRecords(session, defaultSiteCode, businessUnit, "CA_SUPREC_POP_DETAIL", "SUPPLIER", false);
        
            tx.commit();
            response = true;
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage(), e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return response;
    }
    
    /**
     *e.g.
     *DELETE FROM SR_P_CODES WHERE
     *  BUSINESS_UNIT = 'DEM'
     *   AND R_STATUS = 'A'
     *   AND SITE_CODE = DEFAULT_SITE_CODE
     *   AND SUPPLIER_NUMBER IN (SELECT V_NUMBER FROM G_VENDOR_SITES WHERE (BUSINESS_UNIT = 'DEM') AND (SITE_CODE <> DEFAULT_SITE_CODE));
     * 
     */
    private void deleteDefaultRecords(Session session, String defaultSiteCode, String businessUnit, String tableName, String supplierField, boolean activeRecord) {
        String sql = "delete from %s "
                + " where (BUSINESS_UNIT = :businessUnit) "
                + " and (SITE_CODE = :defaultSiteCode) "
                + (activeRecord ? " and (R_STATUS = 'A') " : "")
                + " and %s in (select V_NUMBER from G_VENDOR_SITES where (BUSINESS_UNIT = :businessUnit) and (SITE_CODE <> :defaultSiteCode))"; 
        NativeQuery query = session.createNativeQuery(String.format(sql, tableName, supplierField));
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("defaultSiteCode", defaultSiteCode);
        query.executeUpdate();
    }

    private void deleteDefaultExtRecords(Session session, String defaultSiteCode, String businessUnit,
                                         String mainTableName, String supplierField, boolean activeRecord,
                                         String extTableName, String foreignKeyName
                                         ) {
        StringBuilder foreignKeySb = new StringBuilder();
        foreignKeySb.append("SELECT ").append(foreignKeyName).append(" from ").append(mainTableName)
                .append(" where (BUSINESS_UNIT = :businessUnit) ")
                .append(" and (SITE_CODE = :defaultSiteCode) ")
                .append((activeRecord ? " and (R_STATUS = 'A') " : ""))
                .append(" and ").append(supplierField).append(" in (select V_NUMBER from G_VENDOR_SITES where (BUSINESS_UNIT = :businessUnit) and (SITE_CODE <> :defaultSiteCode))");
        StringBuilder deleteSb = new StringBuilder();
        deleteSb.append("delete from ").append(extTableName)
                .append(" where ").append(foreignKeyName).append(" IN (").append(foreignKeySb.toString()).append(" )");
        NativeQuery query = session.createNativeQuery(deleteSb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("defaultSiteCode", defaultSiteCode);
        query.executeUpdate();
    }
    
    private VendorContactDTO resultToVendorContactDTO(Object[] item) {
        VendorContactDTO dto = new VendorContactDTO();
            
        int i = 0;
        dto.setvNumber((String) item[i++]);
        dto.setSiteCode((String) item[i++]);
        dto.setBusinessUnit((String) item[i++]);
        dto.setUseForReports((String) item[i++]);
        dto.setContact1((String) item[i++]);
        dto.setContact1Email((String) item[i++]);
        dto.setContact1Phone((String) item[i++]);
        dto.setContact2((String) item[i++]);
        dto.setContact2Email((String) item[i++]);
        dto.setContact2Phone((String) item[i++]);
        dto.setvQualFirst((String) item[i++]);
        dto.setvQualLast((String) item[i++]);
        dto.setvQualEmail((String) item[i++]);
        
        return dto;
    }
    
    public VendorContactDTO getVendorContactInfo(String vnum, String siteCode, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getVendorContactInfo(session, vnum, siteCode, buList);
    }
    
    public VendorContactDTO getVendorContactInfo(Session session, String vnum, String siteCode, List<String> buList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT VS.V_NUMBER, \n");
        sql.append("  VS.SITE_CODE, \n");
        sql.append("  VS.BUSINESS_UNIT, \n");
        sql.append("  VS.USE_FOR_REPORTS, \n");
        sql.append("  VS.CONTACT1, \n");
        sql.append("  VS.CONTACT1_EMAIL, \n");
        sql.append("  VS.CONTACT1_PHONE, \n");
        sql.append("  VS.CONTACT2, \n");
        sql.append("  VS.CONTACT2_EMAIL, \n");
        sql.append("  VS.CONTACT2_PHONE, \n");
        sql.append("  RS.V_QUAL_FIRST, \n");
        sql.append("  RS.V_QUAL_LAST, \n");
        sql.append("  RS.V_QUAL_EMAIL \n");
        sql.append("FROM G_VENDOR_SITES VS \n");
        sql.append("LEFT JOIN G_VENDOR_REPORT_SETUP RS ON RS.SUPPLIER = VS.V_NUMBER AND RS.BUSINESS_UNIT = VS.BUSINESS_UNIT AND RS.SITE_CODE = VS.SITE_CODE \n");
        sql.append("WHERE VS.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("AND VS.SITE_CODE = :site \n");
        sql.append("AND VS.V_NUMBER = :sup");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("buList", buList);
        query.setParameter("site", siteCode);
        query.setParameter("sup", vnum);
        
        List<Object[]> resultList = query.list();
        
        VendorContactDTO dto = null;
        if(resultList != null && !resultList.isEmpty()) {
            Object[] item = resultList.get(0);
            
            dto = resultToVendorContactDTO(item);
        }
        
        return dto;
    }
    
    public List<VendorContactDTO> getVendorContactList(String vnum, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getVendorContactList(session, vnum, buList);
    }
    
    public List<VendorContactDTO> getVendorContactList(Session session, String vnum, List<String> buList) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT VS.V_NUMBER, \n");
        sql.append("  VS.SITE_CODE, \n");
        sql.append("  VS.BUSINESS_UNIT, \n");
        sql.append("  VS.USE_FOR_REPORTS, \n");
        sql.append("  VS.CONTACT1, \n");
        sql.append("  VS.CONTACT1_EMAIL, \n");
        sql.append("  VS.CONTACT1_PHONE, \n");
        sql.append("  VS.CONTACT2, \n");
        sql.append("  VS.CONTACT2_EMAIL, \n");
        sql.append("  VS.CONTACT2_PHONE, \n");
        sql.append("  RS.V_QUAL_FIRST, \n");
        sql.append("  RS.V_QUAL_LAST, \n");
        sql.append("  RS.V_QUAL_EMAIL \n");
        sql.append("FROM G_VENDOR_SITES VS \n");
        sql.append("LEFT JOIN G_VENDOR_REPORT_SETUP RS ON RS.SUPPLIER = VS.V_NUMBER AND RS.BUSINESS_UNIT = VS.BUSINESS_UNIT AND RS.SITE_CODE = VS.SITE_CODE \n");
        sql.append("WHERE VS.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("AND VS.V_NUMBER = :sup");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("buList", buList);
        query.setParameter("sup", vnum);
        
        List<Object[]> resultList = query.list();
        
        List<VendorContactDTO> result = new ArrayList<>();
        for (Object[] item : resultList) {
            VendorContactDTO dto = resultToVendorContactDTO(item);
            result.add(dto);
        }
        return result;
    }


    public List<SupplierPartNumberRelDTO> getSupplierPartNumberRelList(String businessUnit, List<String> partNumberList, Long dmsn, boolean isDeletingAssociatedPN){

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT S.SUPPLIER_NUMBER, \n");             // 0
        sql.append("       S.PART_NUMBER, \n");                 // 1
        sql.append("       S.SUPPLIER_STATUS, \n");             // 2
        sql.append("       S.SITE_CODE, \n");                   // 3
        sql.append("       S.HOST_ORGANIZATION, \n");           // 4
        sql.append("       S.BUSINESS_UNIT, \n");               // 5
        sql.append("       S.SR_PART_NUMBER_STATUS_PK, \n");    // 6
        sql.append("       G_ITEM_MASTER.PART_DESC, \n");       // 7
        sql.append("       G_VENDOR.V_NAME \n");     // 8
        sql.append("FROM SR_PART_NUMBER_STATUS S \n");
        sql.append("INNER JOIN G_ITEM_MASTER ON S.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER \n");
        sql.append("     AND S.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT  \n");
        sql.append("INNER JOIN G_VENDOR G_VENDOR ON S.SUPPLIER_NUMBER = G_VENDOR.V_NUMBER \n");
        sql.append("     AND S.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT AND G_VENDOR.R_STATUS = 'A' \n");
        sql.append("INNER JOIN SR_SETUP SS ON SS.SR_CATEGORY = G_VENDOR.SR_CATEGORY AND SS.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT \n");
        sql.append("INNER JOIN SR_VALID_STATUS SVS ON SVS.SUPPLIER_STATUS = S.SUPPLIER_STATUS \n");
        sql.append("     AND SVS.BUSINESS_UNIT = S.BUSINESS_UNIT \n");
        sql.append("WHERE S.BUSINESS_UNIT = :businessUnit  \n");
        sql.append("     AND S.PART_NUMBER in ( :partNumberList )  \n");
        sql.append("     AND SS.INTEGRATE_SM_PART_STATUS_DM = 'T'");
        sql.append("     AND SVS.STATUS_CODE != 'D'  \n");
        sql.append("     AND S.SR_PART_NUMBER_STATUS_PK ");
        if(!isDeletingAssociatedPN) {
            sql.append("NOT ");
        }
        sql.append("IN ( \n");
        sql.append("SELECT SR_PART_NUMBER_STATUS_PK \n");
        sql.append("FROM ( \n");
        sql.append("SELECT S1.SR_PART_NUMBER_STATUS_PK, S1.SUPPLIER_NUMBER, S1.SITE_CODE, S1.BUSINESS_UNIT \n");
        sql.append("FROM SR_PART_NUMBER_STATUS S1 \n");
        sql.append("INNER JOIN SR_VALID_STATUS SVS1 ON SVS1.SUPPLIER_STATUS = S1.SUPPLIER_STATUS \n");
        sql.append("     AND SVS1.BUSINESS_UNIT = S1.BUSINESS_UNIT \n");
        sql.append("WHERE S1.BUSINESS_UNIT = :businessUnit  \n");
        sql.append("     AND S1.PART_NUMBER in ( :partNumberList )  \n");
        sql.append("     AND SVS1.STATUS_CODE != 'D'  \n");
        sql.append(" ) S2 \n");
        sql.append("INNER JOIN G_DM_VENDOR_REL G_DM_VENDOR_REL ON S2.SUPPLIER_NUMBER = G_DM_VENDOR_REL.SUPPLIER \n");
        sql.append("     AND S2.SITE_CODE = G_DM_VENDOR_REL.SITE_CODE  \n");
        sql.append("     AND G_DM_VENDOR_REL.DMSN = :dmsn  \n");
        sql.append("     AND S2.BUSINESS_UNIT = G_DM_VENDOR_REL.BUSINESS_UNIT  \n");
        sql.append("  ) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("dmsn", dmsn);
        query.setParameter("partNumberList", partNumberList);
        List<Object[]> queryResponse = query.list();
        List<SupplierPartNumberRelDTO> response = new ArrayList<>();
        for(Object[] item : queryResponse){
            SupplierPartNumberRelDTO supplierPartNumberRelDTO = new SupplierPartNumberRelDTO();

            supplierPartNumberRelDTO.setSupplierNumber((String)item[0]);
            supplierPartNumberRelDTO.setPartNumber((String)item[1]);
            supplierPartNumberRelDTO.setSupplierStatus((String)item[2]);
            supplierPartNumberRelDTO.setSiteCode((String)item[3]);
            supplierPartNumberRelDTO.setHostOrganization((String)item[4]);
            supplierPartNumberRelDTO.setBusinessUnit((String)item[5]);
            supplierPartNumberRelDTO.setSrPartNumberStatusPk(((BigDecimal)item[6]).longValueExact());
            supplierPartNumberRelDTO.setPartDesc((String)item[7]);
            supplierPartNumberRelDTO.setSupplierName((String)item[8]);
            
            response.add(supplierPartNumberRelDTO);
        }

        return response;
    }
    
}
