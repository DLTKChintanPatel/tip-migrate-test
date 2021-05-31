// LINT_TAG 9A8232E641E901A6E16F61400E6643D838EF30B76B6CE1913DFCBA0971DCA033
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorHist;
import com.tiptech.tipqadatamodel.dto.SmProcessCapabilityHistory;
import com.tiptech.tipqadatamodel.util.Pair;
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
}
