// LINT_TAG 103656092FA41A1B209F63B9B4D9DF28BD4E298852D8BE76693EB2C012116198
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.StandardDispDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "StandardDispDAO")
@Transactional
//JPC 3/7/16 ID#31955 Standard Disposition.
public class StandardDispDAO extends BaseDAO {

    public List<StandardDispDTO> getStandardDisp(List<String> businessUnits, boolean useNcFactoryRelationship, String factoryCode) throws Exception{
        if (businessUnits == null){
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query;
        List<StandardDispDTO> response = new ArrayList();
        if (useNcFactoryRelationship) {
            sql.append("SELECT G.SHORT_DESC, G.BUSINESS_UNIT, G.STAND_DISP_MTSN, G.ATTACHMENT_GRP, N.FACTORY_CODE ");
            sql.append("FROM G_STANDARD_DISP G, NC_STD_DSP_TO_FCT N ");
            sql.append("WHERE G.UNIQUESN = N.UNIQUESN AND N.FACTORY_CODE = :factoryCode ");
            sql.append("AND N.ORIG_BUSINESS_UNIT = G.BUSINESS_UNIT ");  //JPC 3/10/16 ID#31955 use ORIG_BUSINESS_UNIT as they key along with uniquesn.
            sql.append("AND G.BUSINESS_UNIT IN :businessUnits ");
            sql.append("ORDER BY N.FACTORY_CODE, G.SHORT_DESC");
            
            query = session.createSQLQuery(sql.toString());
            query.setParameter("factoryCode", factoryCode);
            query.setParameterList("businessUnits", businessUnits);
        } else {
            //Build the query string:
            sql.append("SELECT SHORT_DESC, BUSINESS_UNIT, STAND_DISP_MTSN, ATTACHMENT_GRP, '' as FACTORY_CODE \n");
            sql.append("FROM G_STANDARD_DISP ");
            sql.append("WHERE R_STATUS = 'A' ");
            sql.append("AND BUSINESS_UNIT IN :businessUnits ");
            sql.append("ORDER BY SHORT_DESC ");
            
            //Get current session and create query:
            query = session.createSQLQuery(sql.toString());
            
            //Add parameters in:
            query.setParameterList("businessUnits", businessUnits);
        }
        
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new StandardDispDTO(queryResponse));
        }            
        return response;
    }
    
    public List<GStandardDisp> getStandardDispositionList(List<String> buList, String RStatus, String shortDesc) throws Exception{
        if (buList == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardDisp.class);
        cr.add(Restrictions.in("businessUnit", buList));
        if(!StringHelper.isNullorEmpty(RStatus)){
            cr.add(Restrictions.eq("RStatus", RStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(shortDesc)){
            if(shortDesc.contains("%") || shortDesc.contains("_")){
                cr.add(Restrictions.like("shortDesc", shortDesc));
            }else{
                cr.add(Restrictions.eq("shortDesc", shortDesc));
            }
        }
        cr.addOrder(Order.asc("shortDesc"));
        List<GStandardDisp> gStandardDispeList = cr.list();  
        return gStandardDispeList;
    }
    
    public Long updateSaveStandardDisposition(GStandardDisp standardDisp, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        long uniquesn = 0;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                ZNextId zNextId = null;
                zNextId = getNext("G_STANDARD_DISP", standardDisp.getBusinessUnit(), "UNIQUESN");
                standardDisp.setUniquesn(zNextId.getNextId());
                uniquesn = zNextId.getNextId();
                standardDisp.setRStatus("A");
                session.save(standardDisp);
            }
            else{
                uniquesn = standardDisp.getUniquesn();
                session.update(standardDisp);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return uniquesn;
    }
    
    public GStandardDisp getStandardDisposition(String businessUnit, Long uniquesn) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardDisp.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("uniquesn", uniquesn));
        cr.add(Restrictions.eq("RStatus", "A"));
        GStandardDisp gStandardDispList = (GStandardDisp) cr.uniqueResult();  
        return gStandardDispList;
    }
    
    public GStandardDisp getStandardDisposition(List<String> businessUnit, String shortDesc) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GStandardDisp.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.ilike("shortDesc", shortDesc));
        GStandardDisp gStandardDispList = (GStandardDisp) cr.uniqueResult();  
        return gStandardDispList;
    }

    public List<GStandardDisp> getGStandardDispList(List<String> shortDescList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "shortDesc", shortDescList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GStandardDisp.class, conditions);
    }
}
