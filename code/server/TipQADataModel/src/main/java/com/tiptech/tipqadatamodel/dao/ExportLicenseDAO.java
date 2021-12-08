// LINT_TAG 67C10088912648B674054E0FAA6AE876F2A76AD2C67CCFF93CB568849DCF43EA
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
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
//import javax.persistence.criteria.Join;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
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
    
    public List<String> doesExportLicenseRelationExist(String loginId, List<String> businessUnits) {
//
//        Session session = sessionFactory.getCurrentSession();
//        CriteriaBuilder builder = session.getCriteriaBuilder();
//        CriteriaQuery<AcExportLicenseDetail> criteria = builder.createQuery(AcExportLicenseDetail.class);
//        Root<AcExportLicenseDetail> root = criteria.from(AcExportLicenseDetail.class);
//        Join<AcExportLicenseDetail, AcExportLicense> detailToLicenseJoin = root.join("AC_EXPORT_LICENSE");
//        /**
//         * Build Predicate List Begins
//         */
//        final List<Predicate> predicates = new ArrayList<>();
//        predicates.add(builder.equal(root.get("permission"), "T"));
//        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
//
//        predicates.add(builder.equal(detailToLicenseJoin.get("RStatus"), "A"));
//
//        predicates.add(builder.equal(root.get("elsn"), detailToLicenseJoin.get("elsn")));
//        predicates.add(builder.equal(root.get("businessUnit"), detailToLicenseJoin.get("businessUnit")));
//
//        predicates.add(builder.or(
//                builder.and(builder.equal(root.get("recordType"), "L"),
//                        builder.equal(root.get("loginid"), loginId)),
//                builder.and(builder.equal(root.get("recordType"), "C"),
//                        builder.equal(root.get("countryCode"), countryCode)),
//                builder.equal(root.get("partNumber"), partNumber)));
//
//        predicates.add(builder.or(
//                builder.isNull(detailToLicenseJoin.get("isLicenseDeleted")),
//                builder.equal(detailToLicenseJoin.get("isLicenseDeleted"), "F")));
//        predicates.add(builder.or(
//                builder.isNull(detailToLicenseJoin.<Date>get("exportDateValid")),
//                builder.greaterThanOrEqualTo(detailToLicenseJoin.<Date>get("exportDateValid"), utilDAO.getCurrentUTCDate())));
//        /**
//         * Build Predicate List Ends
//         */
//
//        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
//        List<AcExportLicenseDetail> queryResultsList = session.createQuery(criteria).getResultList();
//        isExportLicenseRelationExist = (queryResultsList != null && queryResultsList.size() > 0);

        StringBuilder sql = new StringBuilder(512);
        sql.append(exportLicenseString());  
        sql.append(" AND (AC_EXPORT_LICENSE_DETAIL.RECORD_TYPE = 'L' AND AC_EXPORT_LICENSE_DETAIL.LOGINID = :loginId ) \n");      
        
        
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameter("dateValid", utilDAO.getCurrentUTCDate());
  //      List<String> result = new ArrayList<>();
        List<String> qryResult = query.list();
//        for(Object[] tmp : qryResult) {
//            result.add((String) tmp[0]);
//        }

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

        for(Object[] record : templist){    //QARBON -->AC_EXPORT_LICENSE_DETAIL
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( AcExportLicenseAudit.class );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Restrictions.eq( "elsn", elsn ) );
        cr.addOrder(Order.desc("revision"));
        List<AcExportLicenseAudit> record = cr.list();
        return record;
    }
    
    public AcExportLicense getExportLicenseRecord ( long elsn, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( AcExportLicense.class );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Restrictions.eq( "elsn", elsn ) );
        AcExportLicense record = (AcExportLicense) cr.uniqueResult();
        return record;
    }
    
    public AcExportLicense getExportLicenseRecordByName ( String exportLicense, List<String> businessUnitList ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( AcExportLicense.class );
        cr.add( Restrictions.in( "businessUnit", businessUnitList ) );
        cr.add( Restrictions.eq( "exportLicense", exportLicense ) );
        List<AcExportLicense> list = cr.list();
        AcExportLicense record = null;
        if(list != null && !list.isEmpty()) {
            record = list.get(0);
        }
        return record;
    }
    
    
    
    public List<AcExportLicenseDetail> getExportLicenseRelation( long elsn, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( AcExportLicenseDetail.class );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Restrictions.eq( "elsn", elsn ) );
        List<AcExportLicenseDetail> record = cr.list();
        return record;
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
        SQLQuery query = session.createSQLQuery(exportLicenseQuery);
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( AcExportLicenseAudit.class );
        cr.add( Restrictions.eq( "businessUnit", businessUnit ) );
        cr.add( Restrictions.eq( "elsn", elsn ) );
        cr.add( Restrictions.eq( "revision", revision ) );
        AcExportLicenseAudit record = (AcExportLicenseAudit) cr.uniqueResult();
        return record;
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
}
