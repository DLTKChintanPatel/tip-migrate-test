package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.MasterBUDTO;
import com.tiptech.tipqadatamodel.dto.ChildBUDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "BusinessUnitDAO")
@Transactional
public class BusinessUnitDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    DateUtils dateUtils;    

    public AcIdsBum getAcIdsBum(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIdsBum.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        AcIdsBum acIdsBum = (AcIdsBum) cr.uniqueResult();
        return acIdsBum;
    }

    public AcIds getAcIds(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginid", loginId));
        AcIds acIds = (AcIds) cr.uniqueResult();
        return acIds;

    }
    
    public AcIds getLoginAlias(String alias) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginidAlias", alias));
        cr.add(Restrictions.eq("RStatus", "A"));
        AcIds acIds = (AcIds) cr.uniqueResult();
        return acIds;        
    }

    public GBusinessUnit getGBusinessUnit(String businessUnit) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        GBusinessUnit gBusinessUnit = (GBusinessUnit) cr.uniqueResult();
        return gBusinessUnit;
    }
    
    public List<GBusinessUnit> getGBusinessUnitChildren(String parentUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("parentBu", parentUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GBusinessUnit> children = cr.list();
        return children;
    }
    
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
        query.setParameterList("secGroup", groupList);
        List<String> response = query.list();
        response.add(parentBU);
        return response;
    }
    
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
    
    
    public List<MasterBUDTO> getBU(String loginId) {
        
        List<MasterBUDTO> response = new ArrayList();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("select BUSINESS_UNIT, PARENT_BU, BUSINESS_UNIT_DESC, BU_IS_MASTER_BU  from g_business_unit where r_status = 'A' and business_unit in (select business_unit from ac_ids_bum where LOGINID = :loginId and allow_bu_access = 'T')");
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("loginId", loginId);
        List<Object[]> QueryResult = query.list();
        MasterBUDTO masterBUList = null;
        
        
        StringBuilder sql_sub_query = new StringBuilder(2048);
             sql_sub_query.append("select BUSINESS_UNIT, PARENT_BU, BUSINESS_UNIT_DESC, BU_IS_MASTER_BU from g_business_unit where r_status = 'A' and parent_bu = :BU and BU_IS_MASTER_BU = 'F' and business_unit in (select business_unit from ac_ids_bum where LOGINID = :loginId and allow_bu_access = 'T')");
        
        
        for(Object[] record : QueryResult){
                masterBUList = new MasterBUDTO();
                masterBUList.updateObject(record);
                
                SQLQuery query1 = session.createSQLQuery(sql_sub_query.toString());
                
                //Add parameters in:
                query1.setParameter("BU", record[0]);
                query1.setParameter("loginId", loginId);
                
                List<ChildBUDTO> ChildBUResponse = new ArrayList();
                
                List<Object[]> subQueryResponse = query1.list();
                
                ChildBUDTO ChildBUList = null;
                
                for(Object[] sub_record : subQueryResponse){
                    ChildBUList = new ChildBUDTO();
                    ChildBUList.updateObject(sub_record);
                    ChildBUResponse.add(ChildBUList);
                }
                
                masterBUList.setChildBU(ChildBUResponse);
                
                response.add(masterBUList);
        }
        return response;
        
    }
    
    //If businessUnit is standalone or Local Business Unit, it returns back the same businessUnit
    //If businessUnit is MBU, it returns all the childrens of the MBU and not the MBU.
    public List<String> getChildBusinessUnits(String businessUnit) {
        
        Session session = sessionFactory.getCurrentSession();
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
    
}

