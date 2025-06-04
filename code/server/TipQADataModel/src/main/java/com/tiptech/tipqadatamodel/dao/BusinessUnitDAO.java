// LINT_TAG D3536E6A1B5A894B568ADBFE3A7A9D4A5C774E128B6A1934403508F8B797E6BB
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import com.tiptech.tipqadatamodel.domain.AcIdsBumExt;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.ChildBUDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdDTO;
import com.tiptech.tipqadatamodel.dto.MasterBUDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import org.apache.commons.codec.binary.Base64;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "BusinessUnitDAO")
public class BusinessUnitDAO extends BaseDAO {

    @Autowired
    DateUtils dateUtils;   
    
    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;
    
    @Transactional
    public AcIdsBum getAcIdsBum(String loginId, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        AcIdsBum acIdsBum =  querySingle(AcIdsBum.class, conditions);
        return acIdsBum;
    }
    
    
    public AcIdsBum getAcIdsBum(Session session, String loginId, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        AcIdsBum acIdsBum =  querySingle(session, AcIdsBum.class, conditions);
        return acIdsBum;
    }
    
    @Transactional
    public List<AcIdsBum> getAcIdsBum(String loginId, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList));
        List<AcIdsBum> acIdsBums = queryList(AcIdsBum.class, conditions);
        return acIdsBums;
    }

    @Transactional
    public AcIds getAcIds(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        return getAcIds(session, loginId);
    }
    
    public AcIds getAcIds(Session session, String loginId) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcIds> criteria = builder.createQuery(AcIds.class);
        Root<AcIds> root = criteria.from(AcIds.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("loginid"), loginId));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<AcIds> rlist = session.createQuery(criteria).getResultList();

        if (rlist.isEmpty()) {
            return null;
        }
        session.evict(rlist.get(0));
        return rlist.get(0);
    }

    @Transactional
    public AcIds getLoginAcId(String loginId, String businessUnit) {
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                " AC.loginid,"+
                " AC.firstname,"+
                " AC.lastname"+
                " FROM AC_IDS AC INNER JOIN AC_IDS_BUM AB ON (AB.LOGINID = AC.LOGINID)");

        sql.append(
                        " WHERE (AC.LOGINID = :loginid)"+
                        " AND (AB.BUSINESS_UNIT = :businessUnit)"+
                        " AND AC.R_STATUS = 'A'"+
                        " AND AB.ALLOW_BU_ACCESS = 'T'");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("loginid", loginId);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResult = query.list();
        if (queryResult.isEmpty()) {
            return null;
        }

        AcIds acIds = new AcIds();
        acIds.setLoginid((String) queryResult.get(0)[0]);
        acIds.setFirstname((String) queryResult.get(0)[1]);
        acIds.setLastname((String) queryResult.get(0)[2]);

        return acIds;
    }
    
    @Transactional
    public AcIds getLoginAlias(String alias) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginidAlias", alias));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        AcIds acIds =  querySingle(AcIds.class, conditions);
        return acIds;        
    }
    
    @Transactional
    public GBusinessUnit getGBusinessUnit(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGBusinessUnit( businessUnit, session );
    }

    @Transactional
    public GBusinessUnit getGBusinessUnit(String businessUnit, Session session) {


        List<Predicate> predicates = new ArrayList<>();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GBusinessUnit> criteria = builder.createQuery(GBusinessUnit.class);
        Root<GBusinessUnit> root = criteria.from(GBusinessUnit.class);


        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<GBusinessUnit> subRoot = subquery.from(GBusinessUnit.class);
        predicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(subRoot.get("RStatus"), "A"));
        subquery.select(builder.max(subRoot.get("businessUnitRev"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<Predicate> predicates2 = new ArrayList<>();
        predicates2.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates2.add(builder.equal(root.get("businessUnitRev"), subquery));

        criteria.select(root).where(builder.and(predicates2.toArray(new Predicate[predicates2.size()])));
        GBusinessUnit gBusinessUnit  = session.createQuery(criteria).uniqueResult();
//        StringBuilder sql = new StringBuilder(4096);
//        sql.append("SELECT AM_RECORD.AMSN, \n");
//        sql.append(" AM_RECORD.AUDIT_TYPE, \n");
//        sql.append(" AM_RECORD.SCHEDULED_DATE, \n");
//        sql.append(" AM_RECORD.DATE_STARTED, \n");
        return gBusinessUnit;
    }
    
    @Transactional
    public GBusinessUnit getGBusinessUnitWithSession(String businessUnit, Session session) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        
        List<Predicate> predicates = new ArrayList<>();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GBusinessUnit> criteria = builder.createQuery(GBusinessUnit.class);
        Root<GBusinessUnit> root = criteria.from(GBusinessUnit.class);


        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<GBusinessUnit> subRoot = subquery.from(GBusinessUnit.class);
        subquery.select(builder.max(subRoot.get("businessUnitRev"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<Predicate> predicates2 = new ArrayList<>();
        predicates2.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates2.add(builder.equal(root.get("businessUnitRev"), subquery));

        criteria.select(root).where(builder.and(predicates2.toArray(new Predicate[predicates2.size()])));
        GBusinessUnit gBusinessUnit  = session.createQuery(criteria).uniqueResult();


        return gBusinessUnit;
    }

    
    @Transactional
    public List<GBusinessUnit> getBusinessUnitHistory(String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "businessUnitRev"));
        List<GBusinessUnit> gBusinessUnitList = queryList(GBusinessUnit.class, conditions, orderConditions);
        return gBusinessUnitList;
    }
    
    @Transactional
    public GBusinessUnit getMaxRevBusinessUnit(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getMaxRevBusinessUnit(session, businessUnit);
    }
        
    public GBusinessUnit getMaxRevBusinessUnit(Session session, String businessUnit){
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GBusinessUnit> criteria = builder.createQuery(GBusinessUnit.class);
        Root<GBusinessUnit> root = criteria.from(GBusinessUnit.class);

        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<GBusinessUnit> subRoot = subquery.from(GBusinessUnit.class);
        subquery.select(builder.max(subRoot.get("businessUnitRev"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("businessUnitRev"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GBusinessUnit result  = session.createQuery(criteria).uniqueResult();
        return result;
    }
    
    @Transactional
    public List<GBusinessUnit> getGBusinessUnitChildren(String parentUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGBusinessUnitChildren(session, parentUnit);
    }
        
    public List<GBusinessUnit> getGBusinessUnitChildren(Session session, String parentUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GBusinessUnit> criteria = builder.createQuery(GBusinessUnit.class);
        Root<GBusinessUnit> root = criteria.from(GBusinessUnit.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("parentBu"), parentUnit));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GBusinessUnit> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    
    @Transactional
    public List<String> getAllowedChildren(String loginId, String parentBU, List<String> groupList) {
        
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select BUSINESS_UNIT \n");
        sql.append("from G_BUSINESS_UNIT \n");
        sql.append("where (R_STATUS = 'A') \n");
        sql.append("and (PARENT_BU  = :businessUnit) \n");
        sql.append("and (BU_IS_MASTER_BU = 'F') \n");
        sql.append("and (BUSINESS_UNIT in (select business_unit from AC_IDS_BUM where LOGINID = :login and ALLOW_BU_ACCESS = 'T') ) \n ");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", parentBU);
        query.setParameter("login", loginId);
        
        List<String> response = query.list();
        if(response == null) {
            response = new ArrayList<>();
        }
        if(!response.contains(parentBU)) {
            response.add(parentBU);
        }
        return response;
    }
    
    @Transactional
    public List<String> getAllowedBusinessUnits(String loginId, String parentBU, List<String> groupList, String pwadmin) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select BUSINESS_UNIT \n");
        sql.append("from G_BUSINESS_UNIT \n");
        sql.append("where (R_STATUS = 'A') \n");
        sql.append("and (PARENT_BU  = :businessUnit) \n");
        sql.append("and (BU_IS_MASTER_BU = 'F') \n");
        sql.append("and (BUSINESS_UNIT in (select business_unit from AC_IDS_BUM where LOGINID = :login and ALLOW_BU_ACCESS = 'T') \n ");
        sql.append("or  BUSINESS_UNIT in (select business_unit from ");
        sql.append(pwadmin);
        sql.append(" where SECURITY_GROUP in (:secGroup)) ) \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", parentBU);
        query.setParameter("login", loginId);
        if(groupList.isEmpty()){
            groupList.add("");
        }
        query.setParameterList("secGroup", groupList);
        List<String> response = query.list();
        response.add(parentBU);
        return response;
    }
    
    @Transactional
    public void setLoginSuccess(String loginid, Boolean success) throws SQLException {

        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"loginid", loginid));
        AcIds acIds = querySingle(AcIds.class, conditions);
        if (success) {
            acIds.setFailedLogins(0L);
            acIds.setLastLoggedInDate(dateUtils.getCurrentUTCDate());
        } else {
            acIds.setFailedLogins(acIds.getFailedLogins() + 1);
        }
        session.update(acIds);
//        Session session = sessionFactory.getCurrentSession();
//        StringBuilder sb = new StringBuilder(200);
//
//        sb.append("updateRelation AcIds");
//        sb.append(" set lastLoggedInDate=:lastLoggedInDate, failedLogins=:failedLogins ");
//        sb.append(" where loginid=:loginid");
//
//        Query query = session.createQuery(sb.toString());
//        query.setParameter("lastLoggedInDate", dateUtils.getDateTime());
//        query.setParameter("failedLogins", 0L); // cast it to Long 
//        query.setParameter("loginid", loginid);
//        query.executeUpdate();
    }
    
    @Transactional
    public Set<String> getUserAllowedBU ( String loginId ) {
        Set<String> response = new HashSet<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        sql.append( "SELECT BUSINESS_UNIT \n" );
        sql.append( "FROM AC_IDS_BUM \n" );
        sql.append( "WHERE LOGINID = :log \n");
        sql.append( "AND ALLOW_BU_ACCESS = 'T' \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("log", loginId);
        List<Object[]> queryResult = query.list();
        for( Object record : queryResult ) { 
            response.add( (String)record );
        }
        return response;
    }
    
    @Transactional
    public List<MasterBUDTO> getBU(String loginId, boolean onlyBuAccess) {

        List<MasterBUDTO> response = new ArrayList();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);

        sql.append(" SELECT A.BUSINESS_UNIT, B.BU_IS_MASTER_BU, B.PARENT_BU, B.BUSINESS_UNIT_DESC  \n"
                + "  FROM AC_IDS_BUM A \n"
                + "   INNER JOIN G_BUSINESS_UNIT B \n"
                + "       ON A.BUSINESS_UNIT   = B.BUSINESS_UNIT \n"
                + "       AND B.R_STATUS = 'A' \n"
                + "  WHERE A.LOGINID  = :loginId");
        if(onlyBuAccess) {
            sql.append(" AND A.ALLOW_BU_ACCESS = 'T' ");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        List<Object[]> queryResult = query.list();
        
        HashMap<String, MasterBUDTO> masterBuHashMap = new HashMap<>();
        MasterBUDTO mstrBUDTO = null;
        for(Object[] record : queryResult){
            MasterBUDTO masterBUDTO = new MasterBUDTO();
            if(isNullorEmpty((String)record[2]) || record[1].equals("T")){
                masterBUDTO.setBusinessUnit((String)record[0]);
                if(isNullorEmpty((String)record[2])){
                    masterBUDTO.setParentBu("");
                }
                else{
                    masterBUDTO.setParentBu((String)record[2]);
                }
                masterBUDTO.setBusinessUnitDesc((String)record[3]);
                masterBUDTO.setBuIsMasterBu((String)record[1]);
                List<ChildBUDTO> childBUList = new ArrayList<ChildBUDTO>();
                masterBUDTO.setChildBU(childBUList);
                masterBuHashMap.put((String)record[0], masterBUDTO);
            }
                    
        }
        String parentBU = null;
        for(Object[] record : queryResult){
            ChildBUDTO childBUDTO = new ChildBUDTO();
            if (record[1].equals("F") && !isNullorEmpty((String) record[2]) //&& !record[2].equals(record[0])
            ) {
                childBUDTO.setBuIsMasterBu("F");
                childBUDTO.setBusinessUnitDesc((String) record[3]);
                parentBU = (String) record[2];
                childBUDTO.setParentBu(parentBU);
                childBUDTO.setChildBU((String) record[0]);
                mstrBUDTO = masterBuHashMap.get(parentBU);
                if (mstrBUDTO != null && mstrBUDTO.getChildBU() != null) {
                    mstrBUDTO.getChildBU().add(childBUDTO);
                } else if (mstrBUDTO == null) {
                    mstrBUDTO = new MasterBUDTO();
                    mstrBUDTO.setBusinessUnit((String)record[0]);
                    if(isNullorEmpty((String)record[2])){
                        mstrBUDTO.setParentBu("");
                }
                    else{
                        mstrBUDTO.setParentBu((String)record[2]);
            }
                    mstrBUDTO.setBusinessUnitDesc((String)record[3]);
                    mstrBUDTO.setBuIsMasterBu((String)record[1]);
                    List<ChildBUDTO> childBUList = new ArrayList<ChildBUDTO>();
                    mstrBUDTO.setChildBU(childBUList);
                    masterBuHashMap.put((String)record[0], mstrBUDTO);
        }
            }
        }
        
        for (HashMap.Entry<String, MasterBUDTO> entry : masterBuHashMap.entrySet())
        {
            response.add(entry.getValue());
        }
        return response;
        
    }
    
    //If businessUnit is standalone or Local Business Unit, it returns back the same businessUnit
    //If businessUnit is MBU, it returns all the childrens of the MBU and not the MBU.
    @Transactional
    public List<String> getChildBusinessUnits(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getChildBusinessUnits(session, businessUnit);
    }
    
    public List<String> getChildBusinessUnits(Session session, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        String selectSql = "select BUSINESS_UNIT from G_BUSINESS_UNIT ";
        String whereSql = "where (R_STATUS = 'A') ";

        sql.append(selectSql);
        sql.append(whereSql);
        sql.append("  and (BUSINESS_UNIT = :businessUnit) ");
        sql.append("  and (BU_IS_MASTER_BU = 'F') ");
        sql.append("union ");
        sql.append(selectSql);
        sql.append(whereSql);
        sql.append("  and (PARENT_BU = :businessUnit) ");
        sql.append("  and (BUSINESS_UNIT <> PARENT_BU) ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<String> response = query.list();
        return response;
    }
    
    @Transactional
    public List<GBusinessUnit> getAllBusinessUnitList() {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT BU.*\n" +
                    "  FROM G_BUSINESS_UNIT BU\n" +
                    " WHERE     (BUSINESS_UNIT_REV =\n" +
                    "                (SELECT MAX (BUSINESS_UNIT_REV)\n" +
                    "                   FROM G_BUSINESS_UNIT\n" +
                    "                  WHERE     BUSINESS_UNIT = BU.BUSINESS_UNIT\n" +
                    "                        AND (R_STATUS = BU.R_STATUS)))\n" +
                    "       AND (BU.R_STATUS = 'A') ORDER BY BU.BUSINESS_UNIT ASC ");          
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GBusinessUnit.class);
        List<GBusinessUnit> result = query.list();
        return result;
    }
    
    public boolean updateBusinessUnit(GBusinessUnit businessUnitObj, String lData, GBusinessUnit businessUnitObjOld) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return updateBusinessUnit(session, businessUnitObj, lData, businessUnitObjOld);
    }
   
    public boolean updateBusinessUnit(Session session, GBusinessUnit businessUnitObj, String lData, GBusinessUnit businessUnitObjOld) throws Exception {
        if(!isNullorEmpty(lData)){
            byte[] logoArr = Base64.decodeBase64(lData);
            Blob blob = session.getLobHelper().createBlob(logoArr);
            businessUnitObj.setReportHeaderImage(blob);
        }
        businessUnitObj.setGBusinessUnitPk(0);
        saveObject(businessUnitObj);
        saveOrUpdate(businessUnitObjOld);

        AcIdsBum acIdsBum = getAcIdsBumByBusinessUnitAndLoginId(session, businessUnitObj.getBusinessUnit(), businessUnitObj.getAdministrator(), businessUnitObj.getRevisedBy());
        if(acIdsBum.getAcIdsBumPk() == 0){
            session.save(acIdsBum);
        } else {
            session.update(acIdsBum);
        }
        accessControlDAO.saveOrUpdateAcIdsBumExtTable(session, acIdsBum);
        AcIdsBumAudit acIdsBumAudit = new AcIdsBumAudit();
        BeanUtils.copyProperties(acIdsBum, acIdsBumAudit);
        session.save(acIdsBumAudit);
        
        String busUnit = businessUnitObj.getBusinessUnit();
        String user = businessUnitObj.getAdministrator();

        AcIdSecgrpRel acIdSecgrpRel = securityDAO.getAcIdSecgrpRel(session, busUnit, user);
        
        if(isNull(acIdSecgrpRel)){
            acIdSecgrpRel = new AcIdSecgrpRel();
            acIdSecgrpRel.setAcIdSecgrpRelPk(0);
            acIdSecgrpRel.setLoginid(user);
            acIdSecgrpRel.setSecurityGroup("SUPERUSER");
            acIdSecgrpRel.setBusinessUnit(busUnit);
            acIdSecgrpRel.setAllowMaintainPublicGrids("F");
            session.save(acIdSecgrpRel);
        }
        return true;
    }
    
    @Transactional
    public void saveOrUpdateObject(Object object){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(object);

           tx.commit();
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
    
    @Transactional
    public AcIdsBum getAcIdsBumByBusinessUnitAndLoginId(String businessUnit, String loginid, String modifiedBy) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getAcIdsBumByBusinessUnitAndLoginId(session, businessUnit, loginid, modifiedBy);
    }
    
    public AcIdsBum getAcIdsBumByBusinessUnitAndLoginId(Session session, String businessUnit, String loginid, String modifiedBy) throws SQLException {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        AcIdsBum acIdsBum = querySingle(session, AcIdsBum.class, conditions);

        conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"loginid", loginid, "acIdsBumExtId"));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit, "acIdsBumExtId"));
        AcIdsBumExt acIdsBumExt = querySingle(session, AcIdsBumExt.class, conditions);

        if(isNull(acIdsBum)){
            //Insert
            acIdsBum = new AcIdsBum();
            acIdsBum.setAcIdsBumPk(0);
            acIdsBum.setRevision(1);
            acIdsBum.setPwRevalidTime(0);
            acIdsBum.setLoginid(loginid);
            acIdsBum.setAcTrace("T");
            acIdsBum.setChTrace("T");
            acIdsBum.setDmTrace("T");
            acIdsBum.setPsTrace("T");
            acIdsBum.setTmTrace("T");
            acIdsBum.setSnTrace("T");
            acIdsBum.setDmViewerOnly("F");
            acIdsBum.setWebAdministrator("F");
            acIdsBum.setProgramCodeAccess("D");
        }
        else{
            acIdsBum.setRevision(acIdsBum.getRevision() + 1);
            if(acIdsBumExt != null) {
                acIdsBum.setMdAccess(acIdsBumExt.getMdAccess());
                acIdsBum.setTcmAccess(acIdsBumExt.getTcmAccess());
                acIdsBum.setApqAccess(acIdsBumExt.getApqAccess());
                acIdsBum.setDmViewerOnly(acIdsBumExt.getDmViewerOnly());
                acIdsBum.setRskAccess(acIdsBumExt.getRskAccess());
                acIdsBum.setFmeAccess(acIdsBumExt.getFmeAccess());
                acIdsBum.setCmAccess(acIdsBumExt.getCmAccess());
                acIdsBum.setProgramCodeAccess(acIdsBumExt.getProgramCodeAccess());
            }
        }
        this.setDefaultAcIdBum(acIdsBum, loginid, businessUnit, modifiedBy);
        acIdsBum.setDateRevised(utilDAO.getCurrentUTCDate());
        
        return acIdsBum;
    }
    
    private void setDefaultAcIdBum(AcIdsBum acIdsBum, String loginid, String businessUnit, String modifiedBy) throws SQLException{
        acIdsBum.setLoginid(loginid);
        acIdsBum.setRevisedBy(modifiedBy);
        acIdsBum.setBusinessUnit(businessUnit);
        acIdsBum.setAmTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getAmTrace());
        acIdsBum.setCaTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getCaTrace());
        acIdsBum.setIpTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getIpTrace());
        acIdsBum.setGtTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getGtTrace());
        acIdsBum.setNcTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getNcTrace());
        acIdsBum.setRiTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getRiTrace());
        acIdsBum.setSfeTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getSfeTrace());
        acIdsBum.setSpcTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getSpcTrace());
        acIdsBum.setSrTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getSrTrace());
        acIdsBum.setChTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getChTrace());
        acIdsBum.setTmTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getTmTrace());
        acIdsBum.setAcTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getAcTrace());
        acIdsBum.setDmTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getDmTrace());
        acIdsBum.setPsTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getPsTrace());
        acIdsBum.setAllowBuAccess(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getAllowBuAccess());
        acIdsBum.setMdAccess(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getMdAccess());
        acIdsBum.setTcmAccess(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getTcmAccess());
        acIdsBum.setApqAccess(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getApqAccess());
        acIdsBum.setRskAccess(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getRskAccess());
        acIdsBum.setFmeAccess(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getFmeAccess());
        acIdsBum.setCmAccess(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getCmAccess());
        acIdsBum.setDmViewerOnly(acIdsBum.getAcIdsBumPk() == 0 ? "F" : acIdsBum.getDmViewerOnly());
        acIdsBum.setSprTrace(acIdsBum.getAcIdsBumPk() == 0 ? "F" : acIdsBum.getSprTrace());
        acIdsBum.setProgramCodeAccess(acIdsBum.getProgramCodeAccess() != null ? acIdsBum.getProgramCodeAccess() : "D");
        acIdsBum.setShowPartCost(acIdsBum.getShowPartCost() != null ? acIdsBum.getShowPartCost()  : "F");
        acIdsBum.setPrintPartCost(acIdsBum.getPrintPartCost() != null ? acIdsBum.getPrintPartCost()  : "F");
        acIdsBum.setProjectAccess(acIdsBum.getProjectAccess() != null ? acIdsBum.getProjectAccess()  : "D");
        acIdsBum.setSnTrace(acIdsBum.getAcIdsBumPk() == 0 ? "T" : acIdsBum.getSnTrace());
    }
     
    @Transactional
    public List<GtType> getToolForBuCreate() {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GtType.class);
        List<QueryCondition> conditions = new ArrayList<>();
        //unknown why max rev was being called
//        cr.setProjection(Projections.projectionList()
//            .add(Projections.groupProperty("gtTypePk"))
//            .add(Projections.max("typeRev")));
        List<GtType> response =  queryList(GtType.class, conditions);
        return response;
    }
    
    
    public AcSecurityGroup getSecurityGroup(String securityGroup, String businessUnit, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"securityGroup", securityGroup));
        AcSecurityGroup acSecurityGroup = querySingle(session, AcSecurityGroup.class, conditions);
        return acSecurityGroup;
    }
    
    @Transactional
    public List<String> getBusinessUnitList(String businessUnit){
        GBusinessUnit gBusinessUnit = getGBusinessUnit(businessUnit);
        List<String> buList = new ArrayList();
        buList.add(businessUnit);
        if(!isNullorEmpty(gBusinessUnit.getParentBu())) {
                buList.add(gBusinessUnit.getParentBu());
        }
        return buList;
    }

    @Transactional
    public void deleteLabelDataFromTable(String businessUnit, String tableName, Date deleteFromDate) {
        StringBuilder labelDataDeletionSql = new StringBuilder(1024);
        labelDataDeletionSql.append(" DELETE FROM ");
        labelDataDeletionSql.append(tableName);
        labelDataDeletionSql.append(" where BUSINESS_UNIT = :businessUnit  ");
        labelDataDeletionSql.append(" and DATE_GENERATED <= :deleteFrom ");

        Session session = sessionFactory.getCurrentSession();
        String qStr = labelDataDeletionSql.toString();
        NativeQuery query = session.createNativeQuery(qStr);

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("deleteFrom", deleteFromDate);
        query.executeUpdate();
    }

    // keeping consistent with client side. If Business Unit Ext is null then dateUtils.getDatabaseServerTimeZoneId() becomes Time Zone Id in client side
    @Transactional
    public String getBuTimeZone(String businessUnit) {
        return getBuTimeZone(getGBusinessUnit(businessUnit));
    }

    @Transactional
    public String getBuTimeZone(GBusinessUnit gBusinessUnit) {
        String buTimeZone = null;
        if (gBusinessUnit != null && gBusinessUnit.getgBusinessUnitExt() != null) {
            buTimeZone = gBusinessUnit.getgBusinessUnitExt().getTimeZoneId();
        } else {
            buTimeZone = dateUtils.getDatabaseServerTimeZoneId();
        }
        return buTimeZone;
    }

    @Transactional
    public List<GBusinessUnit> getAllBusinessUnitList(List<String> buList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT BU.*\n" +
                "  FROM G_BUSINESS_UNIT BU\n" +
                " WHERE     (BUSINESS_UNIT_REV =\n" +
                "                (SELECT MAX (BUSINESS_UNIT_REV)\n" +
                "                   FROM G_BUSINESS_UNIT\n" +
                "                  WHERE     BUSINESS_UNIT = BU.BUSINESS_UNIT\n" +
                "                        AND (R_STATUS = BU.R_STATUS)))\n" +
                "       AND (BU.R_STATUS = 'A') \n" +
                " AND BU.BUSINESS_UNIT IN (:buList) \n" +
                " ORDER BY BU.BUSINESS_UNIT ASC ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("buList", buList);
        query.addEntity(GBusinessUnit.class);
        List<GBusinessUnit> result = query.list();
        return result;
    }
    
}
