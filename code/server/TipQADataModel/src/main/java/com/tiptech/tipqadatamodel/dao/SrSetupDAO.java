// LINT_TAG 7BDDB4B3E889E66A6B630EDA4B104EA964E6FE2507252BDEA5B82C26BE852692
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrBaseScale;
import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.domain.SrSetupHist;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Repository(value = "SrSetupDAO")
@Transactional
public class SrSetupDAO extends BaseDAO{
    
    public List<SrSetup> getActiveCategories(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<SrSetup> srCategories = queryList(SrSetup.class, conditions, session);
        return srCategories;
    }
    
    public List<SrSetup> getActiveCategories(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<SrSetup> srCategories = queryList(SrSetup.class, conditions, session);
        return srCategories;
    }

    public SrSetup getActiveCategory(String categoryName, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getActiveCategory(session, categoryName, businessUnit);
    }
    
    public SrSetup getActiveCategory(Session session, String categoryName, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", categoryName));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        SrSetup srCategories = querySingle(session, SrSetup.class, conditions);
        return srCategories;
    }
    
    /**
     * Overloaded method to get active SR category configuration from a list of business units.
     * This method searches across multiple business units (e.g., parent and child BUs) 
     * and returns the first matching active SR setup record found.
     * Used for cross-business unit scenarios where setup might exist in parent BU but not child BU.
     * 
     * @param categoryName The SR category name to search for
     * @param businessUnitList List of business units to search in (e.g., ["MBU", "CBU"])
     * @return First matching active SrSetup record, or null if none found
     */
    public SrSetup getActiveCategory(String categoryName, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", categoryName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        SrSetup srCategories = querySingle(session, SrSetup.class, conditions);
        return srCategories;
    }
    
    public List<SrSetupHist> getCategoryHistory(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "srCategoryRev"));
        List<SrSetupHist> srCategoryHist = queryList(SrSetupHist.class, conditions, orders, session);
        return srCategoryHist;
    }
    
    public SrSetupHist getMostRecentInactiveCategory(String categoryName, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SrSetupHist> criteriaQuery = builder.createQuery(SrSetupHist.class);
        Subquery<Long> subquery = criteriaQuery.subquery(Long.class);
        Root<SrSetupHist> root = criteriaQuery.from(SrSetupHist.class);
        Root<SrSetupHist> subRoot = subquery.from(SrSetupHist.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(subRoot.get("srCategory"), categoryName));
        predicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subquery.select(builder.max(subRoot.get("srCategoryRev"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("srCategory"), categoryName));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("srCategoryRev"), subquery));

        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SrSetupHist srCategory = session.createQuery(criteriaQuery).uniqueResult();
        return srCategory;
    }
    
    public List<SrDelScale> getRecDeliveryScale(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory));
        List<SrDelScale> recDelScale = queryList(SrDelScale.class, conditions, session);
        return recDelScale;
    }
    
    public List<SrNcScale> getNcScale(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory));
        List<SrNcScale> ncScale = queryList(SrNcScale.class, conditions, session);
        return ncScale;
    }
    
    public List<SrPoScale> getPoScale(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "srPoScaleId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory, "srPoScaleId"));
        List<SrPoScale> poScale = queryList(SrPoScale.class, conditions, session);
        return poScale;
    }
    
    public List<SrBaseScale> getBaseSrScale(EnumTypes.SUPPLIER_PERFORMANCE_SR_SCALE_TYPE srScaleType,
            String srCategory, String businessUnit){

        Class vrClass = null;
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        switch (srScaleType) {
            case RECEIVE:
                vrClass = SrDelScale.class;
                conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
                conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory));
                break;
            case NC:
                vrClass = SrNcScale.class;
                conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
                conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory));
                break;
            case PO :
                vrClass = SrPoScale.class;
                conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "srPoScaleId"));
                conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory, "srPoScaleId"));
                break;
            default:
                break;
        }
        List<SrBaseScale> srScale = queryList(vrClass, conditions, session);
        return srScale;
    }
    
    public List<SrQicWeights> getQicWeights(String srCategory, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "srQicWeightsId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory, "srQicWeightsId"));
        List<SrQicWeights> qciWeights = queryList(SrQicWeights.class, conditions, session);
        return qciWeights;
    }
    
    public Boolean createOrUpdateSrCategory(SrSetup supplierCategory, List<SrDelScale> srDelScale, List<SrPoScale> srPoScale, List<SrNcScale> srNcScale, List<SrQicWeights> srQciWeights){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            SrSetupHist srSetupHist = new SrSetupHist();
            BeanUtils.copyProperties(supplierCategory, srSetupHist, PropertyHelper.getNullPropertyNames(supplierCategory)); 
            
            session.saveOrUpdate(supplierCategory); 
            session.save(srSetupHist);
            
            if(srDelScale != null){
                List<SrDelScale> oldSrDelScale = getRecDeliveryScale(supplierCategory.getSrCategory(), supplierCategory.getBusinessUnit());
                for (SrDelScale scale : oldSrDelScale) {
                        session.delete(scale);
                }
                session.flush();
                for (SrDelScale scale : srDelScale){
                        session.save(scale);
                }
            }
            
            if(srPoScale != null){
                List<SrPoScale> oldSrPoScale = getPoScale(supplierCategory.getSrCategory(), supplierCategory.getBusinessUnit());
                for (SrPoScale scale : oldSrPoScale) {
                    session.delete(scale);
                }
                session.flush();
                for (SrPoScale scale : srPoScale) {
                    session.save(scale);
                }
            }
            
            if(srNcScale != null){
                List<SrNcScale> oldSrNcScale = getNcScale(supplierCategory.getSrCategory(), supplierCategory.getBusinessUnit());
                for (SrNcScale scale : oldSrNcScale) {
                    session.delete(scale);
                }
                session.flush();
                trimObjectProperties(srNcScale);
                for (SrNcScale scale : srNcScale) {
                    session.merge(scale);
                }
            }
            
            if(srQciWeights != null){
                List<SrQicWeights> oldSrQicWeights = getQicWeights(supplierCategory.getSrCategory(), supplierCategory.getBusinessUnit());
                for (SrQicWeights scale : oldSrQicWeights) {
                    session.delete(scale);
                }
                session.flush();
                for (SrQicWeights scale : srQciWeights) {
                    session.save(scale);
                }       
            }
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public Boolean deleteSrCategory(SrSetup supplierCategory){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            SrSetupHist srSetupHist = new SrSetupHist();
            BeanUtils.copyProperties(supplierCategory, srSetupHist, PropertyHelper.getNullPropertyNames(supplierCategory)); 
            session.delete(supplierCategory); 
            session.save(srSetupHist);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }    
    
    /**
     * Purpose is that all current Supplier - Part Number combinations approved for Skip Lot to remain approved and to be added to the Supplier PN Certifications tab
     * @param srCategory
     * @param businessUnit
     */
    public void updatePnCertSrSetup(String srCategory, String businessUnit) throws SQLException {
        Session session = sessionFactory.getCurrentSession();

        String getRiMastersSQL
                = "select distinct "
                + "  M.SUPPLIER, "
                + "  M.PART_NUMBER, "
                + "  M.SITE_CODE "
                + "from RI_MASTER M, "
                + "  G_VENDOR V "
                + "where V.SR_CATEGORY   = :SR_CAT "
                + "and V.BUSINESS_UNIT   = :BU "
                + "and M.USE_AS_SKIP_LOT = 'T' "
                + "and M.SUPPLIER        = V.V_NUMBER "
                + "and M.BUSINESS_UNIT   = V.BUSINESS_UNIT "
                + "and not exists "
                + "  (select 1 "
                + "  from SR_PN_CERT P "
                + "  where P.SUPPLIER_NUMBER = M.SUPPLIER "
                + "  and P.PART_NUMBER       = M.PART_NUMBER "
                + "  and P.SITE_CODE         = M.SITE_CODE "
                + "  and P.BUSINESS_UNIT     = M.BUSINESS_UNIT "
                + "  ) ";
        String insertPNCertSQL
                = "insert "
                + "into SR_PN_CERT "
                + "  ( "
                + "    SUPPLIER_NUMBER, "
                + "    PART_NUMBER, "
                + "    CERTIFICATION_FLAG, "
                + "    LOGIN_ID, "
                + "    CHANGE_DATE, "
                + "    BUSINESS_UNIT, "
                + "    SITE_CODE, "
                + "    PN_CERT_ATTACHMENT_GRP, "
                + "    SKIP_LOT_APPROVED "
                + "  ) values "
                + "  ( "
                + "  :SUPPLIER, "
                + "  :PART_NUMBER, "
                + "  'F', "
                + "  'system', "
                + "  :DATE, "
                + "  :BUSINESS_UNIT, "
                + "  :SITE_CODE, "
                + "  0, "
                + "  'F' "
                + "  )";
        String auditTrailPNCertSQL
                = "insert "
                + "into SR_PN_CERT_AUDIT "
                + "  ( "
                + "    SUPPLIER_NUMBER, "
                + "    PART_NUMBER, "
                + "    CERTIFICATION_FLAG, "
                + "    LOGIN_ID, "
                + "    CHANGE_DATE, "
                + "    BUSINESS_UNIT, "
                + "    SITE_CODE, "
                + "    PN_CERT_ATTACHMENT_GRP, "
                + "    RECORD_STATUS, "
                + "    SKIP_LOT_APPROVED "
                + "  ) values "
                + "  ( "
                + "  :SUPPLIER, "
                + "  :PART_NUMBER, "
                + "  'F', "
                + "  'system', "
                + "  :DATE, "
                + "  :BUSINESS_UNIT, "
                + "  :SITE_CODE, "
                + "  0, "
                + "  'ADDED', "
                + "  'F' "
                + "  )";
        String auditTrailExtensionPNCertSQL
                = "insert into SR_PN_CERT_AUDIT_EXT \n" +
                " (SR_PN_CERT_PK, SR_PN_CERT_AUDIT_PK, SUPPLIER_REVISION)\n" +
                " SELECT \n" +
                " latest_audit.SR_PN_CERT_PK,\n" +
                " latest_audit.SR_PN_CERT_AUDIT_PK,\n" +
                " COALESCE(LATEST_HIST.SUPPLIER_REVISION , 1) SUPPLIER_REVISION\n" +
                " FROM (SELECT MAX(SR_PN_CERT_AUDIT_PK) SR_PN_CERT_AUDIT_PK, main_table.SUPPLIER_NUMBER, main_table.BUSINESS_UNIT, main_table.SR_PN_CERT_PK FROM SR_PN_CERT_AUDIT audit_table\n" +
                " INNER JOIN  SR_PN_CERT main_table ON main_table.SUPPLIER_NUMBER = audit_table.SUPPLIER_NUMBER \n" +
                "          AND main_table.SITE_CODE = audit_table.SITE_CODE \n" +
                "          AND main_table.BUSINESS_UNIT = audit_table.BUSINESS_UNIT\n" +
                "          AND main_table.PART_NUMBER = audit_table.PART_NUMBER \n" +
                "          AND (main_table.MFG_PART_NUMBER = audit_table.MFG_PART_NUMBER OR (main_table.MFG_PART_NUMBER IS NULL AND audit_table.MFG_PART_NUMBER IS NULL)) \n" +
                "          AND (main_table.HOST_ORGANIZATION = audit_table.HOST_ORGANIZATION OR (main_table.HOST_ORGANIZATION IS NULL AND audit_table.HOST_ORGANIZATION IS NULL))\n" +
                "  WHERE main_table.SITE_CODE = :SITE_CODE\n" +
                "  AND main_table.SUPPLIER_NUMBER = :SUPPLIER\n" +
                "  AND main_table.BUSINESS_UNIT = :BUSINESS_UNIT\n" +
                "  AND main_table.PART_NUMBER = :PART_NUMBER\n" +
                "  AND main_table.MFG_PART_NUMBER IS NULL \n" +
                "  AND main_table.HOST_ORGANIZATION IS NULL\n" +
                "  GROUP BY main_table.SUPPLIER_NUMBER, main_table.BUSINESS_UNIT, main_table.SR_PN_CERT_PK) latest_audit \n" +
                " LEFT JOIN SR_PN_CERT_AUDIT_EXT ext ON latest_audit.SR_PN_CERT_AUDIT_PK = ext.SR_PN_CERT_AUDIT_PK\n" +
                " LEFT JOIN (SELECT MAX(G_VENDOR_HIST.SUPPLIER_REVISION) SUPPLIER_REVISION, V_NUMBER, BUSINESS_UNIT\n" +
                "            FROM G_VENDOR_HIST\n" +
                "            GROUP BY V_NUMBER , BUSINESS_UNIT) LATEST_HIST \n" +
                "          ON LATEST_HIST.V_NUMBER = latest_audit.SUPPLIER_NUMBER\n" +
                "          AND LATEST_HIST.BUSINESS_UNIT = latest_audit.BUSINESS_UNIT\n" +
                " WHERE ext.SUPPLIER_REVISION IS NULL";

        Date date = dateUtils.getCurrentUTCDate();

        //First find all RI Master Relationship records related to the supplier in the Supplier Category where there is no matching supplier part number certification record.
        // We just need the record keys, part number, supplier, site code and BU to create new Supplier Part Number Certification records. 
        NativeQuery queryRiMasters = session.createNativeQuery(getRiMastersSQL);
        queryRiMasters.setParameter("SR_CAT", srCategory);
        queryRiMasters.setParameter("BU", businessUnit);
        List<Object[]> riMasters = queryRiMasters.list();
        for (Object[] record : riMasters) {
            String supplier = (String) record[0];
            String partNumber = (String) record[1];
            String siteCode = (String) record[2];

            //With the above list of RI Master relationship records, create new Supplier Part Number certification records
            NativeQuery insertPNCert = session.createNativeQuery(insertPNCertSQL);
            insertPNCert.setParameter("SUPPLIER", supplier);
            insertPNCert.setParameter("PART_NUMBER", partNumber);
            insertPNCert.setParameter("SITE_CODE", siteCode);
            insertPNCert.setParameter("BUSINESS_UNIT", businessUnit);
            insertPNCert.setParameter("DATE", date);
            insertPNCert.executeUpdate();

            //Write an audit trail for each insert
            NativeQuery auditTrailPNCert = session.createNativeQuery(auditTrailPNCertSQL);
            auditTrailPNCert.setParameter("SUPPLIER", supplier);
            auditTrailPNCert.setParameter("PART_NUMBER", partNumber);
            auditTrailPNCert.setParameter("SITE_CODE", siteCode);
            auditTrailPNCert.setParameter("BUSINESS_UNIT", businessUnit);
            auditTrailPNCert.setParameter("DATE", date);
            auditTrailPNCert.executeUpdate();

            //Write an audit trail for each insert
            NativeQuery auditTrailExtensionPNCert = session.createNativeQuery(auditTrailExtensionPNCertSQL);
            auditTrailExtensionPNCert.setParameter("SUPPLIER", supplier);
            auditTrailExtensionPNCert.setParameter("PART_NUMBER", partNumber);
            auditTrailExtensionPNCert.setParameter("SITE_CODE", siteCode);
            auditTrailExtensionPNCert.setParameter("BUSINESS_UNIT", businessUnit);
            auditTrailExtensionPNCert.executeUpdate();
        }
    }
    
    /**
     * Turn on skip lot for all suppliers in a SR Category.
     * This method sets all the skip lot setup data for all suppliers in the supplier category.
     * @param srCategory
     * @param businessUnit
     * @param skipFrequency
     * @param qualLotsRequired
     * @param overrideDays
     */
    public void setSkipLotForCategory(String srCategory, String businessUnit, Long skipFrequency, Long qualLotsRequired, Long overrideDays) throws SQLException {
        Session session = sessionFactory.getCurrentSession();

        String setVendorSQL = "update G_VENDOR_SURVEY set SKIP_LOT_USE_SUPPLIER = 'T' "
                + "where BUSINESS_UNIT = :BU and SUPPLIER in "
                + "(select V_NUMBER from G_VENDOR where SR_CATEGORY = :SR_CAT and BUSINESS_UNIT = :BU)";
        String getAllSkipLotVendorsSQL = getAllUpdatedVendorsSqlBasedOnSkipLot(true);

        String getPNCertRowsSQL
                = "select SR_PN_CERT_PK from SR_PN_CERT"
                + " where SKIP_LOT_APPROVED = 'F' "
                + " and SUPPLIER_NUMBER = :SN and SITE_CODE = :SC and BUSINESS_UNIT = :BU";
        String updatePNCertSQL
                = "update SR_PN_CERT "
                + " set SKIP_LOT_APPROVED = 'T' "
                + " where SR_PN_CERT_PK = :PK";
        String insertPNCertAuditTrailSQL
                = "insert into SR_PN_CERT_AUDIT "
                + " (SUPPLIER_NUMBER, PART_NUMBER, CERTIFICATION_FLAG, LOGIN_ID, CHANGE_DATE, "
                + " BUSINESS_UNIT, SITE_CODE, PN_CERT_MTSN, PN_CERT_ATTACHMENT_GRP, RECORD_STATUS, PN_CERT_REV_CODE, SKIP_LOT_APPROVED, MFG_PART_NUMBER, HOST_ORGANIZATION)"
                + " select SUPPLIER_NUMBER, PART_NUMBER, CERTIFICATION_FLAG, LOGIN_ID, CHANGE_DATE,"
                + " BUSINESS_UNIT, SITE_CODE, PN_CERT_MTSN, PN_CERT_ATTACHMENT_GRP, 'UPDATED', PN_CERT_REV_CODE, SKIP_LOT_APPROVED, MFG_PART_NUMBER, HOST_ORGANIZATION"
                + " from SR_PN_CERT where SR_PN_CERT_PK = :PK";        
        String insertPNCertAuditTrailExtSQL
                = "insert into SR_PN_CERT_AUDIT_EXT \n" +
                " (SR_PN_CERT_PK, SR_PN_CERT_AUDIT_PK, SUPPLIER_REVISION)\n" +
                " SELECT \n" +
                " :PK SR_PN_CERT_PK,\n" +
                " audit_table.SR_PN_CERT_AUDIT_PK,\n" +
                " COALESCE(LATEST_HIST.SUPPLIER_REVISION , 1) SUPPLIER_REVISION\n" +
                " FROM SR_PN_CERT_AUDIT audit_table\n" +
                " LEFT JOIN SR_PN_CERT_AUDIT_EXT ext ON audit_table.SR_PN_CERT_AUDIT_PK = ext.SR_PN_CERT_AUDIT_PK\n" +
                " LEFT JOIN (SELECT MAX(G_VENDOR_HIST.SUPPLIER_REVISION) SUPPLIER_REVISION, V_NUMBER, BUSINESS_UNIT\n" +
                "            FROM G_VENDOR_HIST\n" +
                "            GROUP BY V_NUMBER , BUSINESS_UNIT) LATEST_HIST \n" +
                "          ON LATEST_HIST.V_NUMBER = audit_table.SUPPLIER_NUMBER\n" +
                "          AND LATEST_HIST.BUSINESS_UNIT = audit_table.BUSINESS_UNIT\n" +
                " WHERE audit_table.SR_PN_CERT_AUDIT_PK IN (\n" +
                " SELECT MAX(SR_PN_CERT_AUDIT_PK) FROM SR_PN_CERT_AUDIT  latest_audit_table\n" +
                " LEFT JOIN  SR_PN_CERT main_table ON main_table.SUPPLIER_NUMBER = latest_audit_table.SUPPLIER_NUMBER \n" +
                "          AND main_table.SITE_CODE = latest_audit_table.SITE_CODE \n" +
                "          AND main_table.BUSINESS_UNIT = latest_audit_table.BUSINESS_UNIT\n" +
                "          AND main_table.PART_NUMBER = latest_audit_table.PART_NUMBER \n" +
                "          AND (main_table.MFG_PART_NUMBER = latest_audit_table.MFG_PART_NUMBER OR (main_table.MFG_PART_NUMBER IS NULL AND latest_audit_table.MFG_PART_NUMBER IS NULL)) \n" +
                "          AND (main_table.HOST_ORGANIZATION = latest_audit_table.HOST_ORGANIZATION OR (main_table.HOST_ORGANIZATION IS NULL AND latest_audit_table.HOST_ORGANIZATION IS NULL))\n" +
                "  WHERE main_table.SR_PN_CERT_PK = :PK\n" +
                "  )\n" +
                "  AND ext.SUPPLIER_REVISION IS NULL";

        String getRIMastersSQL
                = "select R.RI_MASTER_PK"
                + "  from RI_MASTER R, G_VENDOR V, SR_PN_CERT P"
                + "  where V.SR_CATEGORY   = :SR_CAT"
                + "  and V.BUSINESS_UNIT   = :BU"
                + "  and P.SUPPLIER_NUMBER = V.V_NUMBER"
                + "  and P.BUSINESS_UNIT   = V.BUSINESS_UNIT"
                + "  and R.BUSINESS_UNIT   = P.BUSINESS_UNIT"
                + "  and R.SUPPLIER        = P.SUPPLIER_NUMBER"
                + "  and R.SITE_CODE       = P.SITE_CODE"
                + "  and R.PART_NUMBER     = P.PART_NUMBER"
                + "  and R.R_STATUS = 'A'"
                + "  and R.USE_AS_SKIP_LOT = 'F'"
                + "  and R.ALLOW_SKIP_LOT_TMPL = 'T'";

        String skipRevIsNull;
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            skipRevIsNull = " NVL(SKIP_REV, 0) ";
        } else {
            skipRevIsNull = " isNull(SKIP_REV, 0) ";
        }
        String updateRIMasterSQL
                = " update RI_MASTER"
                + " set USE_AS_SKIP_LOT = 'T',"
                + " SKIP_REV = " + skipRevIsNull + " + 1,"
                + " SKIP_DATE_MOD = :DATE, SKIP_WHO_MOD = 'system',"
                + " SKIP_FREQUENCY = :FREQ, QUAL_LOTS_REQ = :QL, OVERRIDE_DAYS =:OD"
                + " where RI_MASTER_PK = :PK";
        String insertRiMasterAuditTrailSQL
                = "insert into RI_SKIP_LOT_HIST (PART_NUMBER, PART_REVISION, SUPPLIER, SITE_CODE, "
                + " MANUFACTURER, BUSINESS_UNIT, WHO_MODIFIED, DATE_MODIFIED, REVISION, "
                + " USE_AS_SKIP_LOT, LOTS_SKIPPED, SKIP_FREQUENCY, OVERRIDE_DAYS, "
                + " QUAL_LOTS_REQ, QUAL_LOTS_COMPL, LAST_SKIP_DATE, LAST_SKIP_SN, "
                + " LAST_INSPECTION, ALLOW_SKIP_LOT_TMPL, SKIP_CHNG_REASON) "
                + " SELECT M.PART_NUMBER, M.PART_REVISION, M.SUPPLIER, M.SITE_CODE, M.MANUFACTURER, "
                + " M.BUSINESS_UNIT, M.SKIP_WHO_MOD, M.SKIP_DATE_MOD, M.SKIP_REV, M.USE_AS_SKIP_LOT, "
                + " M.LOTS_SKIPPED, M.SKIP_FREQUENCY, M.OVERRIDE_DAYS, M.QUAL_LOTS_REQ,  M.QUAL_LOTS_COMPL, "
                + " M.LAST_SKIP_DATE, M.LAST_SKIP_SN, M.LAST_INSPECTION, M.ALLOW_SKIP_LOT_TMPL, "
                + " M.SKIP_CHNG_REASON "
                + " from RI_MASTER M where M.RI_MASTER_PK = :PK";

        String insertGvendorSurveyHistSQL = insertVendorSurveyHistSqlString();

        Date date = dateUtils.getCurrentUTCDate();
        
        //First, each supplier in the SR Category shall have their Use in Skip Lot parameter set to True.  
        NativeQuery setVendor = session.createNativeQuery(setVendorSQL);
        setVendor.setParameter("SR_CAT", srCategory);
        setVendor.setParameter("BU", businessUnit);
        setVendor.executeUpdate();
        //There is no audit trail on G_VENDOR_SURVEY.

        //Next, updateRelation PN Certs set Use In Skip Lot to True. To do this start by getting all Vendors that are set for skip lot in the category.
        List<Object[]> allSkipLotVendors = getAllUpdatedVendors(session, getAllSkipLotVendorsSQL, srCategory, businessUnit);
        if(allSkipLotVendors != null && !allSkipLotVendors.isEmpty()) {
            insertVendorSurveyHistBySurveyPks(session, allSkipLotVendors, insertGvendorSurveyHistSQL);
        }

        //Using the vendor list generated above, for each row in that list set all PN in SR_PN_CERT for skip lot where skip lot was false.
        for (Object[] record : allSkipLotVendors) {
            String supplier = (String) record[0];
            String siteCode = (String) record[1];

            NativeQuery getPNCertRows = session.createNativeQuery(getPNCertRowsSQL);
            getPNCertRows.setParameter("SN", supplier);
            getPNCertRows.setParameter("SC", siteCode);
            getPNCertRows.setParameter("BU", businessUnit);
            List<Object> pnCertRows = getPNCertRows.list();

            //Using the list of SN_PN_CERT_PKs from above, for each PK updateRelation the Part Number certification Record.
            for (Object pnCert : pnCertRows) {
                long pnCertPK = ((BigDecimal)pnCert).longValue();

                NativeQuery updatePNCert = session.createNativeQuery(updatePNCertSQL);
                updatePNCert.setParameter("PK", pnCertPK);
                updatePNCert.executeUpdate();

                //Write Audit Trail
                NativeQuery insertPNCertAuditTrail = session.createNativeQuery(insertPNCertAuditTrailSQL);
                insertPNCertAuditTrail.setParameter("PK", pnCertPK);
                insertPNCertAuditTrail.executeUpdate();

                //Write Audit Trail Ext
                NativeQuery insertPNCertAuditTrailExt = session.createNativeQuery(insertPNCertAuditTrailExtSQL);
                insertPNCertAuditTrailExt.setParameter("PK", pnCertPK);
                insertPNCertAuditTrailExt.executeUpdate();
            }
        }
        
        //Next, Copy the SR Category Skip Lot parameters over to each PN in RI_MASTER.  Find all RI Masters related to the Category.
        NativeQuery getRIMasters = session.createNativeQuery(getRIMastersSQL);
        getRIMasters.setParameter("SR_CAT", srCategory);
        getRIMasters.setParameter("BU", businessUnit);
        List<Object> riMasters = getRIMasters.list();

        //Using the RI Master relationship list generated from the previous query, updateRelation each RI Master Relationship found.
        for (Object pkRecord : riMasters) {
            long riMasterPk = ((BigDecimal)pkRecord).longValue();

            NativeQuery updateRIMaster = session.createNativeQuery(updateRIMasterSQL);
            updateRIMaster.setParameter("PK", riMasterPk);
            updateRIMaster.setParameter("DATE", date);
            updateRIMaster.setParameter("FREQ", skipFrequency);
            updateRIMaster.setParameter("QL", qualLotsRequired);
            updateRIMaster.setParameter("OD", overrideDays);
            updateRIMaster.executeUpdate();
            
            NativeQuery insertRiMasterAuditTrail = session.createNativeQuery(insertRiMasterAuditTrailSQL);
            insertRiMasterAuditTrail.setParameter("PK", riMasterPk);
            insertRiMasterAuditTrail.executeUpdate();            
        }
    }
    
    /**
     * reset skip lot setup data for all suppliers in a SR Category.
     * This method resets all the skip lot setup data for all suppliers in the supplier category.
     * @param srCategory
     * @param businessUnit
     * @param skipFrequency
     * @param qualLotsRequired
     * @param overrideDays
     */
    public void resetSkipLotForCategory(String srCategory, String businessUnit, Long skipFrequency, Long qualLotsRequired, Long overrideDays) throws SQLException {
        Session session = sessionFactory.getCurrentSession();

        String setVendorSQL = "update G_VENDOR_SURVEY set SKIP_LOT_USE_SUPPLIER = 'F' "
                + "where BUSINESS_UNIT = :BU and SUPPLIER in "
                + "(select V_NUMBER from G_VENDOR where SR_CATEGORY = :SR_CAT and BUSINESS_UNIT = :BU)";
        String getRIMastersSQL
                = "select M.RI_MASTER_PK "
                + "from RI_MASTER M, G_VENDOR V, SR_PN_CERT P "
                + "where V.SR_CATEGORY     = :SR_CAT "
                + "  and V.BUSINESS_UNIT   = :BU "
                + "  and P.SUPPLIER_NUMBER = V.V_NUMBER "
                + "  and P.BUSINESS_UNIT   = V.BUSINESS_UNIT "
                + "  and M.BUSINESS_UNIT   = P.BUSINESS_UNIT "
                + "  and M.SUPPLIER        = P.SUPPLIER_NUMBER "
                + "  and M.SITE_CODE       = P.SITE_CODE "
                + "  and M.PART_NUMBER     = P.PART_NUMBER "
                + "  and M.USE_AS_SKIP_LOT = 'T' "
                + "  and M.ALLOW_SKIP_LOT_TMPL = 'T' "
                + "  and M.R_STATUS        = 'A' ";
        String skipRevIsNull;
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            skipRevIsNull = " NVL(SKIP_REV, 0) ";
        } else {
            skipRevIsNull = " isNull(SKIP_REV, 0) ";
        }
        String updateRIMasterSQL
                = "update RI_MASTER "
                + "  set USE_AS_SKIP_LOT = 'F', "
                + "  SKIP_REV = " + skipRevIsNull + " + 1, "
                + "  SKIP_DATE_MOD = :DATE, "
                + "  SKIP_WHO_MOD = 'system' "
                + " where RI_MASTER_PK = :PK";
        String insertRiMasterAuditTrailSQL
                = "insert into RI_SKIP_LOT_HIST (PART_NUMBER, PART_REVISION, SUPPLIER, SITE_CODE, "
                + " MANUFACTURER, BUSINESS_UNIT, WHO_MODIFIED, DATE_MODIFIED, REVISION, "
                + " USE_AS_SKIP_LOT, LOTS_SKIPPED, SKIP_FREQUENCY, OVERRIDE_DAYS, "
                + " QUAL_LOTS_REQ, QUAL_LOTS_COMPL, LAST_SKIP_DATE, LAST_SKIP_SN, "
                + " LAST_INSPECTION, ALLOW_SKIP_LOT_TMPL, SKIP_CHNG_REASON) "
                + " SELECT M.PART_NUMBER, M.PART_REVISION, M.SUPPLIER, M.SITE_CODE, M.MANUFACTURER, "
                + " M.BUSINESS_UNIT, M.SKIP_WHO_MOD, M.SKIP_DATE_MOD, M.SKIP_REV, M.USE_AS_SKIP_LOT, "
                + " M.LOTS_SKIPPED, M.SKIP_FREQUENCY, M.OVERRIDE_DAYS, M.QUAL_LOTS_REQ, M.QUAL_LOTS_COMPL, "
                + " M.LAST_SKIP_DATE, M.LAST_SKIP_SN, M.LAST_INSPECTION, M.ALLOW_SKIP_LOT_TMPL, "
                + " M.SKIP_CHNG_REASON "
                + " from RI_MASTER M where M.RI_MASTER_PK = :PK";

        String getAllNotSkipLotVendorsSQL = getAllUpdatedVendorsSqlBasedOnSkipLot(false);
        String insertGvendorSurveyHistSQL = insertVendorSurveyHistSqlString();

        Date date = dateUtils.getCurrentUTCDate();

        //First, each supplier in the Supplier Category shall have their Use in Skip Lot parameter set to False. 
        NativeQuery setVendor = session.createNativeQuery(setVendorSQL);
        setVendor.setParameter("SR_CAT", srCategory);
        setVendor.setParameter("BU", businessUnit);
        setVendor.executeUpdate();

        List<Object[]> getAllNotSkipLotVendors = getAllUpdatedVendors(session, getAllNotSkipLotVendorsSQL, srCategory, businessUnit);
        if(getAllNotSkipLotVendors != null && !getAllNotSkipLotVendors.isEmpty()) {
            insertVendorSurveyHistBySurveyPks(session, getAllNotSkipLotVendors, insertGvendorSurveyHistSQL);
        }

        //Finally, the USE_FOR_SKIPLOT flag in RI_MASTER for each part shall also be set to False.  To do this start by finding all RI Master Relationships that are set for skip lot in the category.
        NativeQuery getRIMasters = session.createNativeQuery(getRIMastersSQL);
        getRIMasters.setParameter("SR_CAT", srCategory);
        getRIMasters.setParameter("BU", businessUnit);
        List<Object> riMasters = getRIMasters.list();

        //Using the RI Master relationship list generated from the previous query, updateRelation each RI Master Relationship found.
        for (Object record : riMasters) {
            long riMasterPk = ((BigDecimal)record).longValue();

            //For each RI Master found updateRelation USE_AS_SKIP_LOT.
            NativeQuery updateRIMaster = session.createNativeQuery(updateRIMasterSQL);
            updateRIMaster.setParameter("PK", riMasterPk);
            updateRIMaster.setParameter("DATE", date);
            updateRIMaster.executeUpdate();

            //Write Audit Trail
            NativeQuery insertRiMasterAuditTrail = session.createNativeQuery(insertRiMasterAuditTrailSQL);
            insertRiMasterAuditTrail.setParameter("PK", riMasterPk);
            insertRiMasterAuditTrail.executeUpdate();
        }
    }

    public String getAllUpdatedVendorsSqlBasedOnSkipLot(boolean setSkip) {
        StringBuilder sb = new StringBuilder();
        sb.append("select G.V_NUMBER, S.SITE_CODE, S.G_VENDOR_SURVEY_PK from G_VENDOR G, G_VENDOR_SURVEY S \n");
        sb.append("where S.SUPPLIER = G.V_NUMBER and S.BUSINESS_UNIT = G.BUSINESS_UNIT \n");
        if (setSkip) {
            sb.append("and S.SKIP_LOT_USE_SUPPLIER = 'T' \n");
        } else {
            sb.append("and S.SKIP_LOT_USE_SUPPLIER = 'F' \n");
        }
        sb.append("and G.SR_CATEGORY = :SR_CAT and G.BUSINESS_UNIT = :BU \n");
        return sb.toString();
    }

    public String insertVendorSurveyHistSqlString() {
        return "INSERT INTO G_VENDOR_SURVEY_HIST (SUPPLIER, SITE_CODE, BUSINESS_UNIT, SURVEY_LAST, SURVEY_NEXT, SURVEY_TYPE, SURVEY_REQ, SURVEY_BY, "
                + "S_FOLLOW_DUE, S_FOLLOW_DONE, APP_CLASS, CERTIFICATION_FLAG, AMSN, PCNT_MAX_WEIGHTED, PCNT_PASSED, SURVEY_MTSN, ATTACHMENT_GRP, "
                + "SKIP_LOT_USE_SUPPLIER, R_STATUS, G_VENDOR_SURVEY_PK, SUPPLIER_REVISION) "
                + "SELECT SUPPLIER, SITE_CODE, gvs.BUSINESS_UNIT, SURVEY_LAST, SURVEY_NEXT, SURVEY_TYPE, SURVEY_REQ, SURVEY_BY, S_FOLLOW_DUE, S_FOLLOW_DONE,"
                + " APP_CLASS, CERTIFICATION_FLAG, AMSN, PCNT_MAX_WEIGHTED, PCNT_PASSED, SURVEY_MTSN, ATTACHMENT_GRP, SKIP_LOT_USE_SUPPLIER, 'A', "
                + "G_VENDOR_SURVEY_PK, COALESCE(LATEST_HIST.SUPPLIER_REVISION, 1) SUPPLIER_REVISION "
                + "FROM G_VENDOR_SURVEY gvs "
                + "LEFT JOIN (SELECT MAX(G_VENDOR_HIST.SUPPLIER_REVISION) SUPPLIER_REVISION, V_NUMBER, BUSINESS_UNIT "
                + "       FROM G_VENDOR_HIST GROUP BY V_NUMBER , BUSINESS_UNIT) LATEST_HIST "
                + "       ON gvs.SUPPLIER = LATEST_HIST.V_NUMBER AND gvs.BUSINESS_UNIT = LATEST_HIST.BUSINESS_UNIT "
                + "WHERE gvs.G_VENDOR_SURVEY_PK IN (:PKs)";
    }

    public List<Object[]> getAllUpdatedVendors(Session session, String getUpdatedVendorsSQL, String srCategory, String businessUnit) {
        NativeQuery getUpdatedVendors = session.createNativeQuery(getUpdatedVendorsSQL);
        getUpdatedVendors.setParameter("SR_CAT", srCategory);
        getUpdatedVendors.setParameter("BU", businessUnit);
        List<Object[]> allUpdatedVendors = getUpdatedVendors.list();
        return allUpdatedVendors;
    }

    public void insertVendorSurveyHistBySurveyPks(Session session, List<Object[]> allUpdatedVendors, String insertGvendorSurveyHistSQL) {
        List<Long> vendorSurveyPks = new ArrayList<>();
        allUpdatedVendors.forEach(item -> {
            Long surveyPk = ((BigDecimal)item[2]).longValue();
            vendorSurveyPks.add(surveyPk);
        });

        NativeQuery insertGvendorSurveyHistQuery = session.createNativeQuery(insertGvendorSurveyHistSQL);
        insertGvendorSurveyHistQuery.setParameterList("PKs", vendorSurveyPks);
        insertGvendorSurveyHistQuery.executeUpdate();
    }

    public <T> List<T> getSrSetupRelData(List<String> srCategoryList, List<String> businessUnitList, Class<T> className, String compositeKey) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "srCategory", srCategoryList, compositeKey));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, compositeKey));
        return queryList(className, conditions, session);
    }

    public Map<String, RecordIdentityInfo> getSrSetupIdentityInfo(List<String> srCategories, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT SR_CATEGORY_REV, SR_CATEGORY, BUSINESS_UNIT, SR_SETUP_PK FROM SR_SETUP WHERE SR_CATEGORY IN :srCategories AND BUSINESS_UNIT IN :businessUnitList");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("srCategories", srCategories);
        query.setParameterList("businessUnitList", businessUnitList);
        query.addScalar("SR_CATEGORY_REV", StandardBasicTypes.LONG);
        query.addScalar("SR_CATEGORY", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.addScalar("SR_SETUP_PK", StandardBasicTypes.LONG);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for (Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L : (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            identityInfo.setPk(element[3] == null ? 0L : (Long)element[3]);
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public Map<String, RecordIdentityInfo> getSrSetupHistIdentityInfo(List<String> srCategories, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(SR_CATEGORY_REV) AS MAXREV, SR_CATEGORY, BUSINESS_UNIT FROM SR_SETUP_HIST WHERE SR_CATEGORY IN :srCategories AND BUSINESS_UNIT IN :businessUnitList GROUP BY SR_CATEGORY, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("SR_CATEGORY", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.setParameterList("srCategories", srCategories);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for (Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L : (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public <T> void deleteSrSetupRelations(List<String> businessUnitList, String srCategory, String typeField, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", srCategory));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
            List<T> relations = queryList(className, conditions, session);
            if (relations != null && !relations.isEmpty()) {
                for (T record: relations) {
                    session.delete(record);
                }
            }
            tx.commit();
        } catch (Exception ex) {
            if (tx != null) {
                tx.rollback();
            }
            ex.printStackTrace();
        } finally {
            session.close();
        }
    }
}
