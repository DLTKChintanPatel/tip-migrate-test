// LINT_TAG A878B1E0800AC4E508B6AA18195AD7D4D35A28F1B56EF9319EBA6DBD9F4A43C6
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.RiCriteriaUsageDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Order;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Repository(value = "RiCriteriaDAO")
@Transactional
public class RiCriteriaDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(RiCriteriaDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private DateUtils dateUtils;
    
    public RiCriteria getRiCriteria(long critSn, long critRev, List<String> busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.in(root.get("businessUnit")).value(busUnit),
                builder.equal(root.get("critSn"), critSn),
                builder.equal(root.get("critRev"), critRev)
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        
        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }
    
    public RiCriteria getRiSpecCriteria(String critCode, String busUnit, long riCriteriaPk) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("critCode"), critCode),
                builder.equal(root.get("RStatus"), "A"),
                builder.equal(root.get("riCriteriaPk"), riCriteriaPk)
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        
        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }

    public  RiCriteria getRiSpecCriteriaByRequest(RiCriteria requestData) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(requestData.getBusinessUnit()));
        predicates.add(builder.in(root.get("RStatus")).value("A"));

        if(!StringHelper.isNullorEmpty(requestData.getCritCode())){
            predicates.add(builder.equal(root.get("critCode"), requestData.getCritCode()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getPartNumber())){
            predicates.add(builder.equal(root.get("partNumber"), requestData.getPartNumber()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getPartRevision())){
            predicates.add(builder.equal(root.get("partRevision"), requestData.getPartRevision()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getSupplier())){
            predicates.add(builder.equal(root.get("supplier"), requestData.getSupplier()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getSiteCode())){
            predicates.add(builder.equal(root.get("siteCode"), requestData.getSiteCode()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getManufacturer())){
            predicates.add(builder.equal(root.get("manufacturer"), requestData.getManufacturer()));
        }

        if(requestData.getPoLine() != null){
            predicates.add(builder.equal(root.get("poLine"), requestData.getPoLine()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getPoNumber())){
            predicates.add(builder.equal(root.get("poNumber"), requestData.getPoNumber()));
        }

        if(!StringHelper.isNullorEmpty(requestData.getCustomerNumber())){
            predicates.add(builder.equal(root.get("customerNumber"), requestData.getCustomerNumber()));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();

        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }
    
    public RiCriteria getRiSpecCriteria(String critCode, String busUnit, long riCriteriaPk, String RStatus) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("critCode"), critCode),
                builder.equal(root.get("RStatus"), RStatus),
                builder.equal(root.get("riCriteriaPk"), riCriteriaPk)
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        
        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }

    // TODO this is NativeSQL version, need to get CriteriaBuilder approach to work, see following commented out method
    public List<RiCriteria> getRiSpecificCriteriaList(String critCode, Date revisedDateFrom, Date revisedDateTo, String partNumber, String partRevision, String supplier, String siteCode, String manufacturer, String poNumber, Long poLine, String customer, String rStatus,
                                                      String revisedBy, String skillLevel, String accountability, List<String> businessUnitList, String machineDataDeviceId){
        List<RiCriteria> responseList = null;
        try {
            Session session = sessionFactory.getCurrentSession();

            StringBuilder sql = new StringBuilder(2048);

            sql.append("SELECT RIC.* \n");
            sql.append("FROM RI_CRITERIA RIC \n");
            sql.append("WHERE RIC.CRIT_REV = (SELECT MAX(RICIN.CRIT_REV) FROM RI_CRITERIA RICIN WHERE RICIN.CRIT_SN = RIC.CRIT_SN AND RICIN.BUSINESS_UNIT = RIC.BUSINESS_UNIT) \n");

            if (!isNullorEmpty(critCode)) {
                if (critCode.contains("%") || critCode.contains("_")) {
                    sql.append("AND RIC.CRIT_CODE LIKE :critCode \n");
                } else {
                    sql.append("AND RIC.CRIT_CODE = :critCode \n");
                }
            }

            if (!isNullorEmpty(partNumber)) {
                if (partNumber.contains("%") || partNumber.contains("_")) {
                    sql.append("AND RIC.PART_NUMBER LIKE :partNumber \n");
                } else {
                    sql.append("AND RIC.PART_NUMBER = :partNumber \n");
                }
            }

            if (!isNullorEmpty(machineDataDeviceId)) {
                if (machineDataDeviceId.contains("%") || machineDataDeviceId.contains("_")) {
                    sql.append("AND RIC.MACHINE_DATA_DEVIDE_ID LIKE :machineDataDeviceId \n");
                } else {
                    sql.append("AND RIC.MACHINE_DATA_DEVIDE_ID = :machineDataDeviceId \n");
                }
            }

            if (!isNullorEmpty(partRevision)) {
                if (partRevision.contains("%") || partRevision.contains("_")) {
                    sql.append("AND RIC.PART_REVISION LIKE :partRevision \n");
                } else {
                    sql.append("AND RIC.PART_REVISION = :partRevision \n");
                }
            }

            if (!isNullorEmpty(supplier)) {
                if (supplier.contains("%") || supplier.contains("_")) {
                    sql.append("AND RIC.SUPPLIER LIKE :supplier \n");
                } else {
                    sql.append("AND RIC.SUPPLIER = :supplier \n");
                }
            }

            if (!isNullorEmpty(siteCode)) {
                if (siteCode.contains("%") || siteCode.contains("_")) {
                    sql.append("AND RIC.SITE_CODE LIKE :siteCode \n");
                } else {
                    sql.append("AND RIC.SITE_CODE = :siteCode \n");
                }
            }

            if (!isNullorEmpty(manufacturer)) {
                if (manufacturer.contains("%") || manufacturer.contains("_")) {
                    sql.append("AND RIC.MANUFACTURER LIKE :manufacturer \n");
                } else {
                    sql.append("AND RIC.MANUFACTURER = :manufacturer \n");
                }
            }

            if (!isNullorEmpty(poNumber)) {
                if (poNumber.contains("%") || poNumber.contains("_")) {
                    sql.append("AND RIC.PO_NUMBER LIKE :poNumber \n");
                } else {
                    sql.append("AND RIC.PO_NUMBER = :poNumber \n");
                }
            }

            if (!isNull(poLine)) {
                sql.append("AND RIC.PO_LINE = :poLine \n");
            }


            if (!isNullorEmpty(revisedBy)) {
                if (revisedBy.contains("%") || revisedBy.contains("_")) {
                    sql.append("AND RIC.WHO_MODIFIED LIKE :revisedBy \n");
                } else {
                    sql.append("AND RIC.WHO_MODIFIED = :revisedBy \n");
                }
            }

            if (!isNullorEmpty(skillLevel)) {
                if (skillLevel.contains("%") || skillLevel.contains("_")) {
                    sql.append("AND RIC.SKILL_LEVEL LIKE :skillLevel \n");
                } else {
                    sql.append("AND RIC.SKILL_LEVEL = :skillLevel \n");
                }
            }

            if (!isNullorEmpty(customer)) {
                if (customer.contains("%") || customer.contains("_")) {
                    sql.append("AND RIC.CUSTOMER_NUMBER LIKE :customer \n");
                } else {
                    sql.append("AND RIC.CUSTOMER_NUMBER = :customer \n");
                }
            }

            if (!isNullorEmpty(rStatus)) {
                sql.append("AND RIC.R_STATUS = :rStatus \n");
            }

            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                sql.append("AND RIC.BUSINESS_UNIT IN ( :businessUnitList ) \n");
            }

            if(!isNullorEmpty((accountability))) {
                sql.append("AND RIC.ACCOUNTABILITY = :accountability \n");
            }

            if(revisedDateFrom != null) {
                sql.append("AND RIC.CRIT_DATE >= :revisedDateFrom \n");
            }

            if(revisedDateTo != null){
                sql.append("AND RIC.CRIT_DATE < :revisedDateTo \n");
            }

            sql.append("AND RIC.CRIT_CODE <> 'DFLT' \n");
            logger.debug(sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.addEntity(RiCriteria.class);

            //Add parameters in:
            if (!isNullorEmpty(critCode)) {
                query.setParameter("critCode", critCode);
            }
            if (!isNullorEmpty(partNumber)) {
                query.setParameter("partNumber", partNumber);
            }
            if (!isNullorEmpty(machineDataDeviceId)) {
                query.setParameter("machineDataDeviceId", machineDataDeviceId);
            }
            if (!isNullorEmpty(partRevision)) {
                query.setParameter("partRevision", partRevision);
            }
            if (!isNullorEmpty(supplier)) {
                query.setParameter("supplier", supplier);
            }
            if (!isNullorEmpty(siteCode)) {
                query.setParameter("siteCode", siteCode);
            }
            if (!isNullorEmpty(manufacturer)) {
                query.setParameter("manufacturer", manufacturer);
            }
            if (!isNullorEmpty(poNumber)) {
                query.setParameter("poNumber", poNumber);
            }
            if (!isNull(poLine)) {
                query.setParameter("poLine", poLine);
            }
            if (!isNullorEmpty(revisedBy)) {
                query.setParameter("revisedBy", revisedBy);
            }
            if (!isNullorEmpty(skillLevel)) {
                query.setParameter("skillLevel", skillLevel);
            }
            if (!isNullorEmpty(customer)) {
                query.setParameter("customer", customer);
            }
            if (!isNullorEmpty(rStatus)) {
                query.setParameter("rStatus", rStatus);
            }
            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                query.setParameterList("businessUnitList", businessUnitList);
            }
            if(!isNullorEmpty((accountability))) {
                query.setParameter("accountability", accountability);
            }
            if(revisedDateFrom != null) {
                query.setParameter("revisedDateFrom", revisedDateFrom);
            }
            if(revisedDateTo != null){
                query.setParameter("revisedDateTo", DateUtils.truncate(dateUtils.addDay(revisedDateTo, 1)));
            }
            responseList = query.list();

        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return responseList;

    }
    
//    public List<RiCriteria> getRiSpecificCriteriaList(String critCode, Date revisedDateFrom, Date revisedDateTo, String partNumber, String partRevision, String supplier, String siteCode, String manufacturer, String poNumber, Long poLine, String customer, String rStatus,
//            String revisedBy, String skillLevel, String accountability, List<String> businessUnitList, String machineDataDeviceId){
//        List<RiCriteria> responseList = null;
//        try {
//            Session session = sessionFactory.getCurrentSession();
//
//            CriteriaBuilder builder = session.getCriteriaBuilder();
//
//            CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
//            Root<RiCriteria> root = criteria.from(RiCriteria.class);
//
//            Subquery<Long> subquery = criteria.subquery(Long.class);
//            Root<RiCriteria> subRoot = subquery.from(RiCriteria.class);
//
//            Join<RiCriteria, Long> critSn = subRoot.join(RiCriteria_.critSn);
//            Join<RiCriteria, String> businessUnit = subRoot.join(RiCriteria_.businessUnit);
//
//            subquery = subquery.select(builder.max(subRoot.get(RiCriteria_.critRev)));
//
//            subquery = subquery.groupBy(subRoot.get(RiCriteria_.critSn));
//
//
//            /** Build Predicate List Begins */
//            final List<Predicate> predicates = new ArrayList<>();
//
//            predicates.add(builder.equal(root.get("critRev"), subquery));
//
//            if (!isNullorEmpty(critCode)) {
//                if (critCode.contains("%") || critCode.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("critCode"), critCode));
//                } else {
//                    predicates.add(builder.equal(root.get("critCode"), critCode));
//                }
//            }
//
//            if (!isNullorEmpty(partNumber)) {
//                if (partNumber.contains("%") || partNumber.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("partNumber"), partNumber));
//                } else {
//                    predicates.add(builder.equal(root.get("partNumber"), partNumber));
//                }
//            }
//
//            if (!isNullorEmpty(machineDataDeviceId)) {
//                if (machineDataDeviceId.contains("%") || machineDataDeviceId.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("machineDataDeviceId"), machineDataDeviceId));
//                } else {
//                    predicates.add(builder.equal(root.get("machineDataDeviceId"), machineDataDeviceId));
//                }
//            }
//
//            if (!isNullorEmpty(partRevision)) {
//                if (partRevision.contains("%") || partRevision.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("partRevision"), partRevision));
//                } else {
//                    predicates.add(builder.equal(root.get("partRevision"), partRevision));
//                }
//            }
//
//            if (!isNullorEmpty(supplier)) {
//                if (supplier.contains("%") || supplier.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("supplier"), supplier));
//                } else {
//                    predicates.add(builder.equal(root.get("supplier"), supplier));
//                }
//            }
//
//            if (!isNullorEmpty(siteCode)) {
//                if (siteCode.contains("%") || siteCode.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("siteCode"), siteCode));
//                } else {
//                    predicates.add(builder.equal(root.get("siteCode"), siteCode));
//                }
//            }
//
//            if (!isNullorEmpty(manufacturer)) {
//                if (manufacturer.contains("%") || manufacturer.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("manufacturer"), manufacturer));
//                } else {
//                    predicates.add(builder.equal(root.get("manufacturer"), manufacturer));
//                }
//            }
//
//            if (!isNullorEmpty(poNumber)) {
//                if (poNumber.contains("%") || poNumber.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("poNumber"), poNumber));
//                } else {
//                    predicates.add(builder.equal(root.get("poNumber"), poNumber));
//                }
//            }
//
//            if (!isNull(poLine)) {
//                predicates.add(builder.equal(root.get("poLine"), poLine));
//            }
//
//
//            if (!isNullorEmpty(revisedBy)) {
//                if (revisedBy.contains("%") || revisedBy.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("whoModified"), revisedBy));
//                } else {
//                    predicates.add(builder.equal(root.get("whoModified"), revisedBy));
//                }
//            }
//
//            if (!isNullorEmpty(skillLevel)) {
//                if (skillLevel.contains("%") || skillLevel.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("skillLevel"), skillLevel));
//                } else {
//                    predicates.add(builder.equal(root.get("skillLevel"), skillLevel));
//                }
//            }
//
//            if (!isNullorEmpty(customer)) {
//                if (customer.contains("%") || customer.contains("_")) {
//                    predicates.add(builder.like(root.<String>get("customerNumber"), customer));
//                } else {
//                    predicates.add(builder.equal(root.get("customerNumber"), customer));
//                }
//            }
//
//            if (!isNullorEmpty(rStatus)) {
//                predicates.add(builder.equal(root.get("RStatus"), rStatus));
//            }
//
//            if (businessUnitList != null && !businessUnitList.isEmpty()) {
//                predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
//            }
//
//            if(!isNullorEmpty((accountability))) {
//                predicates.add(builder.equal(root.get("accountability"), accountability));
//            }
//
//            if(revisedDateFrom != null) {
//                predicates.add(builder.greaterThanOrEqualTo(root.<Date>get("critDate"), revisedDateFrom));
//            }
//
//            if(revisedDateTo != null){
//                predicates.add(builder.lessThan(root.<Date>get("critDate"), DateUtils.truncate(dateUtils.addDay(revisedDateTo, 1))));
//            }
//            predicates.add(builder.notEqual(root.get("critCode"), "DFLT"));
//            /** Build Predicate List Ends */
//            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
//            responseList = session.createQuery(criteria).getResultList();
//        } catch (Exception ex) {
//            logger.error("Unable to load all fields from the database.", ex);
//        }
//
//        return responseList;
//
//    }
    
    public List<RiCriteria> getRiSpecificCriteriaHistory(Long critSn, String critCode, String businessUnit){
        List<RiCriteria> responseList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
            Root<RiCriteria> root = criteria.from(RiCriteria.class);
            final List<Predicate> predicates = new ArrayList<>();
            if(!isNull(critSn)) {
                predicates.add(builder.equal(root.get("critSn"), critSn));
            }
            if(!isNullorEmpty(critCode)) {
                predicates.add(builder.equal(root.get("critCode"), critCode));
            }
            predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            List<Order> orderList = new ArrayList<>();
            orderList.add(builder.desc(root.get("critRev")));
            criteria.orderBy(orderList);
            responseList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return responseList;

    }
    
    public RiCriteria getRiSpecCriteriaMaxRevRecord(String critCode, String businessUnit){
        RiCriteria response = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(RiCriteria.class);
            Projection proj = Projections.max("critRev");
            maxRevisionQuery.add(Restrictions.eq("critCode", critCode));
            maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
            maxRevisionQuery.setProjection(proj);

            Criteria cr = session.createCriteria(RiCriteria.class);
            cr.add(Restrictions.eq("critCode", critCode));
            cr.add(Restrictions.le("businessUnit", businessUnit));
            cr.add(Subqueries.propertyEq("critRev", maxRevisionQuery));
            response = (RiCriteria) cr.uniqueResult();
            return response;
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return response;
    }
    
    public void saveUpdateRiSpecCriteria( RiCriteria riSpecCriteria, boolean isNew, List<RiCritRequiredTools> requiredToolsList) throws Exception {
        ZNextId zNextIdRiCrit = null;
        if (isNew && (riSpecCriteria.getCritSn() == null || riSpecCriteria.getCritSn().equals(0L))) {
            zNextIdRiCrit = getNext("RI_CRITERIA", riSpecCriteria.getBusinessUnit(), "CRIT_SN");
            riSpecCriteria.setCritSn(zNextIdRiCrit.getNextId());
        }
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if(isNew){
                session.save( riSpecCriteria );
            }
            else{
                session.update( riSpecCriteria );
            }

            if(requiredToolsList != null){
                for(RiCritRequiredTools item: requiredToolsList){
                    item.setCritCode(riSpecCriteria.getCritCode());
                    item.setCritSn(riSpecCriteria.getCritSn());
                    item.setCritRev(riSpecCriteria.getCritRev());
                    item.setBusinessUnit(riSpecCriteria.getBusinessUnit());
                    session.save(item);
                }
            }

            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
         
    public List<Object[]> getSpecCritUsageList(String critCode, long critSn, List<String> businessUnitList){
        List<Object[]> response = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT RI_RECORD.RISN,\n" +
            "                RI_RECORD.RECEIVER_NUM,\n" +
            "                RI_RECORD.INSP_STATUS,\n" +
            "                RI_RECORD.DATE_REC,\n" +
            "                RI_RECORD.DATE_INSP,\n" +
            "                RI_RECORD.DATE_COMPLETED,\n" +
            "                RI_RECORD.INSP_BY,\n" +
            "                RI_RECORD.SUPPLIER,\n" +
            "                RI_RECORD.SITE_CODE,\n" +
            "                RI_RECORD.PART_NUMBER,\n" +
            "                RI_RESULT.ORIGINATING_BUSINESS_UNIT,\n" +
            "                RI_RESULT.CRIT_CODE,\n" +
            "                RI_RESULT.CRIT_REV\n" +
            "  FROM RI_RECORD, RI_RESULT\n" +
            " WHERE     RI_RECORD.RISN = RI_RESULT.RISN\n" +
            "       AND RI_RECORD.BUSINESS_UNIT = RI_RESULT.BUSINESS_UNIT\n" +
            "       AND RI_RESULT.crit_code = :critCode \n" +
            "       AND RI_RESULT.crit_sn = :critSn \n" +
            "       AND (RI_RESULT.BUSINESS_UNIT IN (:businessUnitList))");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("critSn", critSn);
        query.setParameter("critCode", critCode);
        response = query.list();
        
        return response;
    }
    
    
    public RiCriteria getRiSpecificCrit(String critCode, String partNumber, String supplier, String partRevision, String customerNumber, String siteCode, String manufacturer, String poNumber, Long poLine, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
//        if(useHistory){
//            sql.append( " FROM IP_CRITERIA_HIST WHERE CRIT_CODE <> 'DFLT' \n" );
//        }
//        else{
        sql.append( " FROM RI_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n" );
        sql.append(this.getRiSpecCritQueryString( partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer, poNumber, poLine));
        sql.append(" AND CRIT_REV = (").append("SELECT MAX(CRIT_REV) FROM RI_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n");
        sql.append(this.getRiSpecCritQueryString( partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer, poNumber, poLine)).append(")");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
         if ( !isNullorEmpty( supplier ) ) {
            query.setParameter( "supplier", supplier );
        }
        if ( poLine != null ) {
            query.setParameter( "poLine", poLine );
        }
        if ( !isNullorEmpty(poNumber) ) {
            query.setParameter( "poNumber", poNumber );
        }
        if ( !isNullorEmpty( partNumber ) ) {
            query.setParameter( "partNumber", partNumber);
        }
        if ( !isNullorEmpty( partRevision ) ) {
            query.setParameter( "partRevision", partRevision );
        }
        if ( !isNullorEmpty( critCode ) ) {
            query.setParameter( "critCode", critCode );
        }
        if ( !isNullorEmpty( customerNumber ) ) {
            query.setParameter( "customerNumber", customerNumber );
        }
        if ( !isNullorEmpty( siteCode) ) {
            query.setParameter( "siteCode", siteCode );
        }
        if ( !isNullorEmpty( manufacturer) ) {
            query.setParameter( "manufacturer", manufacturer );
        }
        query.addEntity(RiCriteria.class);
        //Execute query and get response:
//        if(useHistory){
//            List<IpCriteriaHi> ipCritListHist = query.list();
//            response.setIpCriteriaHistList(ipCritListHist);
//        }
//        else{
            RiCriteria riCriteria = (RiCriteria) query.uniqueResult();
//        }
        
        return riCriteria;
    }
    
    private StringBuilder getRiSpecCritQueryString(String partNumber, String supplier, String partRevision, String customerNumber, String siteCode, String manufacturer, String poNumber, Long poLine){
        StringBuilder sql = new StringBuilder(2048);

//        }
        

        sql.append(" AND  ((CRIT_CODE = :critCode))  AND ");

  

        if(!isNullorEmpty(partNumber)){
            sql.append(" ((PART_NUMBER = :partNumber) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (PART_NUMBER is null)  or  (PART_NUMBER = '')) AND ");

        if(!isNullorEmpty(supplier)){
            sql.append(" ( (SUPPLIER = :supplier) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (SUPPLIER is null)  or  (SUPPLIER = '')) AND ");

        if(!isNullorEmpty(partRevision)){
            sql.append(" ((PART_REVISION = :partRevision) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (PART_REVISION is null)  or  (PART_REVISION = '')) AND ");
        
        if(!isNullorEmpty(customerNumber)){
            sql.append(" ((CUSTOMER_NUMBER = :customerNumber) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (CUSTOMER_NUMBER is null)  or  (CUSTOMER_NUMBER = '')) AND ");
        
        if(!isNullorEmpty(siteCode)){
            sql.append(" ((SITE_CODE = :siteCode) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (SITE_CODE is null)  or  (SITE_CODE = '')) AND");
        
        if(!isNullorEmpty(manufacturer)){
            sql.append(" ((MANUFACTURER = :manufacturer) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (MANUFACTURER is null)  or  (MANUFACTURER = '')) AND");
        
        if(poLine != null){
            sql.append(" ((PO_LINE = :poLine) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (PO_LINE is null)  or  (PO_LINE = 0)) AND");
        
        if(!isNullorEmpty(poNumber)){
            sql.append(" ((PO_NUMBER = :poNumber) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (PO_NUMBER is null)  or  (PO_NUMBER = '')) AND");
        
        
        sql.append("  BUSINESS_UNIT = :businessUnit  \n");
        
        return sql;
    }
    
    public RiSetup getRiSetup ( String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT * " );
        sb.append( " FROM RI_SETUP A" );
        sb.append( " WHERE A.RISETUP_SN = " );
        sb.append( " (SELECT MAX(B.RISETUP_SN) " );
        sb.append( "  FROM RI_SETUP B" );
        sb.append( "  WHERE (B.BUSINESS_UNIT =:BUSINESS_UNIT)) " );
        sb.append( " and a.business_unit = :BUSINESS_UNIT " );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( RiSetup.class );
        query.setParameter( "BUSINESS_UNIT", businessUnit );

        RiSetup ipSetup = (RiSetup) query.uniqueResult();
        return ipSetup;
    }
    
    public RiCriteriaUsageListResponseDTO getRiCriteriaUsage(List<String> businessUnitList, String critCode, long critSn){
        StringBuilder sb = new StringBuilder( 256 );

        sb.append( "SELECT DISTINCT ri_record.RISN,\n" +
        "                ri_record.RECEIVER_NUM,\n" +
        "                ri_record.INSP_STATUS,\n" +
        "                ri_record.DATE_INSP,\n" +
        "                ri_record.DATE_REC,\n" +
        "                ri_record.DATE_COMPLETED,\n" +
        "                ri_record.WHO_RESP,\n" +
        "                ri_record.SUPPLIER,\n" +
        "                ri_record.SITE_CODE,\n" +
        "                ri_record.PART_NUMBER,\n" +
        "                ri_record.BUSINESS_UNIT,\n" +
        "                ri_result.CRIT_CODE,\n" +
        "                ri_result.CRIT_REV\n" +
        "  FROM ri_record, RI_RESULT\n" +
        " WHERE     ri_record.RISN = RI_RESULT.RISN\n" +
        "       AND ri_record.BUSINESS_UNIT = RI_RESULT.BUSINESS_UNIT\n" +
        "       AND RI_RESULT.crit_code = :critCode \n" +
        "       AND RI_RESULT.crit_sn = :critSn \n" +
        "       AND (RI_RESULT.BUSINESS_UNIT IN (:businessUnitList))" );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "businessUnitList", businessUnitList );
        query.setParameter( "critCode", critCode );
        query.setParameter( "critSn", critSn );

        List<Object[]> queryList = query.list();
        RiCriteriaUsageListResponseDTO response = new RiCriteriaUsageListResponseDTO();
        List<RiCriteriaUsageDTO> critUsageList = new ArrayList<>();
        for(Object[] element: queryList){
            RiCriteriaUsageDTO record = new RiCriteriaUsageDTO(element);
            critUsageList.add(record);
        }
        response.setCriteriaUsageList(critUsageList);
        return response;
    }
    
    public RiCriteria getRiCriteria(long critSn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("critSn"), critSn),
                builder.equal(root.get("RStatus"), "A")
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        
        if(!critList.isEmpty()) {
            RiCriteria riCriteria = critList.get(0);
            session.evict(riCriteria);
            return critList.get(0);
        }
        return null;
    }
    
    public List<UserSkillLevelAccessInfo> getRequiredSkillLevelList(String critCode, Long risn, List<String> businessUnits, String loginId) throws SQLException {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT RI_RESULT.SKILL_LEVEL, \n" +
                        "  G_INSP_SKILL_LEVEL.SKILL_DESC, \n" +
                        "  G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED, \n" +
                        "  G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES, \n" +
                        "  G_SKILLS_TO_EMP.DATE_EXTENDED \n" +
            "FROM RI_RESULT \n" +
            "LEFT JOIN G_SKILLS_TO_EMP \n" +
            "ON RI_RESULT.SKILL_LEVEL    = G_SKILLS_TO_EMP.SKILL_LEVEL \n" +
            "AND RI_RESULT.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT \n" +
            "AND G_SKILLS_TO_EMP.R_STATUS  = 'A' "+
            "AND G_SKILLS_TO_EMP.LOGINID            = :loginId \n" +
            "LEFT JOIN G_INSP_SKILL_LEVEL \n" +
            "ON RI_RESULT.SKILL_LEVEL      = G_INSP_SKILL_LEVEL.SKILL_LEVEL \n" +
            "AND RI_RESULT.BUSINESS_UNIT   = G_INSP_SKILL_LEVEL.BUSINESS_UNIT \n" +
            "WHERE RI_RESULT.BUSINESS_UNIT IN (:businessUnit) \n" +
            "AND RI_RESULT.RI_RESULT_PK = :risn \n" +
            "AND RI_RESULT.SKILL_LEVEL IS NOT NULL \n " +
            "AND RI_RESULT.SKILL_LEVEL <> '' \n " +
            "AND RI_RESULT.CRIT_CODE  = :critCode ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("businessUnit", businessUnits);
        query.setParameter("critCode", critCode);
        query.setParameter("risn", risn);
        query.setParameter("loginId", loginId);
        List<Object[]> queryResult = query.list(); 
        Date today =  dateUtils.getCurrentDBDate();
        List<UserSkillLevelAccessInfo> response = new ArrayList<>();
        for(Object[] element : queryResult){
            UserSkillLevelAccessInfo record = new UserSkillLevelAccessInfo(element, today);
            response.add(record);
        }
        return response;
    }

    public List<RiCritRequiredTools> getRiCriteriaReqToolList(String critCode, long critRev, long critSn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<RiCritRequiredTools> response = queryList(RiCritRequiredTools.class, conditions);
        return response;
    }

    public RiCriteria getRiSpecificCritForImport(String critCode, String partNumber, String supplier, String partRevision, String customerNumber, String siteCode, String manufacturer, String poNumber, Long poLine, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
        sql.append( " FROM RI_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n" );
        sql.append(this.getRiSpecCritQueryString( partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer, poNumber, poLine));
        sql.append(" AND CRIT_REV = (").append("SELECT MAX(CRIT_REV) FROM RI_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n");
        sql.append(" AND R_STATUS = 'A' AND CRIT_STATUS = 'A' \n");
        sql.append(this.getRiSpecCritQueryString( partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer, poNumber, poLine)).append(")");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
         if ( !isNullorEmpty( supplier ) ) {
            query.setParameter( "supplier", supplier );
        }
        if ( poLine != null ) {
            query.setParameter( "poLine", poLine );
        }
        if ( !isNullorEmpty(poNumber) ) {
            query.setParameter( "poNumber", poNumber );
        }
        if ( !isNullorEmpty( partNumber ) ) {
            query.setParameter( "partNumber", partNumber);
        }
        if ( !isNullorEmpty( partRevision ) ) {
            query.setParameter( "partRevision", partRevision );
        }
        if ( !isNullorEmpty( critCode ) ) {
            query.setParameter( "critCode", critCode );
        }
        if ( !isNullorEmpty( customerNumber ) ) {
            query.setParameter( "customerNumber", customerNumber );
        }
        if ( !isNullorEmpty( siteCode) ) {
            query.setParameter( "siteCode", siteCode );
        }
        if ( !isNullorEmpty( manufacturer) ) {
            query.setParameter( "manufacturer", manufacturer );
        }
        query.addEntity(RiCriteria.class);

        RiCriteria riCriteria = (RiCriteria) query.uniqueResult();
       
        return riCriteria;
    }
    
    public List<RiCriteria> getRiCriteriaForGenericIntf (String critCode, String businessUnit, String partNumber,
            String partRevision, String supplier, String siteCode, String manufacturer, String poNumber, Long poLine) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        
        if(!isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        
        if(!isNullorEmpty(partRevision)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", partRevision));
        }
        
        if(!isNullorEmpty(supplier)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        }
        
        if(!isNullorEmpty(siteCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        }
        
        if(!isNullorEmpty(manufacturer)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "manufacturer", manufacturer));
        }
        
        if(!isNullorEmpty(poNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        }
        
        if(poLine != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        }
        
        List<RiCriteria> recordList = queryList(RiCriteria.class, conditions);
        return recordList;
    }
    
}
