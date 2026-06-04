// LINT_TAG 6428623143D3EFBF06685698E7DBDC68BF7E34C8114632239F29F1B1E9B72F6E
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.AcExportLicense;
import com.tiptech.tipqadatamodel.domain.AcExportLicenseAudit;
import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetail;
import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetailAudit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AcExportLicenseDetailDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
//import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository(value = "ExportLicenseDAO")
@Transactional
public class ExportLicenseDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UtilDAO utilDAO;

    public List<String> doesExportLicenseRelationExistForLoginId(String loginId, List<String> countryCodeList,
                                                                 List<String> businessUnits) {

        StringBuilder sql = new StringBuilder(512);
        sql.append(exportLicenseString());
        sql.append(" AND ((AC_EXPORT_LICENSE_DETAIL.RECORD_TYPE = 'L'  \n");
        sql.append("        AND AC_EXPORT_LICENSE_DETAIL.LOGINID = :loginId )\n");
        sql.append("    OR (AC_EXPORT_LICENSE_DETAIL.RECORD_TYPE = 'C'  \n");
        sql.append("        AND AC_EXPORT_LICENSE_DETAIL.COUNTRY_CODE in :countryCodeList )) \n");



        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameterList("countryCodeList", countryCodeList);
        query.setParameter("dateValid", utilDAO.getCurrentUTCDate());
        List<String> qryResult = query.list();

        return qryResult;
    }
    
    public List<AcExportLicenseDetail> getExportLicenses(List<String> exportLicense, List<String> businessUnits) {
        if(!exportLicense.isEmpty()) {
            StringBuilder sql = new StringBuilder(512);
            sql.append(" SELECT AC_EXPORT_LICENSE_DETAIL.* \n");
            sql.append(" FROM AC_EXPORT_LICENSE_DETAIL \n");
            sql.append(" INNER JOIN AC_EXPORT_LICENSE ON (AC_EXPORT_LICENSE_DETAIL.BUSINESS_UNIT = AC_EXPORT_LICENSE.BUSINESS_UNIT AND AC_EXPORT_LICENSE_DETAIL.ELSN = AC_EXPORT_LICENSE.ELSN) \n");
            sql.append(" WHERE AC_EXPORT_LICENSE.BUSINESS_UNIT IN :businessUnitList \n");
            sql.append(" AND AC_EXPORT_LICENSE.R_STATUS = 'A' \n");
            sql.append(" AND AC_EXPORT_LICENSE_DETAIL.PERMISSION = 'T' \n");
            sql.append(" AND AC_EXPORT_LICENSE.IS_LICENSE_DELETED = 'F' \n");
            sql.append(" AND AC_EXPORT_LICENSE.EXPORT_DATE_VALID >= :dateValid \n");   
            sql.append(" AND AC_EXPORT_LICENSE.EXPORT_LICENSE IN (:exportLicense) \n");
            
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.addEntity(AcExportLicenseDetail.class);
            query.setParameterList("businessUnitList", businessUnits);
            query.setParameterList("exportLicense", exportLicense);
            query.setParameter("dateValid", utilDAO.getCurrentUTCDate());
            return query.list();        
        } else {
            return new ArrayList<>();
        }
    }
    
    public boolean doesExportLicenseRelationExist(List<String> exportLicense, List<String> businessUnits, String partNumber, String countryCode) {
        boolean isExportLicenseRelationExist = false;

        StringBuilder sql = new StringBuilder(512);
        sql.append(exportLicenseString());  
        sql.append(" AND AC_EXPORT_LICENSE.EXPORT_LICENSE IN (:exportLicense) \n");
        sql.append(" AND ( (AC_EXPORT_LICENSE_DETAIL.RECORD_TYPE = 'C' AND AC_EXPORT_LICENSE_DETAIL.COUNTRY_CODE = :countryCode ) \n");
        sql.append(" OR (AC_EXPORT_LICENSE_DETAIL.RECORD_TYPE NOT IN ('L','C') AND AC_EXPORT_LICENSE_DETAIL.PART_NUMBER = :partNumber )) \n"); 

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("countryCode", countryCode);
        query.setParameter("partNumber", partNumber);
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameterList("exportLicense", exportLicense);
        query.setParameter("dateValid", utilDAO.getCurrentUTCDate());
        List result = query.list();
        isExportLicenseRelationExist = (result != null && result.size() > 0);
        return isExportLicenseRelationExist;
    }
    
    private StringBuilder exportLicenseString(){
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT AC_EXPORT_LICENSE.EXPORT_LICENSE \n");
        sql.append(" FROM AC_EXPORT_LICENSE \n");
        sql.append(" LEFT JOIN AC_EXPORT_LICENSE_DETAIL ON (AC_EXPORT_LICENSE_DETAIL.BUSINESS_UNIT = AC_EXPORT_LICENSE.BUSINESS_UNIT AND AC_EXPORT_LICENSE_DETAIL.ELSN = AC_EXPORT_LICENSE.ELSN) \n");
        sql.append(" WHERE AC_EXPORT_LICENSE.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append(" AND AC_EXPORT_LICENSE.R_STATUS = 'A' \n");
        sql.append(" AND AC_EXPORT_LICENSE_DETAIL.PERMISSION = 'T' \n");
        sql.append(" AND AC_EXPORT_LICENSE.IS_LICENSE_DELETED = 'F' \n");
        sql.append(" AND AC_EXPORT_LICENSE.EXPORT_DATE_VALID >= :dateValid \n");   
        return sql;
    }
    
    public Boolean getAllowPropAttachments(String loginId, List<String> businessUnits) {
        if (businessUnits == null || loginId == null) {
            return null;//Malformed input.
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select count(*) as recCount ");
        sql.append("from AC_ID_SECGRP_REL rel, AC_SECURITY_GROUP ASG ");
        sql.append("where loginid = :loginId ");
        sql.append("and rel.business_unit = :businessUnit ");
        sql.append("and asg.security_group = rel.security_Group ");
        sql.append("and asg.business_unit in :businessUnits ");
        sql.append("and asg.ALLOW_PROPRIETARY_ATTACHMENTS = 'T'");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnits.get(0));
        query.setParameterList("businessUnits", businessUnits);

        //Execute query and return result:
        long result = ((Number) query.uniqueResult()).longValue();
        return result > 0; 
    }
    
    public List getLoginCountryCodes(String loginId) {
        if (loginId == null){
            return null;//Malformed input.
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery("select COUNTRY_CODE from AC_ID_COUNTRY_CODE_REL where LOGINID = :loginId");
        query.setParameter("loginId", loginId);
        
        List result = query.list();
        return result;        
    }
            
    public GItemMaster getPartProperties(String partNumber, List<String> businessUnits) {
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT PROPRIETARY, COUNTRY_CODE FROM G_ITEM_MASTER ");
        sql.append("where PART_NUMBER = :partNumber and BUSINESS_UNIT in :businessUnits ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("partNumber", partNumber);
        query.setParameterList("businessUnits", businessUnits);

        GItemMaster response = new GItemMaster();
        Object[] o  = (Object[])query.uniqueResult();
        if (o != null) {
            response.setProprietary((String)o[0]);
            response.setCountryCode((String)o[1]);            
        } else {
            response.setProprietary("F");
            response.setCountryCode("");
        }
        response.setPartNumber(partNumber);
        return response;
    }
    
    public GItemMaster getPartProperties(GItemMaster item) {
        GItemMaster response = new GItemMaster();
        if (item != null) {
            response.setProprietary(item.getProprietary());
            response.setCountryCode(item.getCountryCode());            
        } else {
            response.setProprietary("F");
            response.setCountryCode("");
        }
        
        return response;
    }
            
//    public Map<String, ExportLicensePartInfo> getAllPartProperties(List<String> businessUnits) {
//        //Build the query string:
//        StringBuilder sql = new StringBuilder(2048);
//        sql.append("SELECT PROPRIETARY, COUNTRY_CODE, PART_NUMBER FROM G_ITEM_MASTER ");
//        sql.append("where BUSINESS_UNIT in :businessUnits ");
//
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sql.toString());
//        
//        query.setParameterList("businessUnits", businessUnits);
//
//        List<Object[]> objects  = (List<Object[]>)query.list();
//        Map<String, ExportLicensePartInfo> response = new HashMap<>();
//        if (objects != null) {
//            for (Object[] o : objects) {
//                if (o != null) {
//                    ExportLicensePartInfo item = new ExportLicensePartInfo();
//                    item.setProprietary(("T".equals(o[0])));
//                    item.setCountryCode((String) o[1]);
//                    item.setIsCountryCodeRestricted(true);
//                    response.put((String) o[2], item);
//                    System.out.println("part: " + (String)o[2] + " proprietary: " + (String)o[0] + " country code: " + (String)o[1]);
//                }
//            }
//        }
//        
//        session.clear();
//        
//        Cache cache = sessionFactory.getCache();
//        
//        if(cache != null) {
//            cache.evictAllRegions();
//        }
//        
//        return response;
//    }
    
    public List<AcExportLicenseDetail> getLicenseDetails(List<String> businessUnits) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select AD.DETAIL_ELSN, AD.ELSN, AD.REVISION, AD.RECORD_TYPE, AD.PART_NUMBER, AD.PART_TYPE, ");
        sql.append("AD.LOGINID, AD.PERMISSION, AD.COUNTRY_CODE, AD.BUSINESS_UNIT, AD.DATE_MODIFIED, AD.WHO_MODIFIED, AD.AC_EXPORT_LICENSE_DETAIL_PK, ");
        sql.append("AE.EXPORT_DATE_VALID from AC_EXPORT_LICENSE_DETAIL AD, AC_EXPORT_LICENSE AE ");
        sql.append("where AD.BUSINESS_UNIT in :businessUnits ");
        sql.append("and AD.ELSN = AE.ELSN "); 
        sql.append("and AD.BUSINESS_UNIT = AE.BUSINESS_UNIT ");
        sql.append("and AE.R_STATUS = 'A' ");
        sql.append("and AE.EXPORT_DATE_VALID IS NOT NULL ");
        sql.append("ORDER BY AD.ELSN, AD.BUSINESS_UNIT ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnits", businessUnits);

        AcExportLicenseDetail tempObj = null;
        List<Object[]> templist =  query.list();  
        List<AcExportLicenseDetail> acExportLicenseDetail = new ArrayList();
        Date currentDate = dateUtils.getCurrentUTCDate();

        for(Object[] record : templist){
            if(currentDate.before((Date) record[13])){
                tempObj = new AcExportLicenseDetail();
                tempObj.updateObject(record);
                acExportLicenseDetail.add(tempObj);
            }
        }
        
        return acExportLicenseDetail;        
    }
    
    public List<AcExportLicense> getExportLicenseQueryResult(
            List<String> businessUnitList, 
            String exportLicense,
            String exportLicenseDesc,
            String exportAgency,
            String exportDestCountry,
            Date exportDatePreparedFrom,
            Date exportDatePreparedTo,
            Date exportDateValidFrom,
            Date exportDateValidTo,
            String exportType,
            String pmddtcCode,
            String rStatus,
            String exportClassificationUs,
            String exportClassificationUk) {

        List<AcExportLicense> approvalGroupsList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<AcExportLicense> criteria = builder.createQuery(AcExportLicense.class);
            Root<AcExportLicense> root = criteria.from(AcExportLicense.class);

            /** Build Predicate List Begins */
            final List<Predicate> predicates = new ArrayList<>();
            if (!isNullorEmpty(exportLicense)) {
                if (exportLicense.contains("%")) {
                    predicates.add(builder.like(root.<String>get("exportLicense"), exportLicense));
                } else {
                    predicates.add(builder.equal(root.get("exportLicense"), exportLicense));
                }
            }

            if (!isNullorEmpty(exportLicenseDesc)) {
                if (exportLicenseDesc.contains("%")) {
                    predicates.add(builder.like(root.<String>get("exportLicenseDesc"), exportLicenseDesc));
                } else {
                    predicates.add(builder.equal(root.get("exportLicenseDesc"), exportLicenseDesc));
                }
            }
            if (!isNullorEmpty(exportAgency)) {
                if (exportAgency.contains("%")) {
                    predicates.add(builder.like(root.<String>get("exportAgency"), exportAgency));
                } else {
                    predicates.add(builder.equal(root.get("exportAgency"), exportAgency));
                }
            }
            if (!isNullorEmpty(exportDestCountry)) {
                if (exportDestCountry.contains("%")) {
                    predicates.add(builder.like(root.<String>get("exportDestCountry"), exportDestCountry));
                } else {
                    predicates.add(builder.equal(root.get("exportDestCountry"), exportDestCountry));
                }
            }
            
            if (!isNullorEmpty(exportType) && (!"A".equals(exportType))) {  //P, T, I
                predicates.add(builder.equal(root.get("exportType"), exportType));
            }
            
            if (!isNullorEmpty(pmddtcCode)) {
                if (pmddtcCode.contains("%")) {
                    predicates.add(builder.like(root.<String>get("pmddtcCode"), pmddtcCode));
                } else {
                    predicates.add(builder.equal(root.get("pmddtcCode"), pmddtcCode));
                }
            }
            if (!isNullorEmpty(rStatus)) {
                predicates.add(builder.equal(root.get("RStatus"), rStatus));
            }
            
            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
            }
            if(exportDatePreparedFrom != null) {
                predicates.add(builder.greaterThanOrEqualTo(root.<Date>get("exportDatePrepared"), exportDatePreparedFrom));
            }
            
            if(exportDatePreparedTo != null){
                predicates.add(builder.lessThanOrEqualTo(root.<Date>get("exportDatePrepared"), exportDatePreparedTo));
            }
            
            if(exportDateValidFrom != null) {
                predicates.add(builder.greaterThanOrEqualTo(root.<Date>get("exportDateValid"), exportDateValidFrom));
                
            }
            if(exportDateValidTo != null){
                predicates.add(builder.lessThanOrEqualTo(root.<Date>get("exportDateValid"), exportDateValidTo));
            }
            if (!isNullorEmpty(exportClassificationUs)) {
                if (exportClassificationUs.contains("%")) {
                    predicates.add(builder.like(root.<String>get("exportClassificationUs"), exportClassificationUs.toUpperCase()));
                } else {
                    predicates.add(builder.equal(root.get("exportClassificationUs"), exportClassificationUs.toUpperCase()));
                }
            }
            if (!isNullorEmpty(exportClassificationUk)) {
                if (exportClassificationUk.contains("%")) {
                    predicates.add(builder.like(root.<String>get("exportClassificationUk"), exportClassificationUk.toUpperCase()));
                } else {
                    predicates.add(builder.equal(root.get("exportClassificationUk"), exportClassificationUk.toUpperCase()));
                }
            }
            /** Build Predicate List Ends */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            approvalGroupsList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return approvalGroupsList;
    }
    
    public List<AcExportLicenseAudit> getExportLicenseAuditTrailList( long elsn, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "elsn", elsn));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        return queryList(AcExportLicenseAudit.class, conditions, orders);
    }
    
    public AcExportLicense getExportLicenseRecord ( long elsn, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "elsn", elsn));

        return querySingle(AcExportLicense.class, conditions);
    }
    
    public List<AcExportLicenseDetail> getExportLicenseRelation( long elsn, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "elsn", elsn));

        return queryList(AcExportLicenseDetail.class, conditions);
    }
    
    private String getExportLicenseRelationQuery(String tableName, boolean useHistory) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT EL.DETAIL_ELSN, \n" +
            "		EL.ELSN, \n" +
            "		EL.REVISION, \n" +
            "		EL.RECORD_TYPE, \n" +
            "		EL.PART_NUMBER, \n" +
            "		EL.PART_TYPE,\n" +
            "		EL.LOGINID, \n" +
            "		EL.PERMISSION, \n" +
            "		EL.COUNTRY_CODE, \n" +
            "		EL.BUSINESS_UNIT,\n" +
            "		EL.DATE_MODIFIED, \n" +
            "		EL.WHO_MODIFIED, \n" +
            "		EL.AC_EXPORT_LICENSE_DETAIL_PK, \n" +
            "		IM.PART_DESC,\n" +
            "		CD.COUNTRY_NAME,\n" +
            "		ACID.FIRSTNAME,\n" +
            "		ACID.LASTNAME \n" +
            "		from \n" +
            tableName +" EL\n" +
            "	LEFT JOIN\n" +
            "	G_ITEM_MASTER IM ON\n" +
            "		IM.PART_NUMBER = EL.PART_NUMBER AND IM.BUSINESS_UNIT IN (:businessUnitList)\n" +
            "	LEFT JOIN\n" +
            "	G_COUNTRY_CODE CD ON\n" +
            "		CD.COUNTRY_CODE = EL.COUNTRY_CODE\n" +
            "	LEFT JOIN\n" +
            "	AC_IDS ACID ON\n" +
            "		ACID.LOGINID = EL.LOGINID\n" +
            "	WHERE EL.BUSINESS_UNIT = :businessUnit\n" +
            "	AND EL.ELSN = :elsn\n");
        if(useHistory) {
            sb.append(" AND EL.REVISION = :revision ");
        }
                
        return sb.toString();
    }
    public List<AcExportLicenseDetailDTO> getExportLicenseRelation( long elsn, long revision, String businessUnit , List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        boolean useHistory;
        String tableName = null;
        if(revision != 0) {
            useHistory = true;
            tableName = "AC_EXPORT_LICENSE_DETAIL_AUDIT";
        } else {
            useHistory = false;
            tableName = "AC_EXPORT_LICENSE_DETAIL";
        }
        String exportLicenseQuery = this.getExportLicenseRelationQuery(tableName, useHistory);
        NativeQuery query = session.createNativeQuery(exportLicenseQuery);
        query.setParameter("elsn", elsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(useHistory) {
            query.setParameter("revision", revision);
        }
        List<Object[]> results = query.list();
        List<AcExportLicenseDetailDTO> response = new ArrayList<>();
        for (Object item[] : results) {
            AcExportLicenseDetailDTO record = new AcExportLicenseDetailDTO(item);
            response.add(record);
        }
        return response;
    }
    
    public AcExportLicenseAudit getExportLicenseAuditRecord ( long elsn, long revision, String businessUnit ) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "elsn", elsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));

        return querySingle(AcExportLicenseAudit.class, conditions);
    }
    
    public boolean saveExportLicense(AcExportLicense exportLicense, Session session) {
        if(exportLicense.getElsn() == 0) {
            ZNextId nextId = getNext("AC_EXPORT_LICENSE", exportLicense.getBusinessUnit(), "ELSN");
            exportLicense.setElsn(nextId.getNextId());
        }
        session.saveOrUpdate(exportLicense);
        AcExportLicenseAudit exportLicenseHist = new AcExportLicenseAudit();
        BeanUtils.copyProperties(exportLicense, exportLicenseHist);
        session.save(exportLicenseHist);
        return true;
    }
    
    public boolean saveExportLicenseDetail(AcExportLicenseDetail exportLicenseRelation, Session session) {
        if(exportLicenseRelation.getDetailElsn() == 0) {
            ZNextId nextId = getNext("AC_EXPORT_LICENSE_DETAIL", exportLicenseRelation.getBusinessUnit(), "DETAIL_ELSN");
            exportLicenseRelation.setDetailElsn(nextId.getNextId());
        }
        session.saveOrUpdate(exportLicenseRelation);
        AcExportLicenseDetailAudit exportLicenseDetailHist = new AcExportLicenseDetailAudit();
        BeanUtils.copyProperties(exportLicenseRelation, exportLicenseDetailHist);
        session.save(exportLicenseDetailHist);
        return true;
    }
    
    public List<AcExportLicense> getAspectLoggingExportLicense(List<String> businessUnits, String partNumber) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select ACL.EXPORT_LICENSE, ACL.EXPORT_DATE_VALID, ACL.EXPORT_CLASSIFICATION_US, ACL.EXPORT_CLASSIFICATION_UK ");
        sql.append(" from AC_EXPORT_LICENSE ACL, AC_EXPORT_LICENSE_DETAIL ACLD ");
        sql.append("where ACL.BUSINESS_UNIT in :businessUnits ");
        sql.append("and ACL.ELSN = ACLD.ELSN "); 
        sql.append("and ACL.BUSINESS_UNIT = ACLD.BUSINESS_UNIT ");
        sql.append("and ACL.R_STATUS = 'A' ");
        sql.append("and ACL.EXPORT_DATE_VALID IS NOT NULL ");
        sql.append("and ACLD.PART_NUMBER = :partNumber ");
        sql.append("ORDER BY ACL.EXPORT_DATE_VALID ASC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnits", businessUnits);
        query.setParameter("partNumber", partNumber);

        AcExportLicense tempObj = null;
        List<Object[]> templist =  query.list();  
        List<AcExportLicense> acExportLicenseList = new ArrayList();
        Date currentDate = dateUtils.getCurrentUTCDate();

        for(Object[] record : templist){
            if(currentDate.before((Date) record[1])){
                tempObj = new AcExportLicense();
                tempObj.setExportLicense((String) record[0]);
                tempObj.setExportDateValid((Date) record[1]);
                tempObj.setExportClassificationUs((String) record[2]);
                tempObj.setExportClassificationUk((String) record[3]);
                acExportLicenseList.add(tempObj);
            }
        }
        
        return acExportLicenseList;        
    }
    public String filterExportUnrestrictedQueryString(String lockString, String itemMasterAlias, String exportControlActiveCteName,
                                                      String securityGroupInfoCteName, String countryCodesByLoginIdCteName,
                                                      String exportLicensesCteName) {
        return filterExportUnrestrictedQueryString( lockString,  itemMasterAlias,  exportControlActiveCteName,
                 securityGroupInfoCteName,  countryCodesByLoginIdCteName, exportLicensesCteName, false);
    }

    public String filterExportUnrestrictedQueryString(String lockString, String itemMasterAlias, String exportControlActiveCteName,
                                                      String securityGroupInfoCteName, String countryCodesByLoginIdCteName,
                                                      String exportLicensesCteName, boolean isFromItemMasterFindForm) {
        // apply export control and proprietary logic
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" (\n" +
                "    -- If export control is inactive or null, check proprietary status\n" +
                "    CASE \n" +
                "        WHEN NOT EXISTS (SELECT 1 FROM " + exportControlActiveCteName + ") THEN \n" +
                "            CASE \n" +
                "                -- Check proprietary status\n" +
                "                WHEN "+ itemMasterAlias +".PROPRIETARY = 'T' THEN\n" +
                "                    -- Check if user is allowed to view proprietary attachments\n" +
                "                    CASE \n" +
                "                        WHEN EXISTS (\n" +
                "                            SELECT 1 \n" +
                "                            FROM " + securityGroupInfoCteName + " " + lockString + " \n" +
                "                            WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 1\n" +
                "                        ) THEN 0 -- Not restricted if allowed\n" +
                "                        ELSE 1 -- Restricted if not allowed\n" +
                "                    END\n" +
                "                ELSE 0 -- Not restricted if not proprietary\n" +
                "            END\n" +
                "        ELSE 0 -- If export control is active, no restriction applied in this part\n" +
                "    END = 0 -- Only allow if part is not restricted\n" +
                ")\n" +
                "    AND (\n" +
                "        CASE\n" +
                "            -- Check if export control is active\n" +
                "            WHEN ECA.ACTIVATE_EXPORT_CONTROL = 1 THEN\n" +
                "                CASE\n" +
                "                    -- Item Master has Country Code\n");
        if (isFromItemMasterFindForm) {
            sql.append(    "                    WHEN ("+ itemMasterAlias +".COUNTRY_CODE IS NOT NULL AND "+ itemMasterAlias +".COUNTRY_CODE != '') THEN\n");
        } else {
            sql.append(    "                    WHEN "+ itemMasterAlias +".HAS_COUNTRY_CODE = 1 THEN\n");
        }
        sql.append( "                        CASE\n" +
                "\t                        \n" +
                "                            -- Login ID / Country Match\n" +
                "\t                               WHEN "+ itemMasterAlias +".COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM " + countryCodesByLoginIdCteName + " " + lockString + ") THEN\n" +
                "\t\t                                CASE\n" +
                "\t\t\t                                \n" +
                "\t\t\t                             --Item Master is Proprietary    \n" +
                "\t\t                                 WHEN "+ itemMasterAlias +".PROPRIETARY ='T' THEN\n" +
                "                        \t\t\t\t\tCASE\n" +
                "\t\t                                    -- Export License Relation exists\n" +
                "\t\t\t\t                                    WHEN EXISTS (\n" +
                "\t\t\t\t                                        SELECT 1 \n" +
                "\t\t\t\t                                        FROM " + exportLicensesCteName + " EL " + lockString + "\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = :loginId OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM " + countryCodesByLoginIdCteName + " " + lockString + "))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = "+ itemMasterAlias +".COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = "+ itemMasterAlias +".PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                                    ELSE 0 -- Do Not Show Part\n" +
                "\t\t\t\t                                \tEND\n" +
                "\t\t\t\t                             ELSE 1 -- Show Part\n" +
                "\t\t\t\t                             END\n" +
                "\t\t                            -- Login ID / Country Do Not Match, Do Not Show Part\n" +
                "\t\t                             ELSE \n" +
                "\t\t                             \tCASE \n" +
                "\t\t                             \t\t WHEN "+ itemMasterAlias +".PROPRIETARY <> 'T' THEN 1 -- PER=F always passes (JMW-0002.01) [Bug 2705704]\n" +
                "\t\t                             \t\t WHEN EXISTS (\n" +
                "\t\t\t\t                                         SELECT 1 \n" +
                "\t\t\t\t                                        FROM " + exportLicensesCteName + " EL " + lockString + "\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = :loginId OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM " + countryCodesByLoginIdCteName + " " + lockString + "))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = "+ itemMasterAlias +".COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = "+ itemMasterAlias +".PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )\n" +
                "\t\t\t\t                                    ) THEN 1 -- Show Part\n" +
                "\t\t\t\t                              ELSE 0 -- Do Not Show Part\n" +
                "\t\t                             \tEND\t\n" +
                "\t\t                          END\n" +
                "                    -- Item Master does not have Country Code\n" +
                "                    ELSE\n" +
                "                        CASE\n" +
                "                            -- Item Master Proprietary / Restricted = On\n" +
                "                            WHEN "+ itemMasterAlias +".PROPRIETARY = 'T' THEN\n" +
                "                                CASE\n" +
                "                                    -- Security Group Proprietary On\n" +
                "                                    WHEN EXISTS (  SELECT 1 \n" +
                "\t\t\t\t                                        FROM " + exportLicensesCteName + " EL " + lockString + "\n" +
                "\t\t\t\t                                        WHERE ((EL.LOGINID = :loginId OR EL.COUNTRY_CODE IN (SELECT COUNTRY_CODE FROM " + countryCodesByLoginIdCteName + " " + lockString + "))\n" +
                "\t\t\t\t                                        AND ((EL.RECORD_TYPE = 'C' AND EL.COUNTRY_CODE = "+ itemMasterAlias +".COUNTRY_CODE) OR (EL.RECORD_TYPE NOT IN ('L','C') AND EL.PART_NUMBER = "+ itemMasterAlias +".PART_NUMBER))\n" +
                "\t\t\t\t                                        AND EL.PERMISSION = 'T'\n" +
                "\t\t\t\t                                        )) THEN 1 -- Show Part\n" +
                "                                    ELSE 0 -- Do Not Show Part\n" +
                "                                END\n" +
                "                            ELSE 1 -- Show Part\n" +
                "                        END\n" +
                "                END\n" +
                "            -- Export control is not active\n" +
                "            ELSE\n" +
                "                CASE\n" +
                "                    -- Item Master Proprietary / Restricted = On\n" +
                "                    WHEN "+ itemMasterAlias +".PROPRIETARY = 'T' THEN\n" +
                "                        CASE\n" +
                "                            -- Security Group Proprietary On\n" +
                "                            WHEN EXISTS (SELECT 1 FROM " + securityGroupInfoCteName + " " + lockString + " WHERE ALLOW_PROPRIETARY_ATTACHMENTS = 1) THEN 1 -- Show Part\n" +
                "                            ELSE 0 -- Do Not Show Part\n" +
                "                        END\n" +
                "                    ELSE 1 -- Show Part\n" +
                "                END\n" +
                "        END\n" +
                "    ) = 1 -- Only show rows where the part is not restricted\n" +
                ")");

        return sql.toString();
    }
}
