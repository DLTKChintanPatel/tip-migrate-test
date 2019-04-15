// LINT_TAG 6C3CEE95F2620C081E77FF9706AC0AA4D0EE79DBC74111EE29C49B059C8F3E23
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.MasterBUDTO;
import com.tiptech.tipqadatamodel.dto.ChildBUDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.nio.charset.Charset;
import java.sql.Blob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Set;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "BusinessUnitDAO")
public class BusinessUnitDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    DateUtils dateUtils;    

    @Transactional
    public AcIdsBum getAcIdsBum(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIdsBum.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        AcIdsBum acIdsBum = (AcIdsBum) cr.uniqueResult();
        return acIdsBum;
    }
    
    @Transactional
    public AcIdsBum getAcIdsBum(String loginId, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIdsBum.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        AcIdsBum acIdsBum = (AcIdsBum) cr.uniqueResult();
        return acIdsBum;
    }

    @Transactional
    public AcIds getAcIds(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginid", loginId));
        AcIds acIds = (AcIds) cr.uniqueResult();
        return acIds;

    }
    
    public AcIds getAcIds(Session session, String loginId) {
//        session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginid", loginId));
        AcIds acIds = (AcIds) cr.uniqueResult();
        return acIds;

    }
    
    @Transactional
    public AcIds getLoginAlias(String alias) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginidAlias", alias));
        cr.add(Restrictions.eq("RStatus", "A"));
        AcIds acIds = (AcIds) cr.uniqueResult();
        return acIds;        
    }
    
    @Transactional
    public GBusinessUnit getGBusinessUnit(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGBusinessUnit( businessUnit, session );
    }

    @Transactional
    public GBusinessUnit getGBusinessUnit(String businessUnit, Session session) {
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        GBusinessUnit gBusinessUnit = (GBusinessUnit) cr.uniqueResult();
        return gBusinessUnit;
    }
    
    @Transactional
    public GBusinessUnit getGBusinessUnitWithSession(String businessUnit, Session session) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        GBusinessUnit gBusinessUnit = (GBusinessUnit) cr.uniqueResult();
        return gBusinessUnit;
    }
    
    @Transactional
    public List<GBusinessUnit> getBusinessUnitHistory(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder(Order.desc("businessUnitRev"));
        List<GBusinessUnit> gBusinessUnitList = cr.list();
        return gBusinessUnitList;
    }
    
    @Transactional
    public GBusinessUnit getMaxRevBusinessUnit(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GBusinessUnit.class);
        Projection proj = Projections.max("businessUnitRev");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("businessUnitRev", maxRevisionQuery));
        GBusinessUnit result = (GBusinessUnit) cr.uniqueResult();
        return result;
    }
    
    @Transactional
    public List<GBusinessUnit> getGBusinessUnitChildren(String parentUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("parentBu", parentUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GBusinessUnit> children = cr.list();
        return children;
    }
    
    @Transactional
    public List<String> getAllowedChildren(String loginId, String parentBU, List<String> groupList) {
        
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select BUSINESS_UNIT \n");
        sql.append("from G_BUSINESS_UNIT \n");
        sql.append("where (R_STATUS = 'A') \n");
        sql.append("and (PARENT_BU  = :businessUnit) \n");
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
        sql.append("and (BUSINESS_UNIT in (select business_unit from AC_IDS_BUM where LOGINID = :login and ALLOW_BU_ACCESS = 'T') \n ");
        sql.append("or  BUSINESS_UNIT in (select business_unit from ");
        sql.append(pwadmin);
        sql.append(" where SECURITY_GROUP in (:secGroup)) ) \n");
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginid", loginid));
        AcIds acIds = (AcIds) cr.uniqueResult();
        if (success) {
            acIds.setFailedLogins(0L);
            acIds.setLastLoggedInDate(dateUtils.getCurrentDBDate());
        } else {
            acIds.setFailedLogins(acIds.getFailedLogins() + 1);
        }
        session.update(acIds);
//        Session session = sessionFactory.getCurrentSession();
//        StringBuilder sb = new StringBuilder(200);
//
//        sb.append("update AcIds");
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
        for( Object[] record : queryResult ) { 
            response.add( (String)record[0] );
        }
        return response;
    }
    
    @Transactional
    public List<MasterBUDTO> getBU(String loginId) {
        
        List<MasterBUDTO> response = new ArrayList();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        
//        sql.append("SELECT A.BUSINESS_UNIT, B.BU_IS_MASTER_BU, B.PARENT_BU, B.BUSINESS_UNIT_DESC \n" +
//                    "FROM  AC_IDS_BUM A, G_BUSINESS_UNIT B  \n" +
//                    "WHERE  (A.BUSINESS_UNIT=B.BUSINESS_UNIT (+))  \n" +
//                    "AND B.BUSINESS_UNIT_REV IN \n" +
//                    "(SELECT MAX(BUSINESS_UNIT_REV) \n" +
//                    "FROM  G_BUSINESS_UNIT \n" +
//                    "WHERE BUSINESS_UNIT = B.BUSINESS_UNIT) \n" +
//                    "AND  A.LOGINID = :loginId \n" +
//                    "and B.R_STATUS = 'A'");
//        
        sql.append("SELECT A.BUSINESS_UNIT, B.BU_IS_MASTER_BU, B.PARENT_BU, B.BUSINESS_UNIT_DESC \n" +
                    "FROM AC_IDS_BUM A \n" +
                    "LEFT JOIN G_BUSINESS_UNIT B ON \n" +
                    "  A.BUSINESS_UNIT   =B.BUSINESS_UNIT AND \n" +
                    "  B.BUSINESS_UNIT_REV IN \n" +
                    "  (SELECT MAX(BUSINESS_UNIT_REV) \n" +
                    "    FROM G_BUSINESS_UNIT \n" +
                    "    WHERE BUSINESS_UNIT = B.BUSINESS_UNIT \n" +
                    "  ) \n" +
                    "WHERE A.LOGINID  = :loginId \n" +
                    "AND B.R_STATUS = 'A'");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("loginId", loginId);
        List<Object[]> queryResult = query.list();
        
//        Set<String> mbuList = new HashSet<>();
//        
//        for(Object[] record : queryResult){
//            if(!isNullorEmpty((String)record[2])  && ((String)record[0]).equals((String)record[2])){
//                mbuList.add((String)record[0]);
//            }
//        }
        
        HashMap<String, MasterBUDTO> masterBuHashMap = new HashMap<>();
        MasterBUDTO mstrBUDTO = null;
        for(Object[] record : queryResult){
            MasterBUDTO masterBUDTO = new MasterBUDTO();
            if(isNullorEmpty((String)record[2]) || ((String)record[1]).equals("T")){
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
            if (((String) record[1]).equals("F") && !isNullorEmpty((String) record[2]) && !((String) record[2]).equals((String) record[0])) {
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
        sql.append("  and ((PARENT_BU is null) or (PARENT_BU = '') or (PARENT_BU <> BUSINESS_UNIT)) ");
        sql.append("union ");
        sql.append(selectSql);
        sql.append(whereSql);
        sql.append("  and (PARENT_BU = :businessUnit) ");
        sql.append("  and (BUSINESS_UNIT <> PARENT_BU) ");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<String> response = query.list();
        return response;
    }
    
    @Transactional
    public List<GBusinessUnit> getAllBusinessUnitList() {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT *\n" +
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
    
    @Transactional
    public boolean updateBusinessUnit(GBusinessUnit businessUnitObj, String lData, GBusinessUnit businessUnitObjOld) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           if(!isNullorEmpty(lData)){
                //Blob blob = new javax.sql.rowset.serial.SerialBlob(lData.getBytes());
               Blob blob = org.hibernate.Hibernate.getLobCreator(session).createBlob(lData.getBytes(Charset.forName("UTF-8")));
               businessUnitObj.setReportHeaderImage(blob);
            }
           long oldPk = Long.parseLong((String.valueOf(businessUnitObjOld.getGBusinessUnitPk())));
           businessUnitObj.setGBusinessUnitPk(0);
           session.save(businessUnitObj);
           businessUnitObjOld.setGBusinessUnitPk(oldPk);
           session.update(businessUnitObjOld);
           
           AcIdsBum acIdsBum = getAcIdsBumByBusinessUnitAndLoginId(businessUnitObj.getBusinessUnit(), businessUnitObj.getAdministrator(), businessUnitObj.getRevisedBy());
           AcIdsBumAudit acIdsBumAudit = new AcIdsBumAudit();
           if(acIdsBum.getAcIdsBumPk() == 0){
               session.save(acIdsBum);
           }
           else{
               session.update(acIdsBum);
           }
           BeanUtils.copyProperties(acIdsBum, acIdsBumAudit);
           session.save(acIdsBumAudit);
           
           AcIdSecgrpRel acIdSecgrpRel = securityDAO.getAcIdSecgrpRel(businessUnitObj.getBusinessUnit(), businessUnitObj.getAdministrator());
           if(isNull(acIdSecgrpRel)){
               acIdSecgrpRel = new AcIdSecgrpRel();
               acIdSecgrpRel.setAcIdSecgrpRelPk(0);
               acIdSecgrpRel.setLoginid(businessUnitObj.getAdministrator());
               acIdSecgrpRel.setSecurityGroup("SUPERUSER");
               acIdSecgrpRel.setBusinessUnit(businessUnitObj.getBusinessUnit());
               acIdSecgrpRel.setAllowMaintainPublicGrids("F");
               session.save(acIdSecgrpRel);
           }
           
           tx.commit();
           session.close();
           success = true;
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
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
           session.close();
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
        Criteria cr = session.createCriteria(AcIdsBum.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("loginid", loginid));
        AcIdsBum acIdsBum = null;
        acIdsBum = (AcIdsBum) cr.uniqueResult();
        
        if(isNull(acIdsBum)){
            //Insert
            acIdsBum = new AcIdsBum();
            acIdsBum.setAcIdsBumPk(0);
            acIdsBum.setRevision(1);
            acIdsBum.setPwRevalidTime(0);
            acIdsBum.setLoginid(loginid);
            acIdsBum.setAcTrace("T");
            acIdsBum.setAmTrace("T");
            acIdsBum.setCaTrace("T");
            acIdsBum.setChTrace("T");
            acIdsBum.setDmTrace("T");
            acIdsBum.setGtTrace("T");
            acIdsBum.setIpTrace("T");
            acIdsBum.setNcTrace("T");
            acIdsBum.setPsTrace("T");
            acIdsBum.setRiTrace("T");
            acIdsBum.setSfeTrace("T");
            acIdsBum.setSnTrace("T");
            acIdsBum.setSpcTrace("T");
            acIdsBum.setSprTrace("T");
            acIdsBum.setSrTrace("T");
            acIdsBum.setTmTrace("T");
            acIdsBum.setSnTrace("T");
            acIdsBum.setShowPartCost("F");
            acIdsBum.setProjectAccess("D");
            acIdsBum.setDateRevised(dateUtils.getCurrentDBDate());
            acIdsBum.setAllowBuAccess("T");
            acIdsBum.setPrintPartCost("F");
            acIdsBum.setWebAdministrator("F");
        }
        else{
            acIdsBum.setRevision(acIdsBum.getRevision() + 1);
            acIdsBum.setDateRevised(dateUtils.getCurrentDBDate());
        }
        this.setDefaultAcIdBum(acIdsBum, loginid, businessUnit, modifiedBy);
        
        return acIdsBum;
    }
    
    @Transactional
    private void setDefaultAcIdBum(AcIdsBum acIdsBum, String loginid, String businessUnit, String modifiedBy) throws SQLException{
        acIdsBum.setLoginid(loginid);
        acIdsBum.setRevisedBy(modifiedBy);
        acIdsBum.setDateRevised(dateUtils.getCurrentDBDate());
        acIdsBum.setBusinessUnit(businessUnit);
        acIdsBum.setAmTrace("T");
        acIdsBum.setCaTrace("T");
        acIdsBum.setIpTrace("T");
        acIdsBum.setGtTrace("T");
        acIdsBum.setNcTrace("T");
        acIdsBum.setRiTrace("T");
        acIdsBum.setSfeTrace("T");
        acIdsBum.setSnTrace("T");
        acIdsBum.setSpcTrace("T");
        acIdsBum.setSprTrace("T");
        acIdsBum.setSrTrace("T");
        acIdsBum.setChTrace("T");
        acIdsBum.setTmTrace("T");
        acIdsBum.setAcTrace("T");
        acIdsBum.setDmTrace("T");
        acIdsBum.setPsTrace("T");
        acIdsBum.setAllowBuAccess("T");
        acIdsBum.setShowPartCost("F");
        acIdsBum.setPrintPartCost("F");
        acIdsBum.setProjectAccess("D");
    }
     
    @Transactional
    public List<GtType> getToolForBuCreate() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtType.class);
        //unknown why max rev was being called
//        cr.setProjection(Projections.projectionList()
//            .add(Projections.groupProperty("gtTypePk"))
//            .add(Projections.max("typeRev")));
        List<GtType> response = cr.list();
        return response;
    }
}

