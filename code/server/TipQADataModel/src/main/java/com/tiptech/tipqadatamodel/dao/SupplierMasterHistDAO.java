// LINT_TAG 8160D99F09DEE98E0ACA9720D967462BE4DE6D190F51952D4F93791C934CDDA0
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorHist;
import com.tiptech.tipqadatamodel.dto.SmPartStatusHistory;
import com.tiptech.tipqadatamodel.dto.SmProcessCapabilityHistory;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
import java.util.List;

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
        StringBuilder sb = new StringBuilder();
        sb.append(" (")
                .append(String.format("SELECT MAX(%s) FROM %s \n", histTableIdentityColumn, tableName))
                .append(String.format("WHERE %s = %s\n", supplier.getLeft(), supplier.getRight()))
                .append(String.format("AND %s = %s\n", siteCode.getLeft(), siteCode.getRight()))
                .append(String.format("AND %s = %s\n", businessUnit.getLeft(), businessUnit.getRight()))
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
        sql.append("SR_P_CODES_HIST.ORIG_BUSINESS_UNIT \n");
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
            capability.setProcessCode((String) process[i++]);
            capability.setProcessDescription((String) process[i++]);
            capability.setSupplierNumber((String) process[i++]);
            capability.setAddDate((Date) process[i++]);
            capability.setStatus((String) process[i++]);
            capability.setStatusDescription((String) process[i++]);
            capability.setLoginId((String) process[i++]);
            capability.setRStatus((String) process[i++]);
            capability.setBusinessUnit((String) process[i++]);
            capability.setSiteCode((String) process[i++]);
            capability.setProcessMtsn((process[i] != null) ? ((BigDecimal) process[i]).longValueExact() : 0L);
            i++;
            capability.setAttachmentGrp(((BigDecimal) process[i++]).longValueExact());
            capability.setOrigBusinessUnit((String) process[i++]);
            processCapability.add(capability);
        }
        return processCapability;
    }

    public List<SmPartStatusHistory> getPartStatusHistory(String supplierNumber, String siteCode, long supplierRevision, String businessUnit){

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
        query.setParameter("UPDATE_TYPE", EnumTypes.SR_PART_STAT_RECORD_STATUS.DELETED.getValue());
        List<Object[]> queryResponse = query.list();
        List<SmPartStatusHistory> response = new ArrayList();
        for(Object item[] : queryResponse){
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
            partStatus.setSrPartNumberStatusPk(item[12] == null ? 0L : (((BigDecimal)item[12]).longValueExact()));
            partStatus.setPartDesc(StringHelper.getStringValueFromQueryResult(item[13]));
            partStatus.setCommRefNum(StringHelper.getStringValueFromQueryResult(item[14]));
            partStatus.setUsesSubTierSuppliers(StringHelper.getStringValueFromQueryResult(item[15]));
            partStatus.setUpdateType(StringHelper.getStringValueFromQueryResult(item[16]));
            partStatus.setSrPartNumStatusAuditPk(((BigDecimal)item[17]).longValueExact());
            partStatus.setSupplierRevision(item[18] == null ? 0L : (((BigDecimal)item[18]).longValueExact()));
            response.add(partStatus);
        }

        return response;
    }
}
