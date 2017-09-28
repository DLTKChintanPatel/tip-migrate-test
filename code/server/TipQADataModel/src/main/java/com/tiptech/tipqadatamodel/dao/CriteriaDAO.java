//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiClauseToCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommToCrit;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.facade.CriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.CriteriaIntfc;
import com.tiptech.tipqadatamodel.domain.facade.RiCommCritIntfc;
import com.tiptech.tipqadatamodel.dto.CommonCriteriaLookupDTO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "CriteriaDAO")
@Transactional
public class CriteriaDAO extends BaseDAO{
    
    public List<CommonCriteriaLookupDTO> lookupCommonCriteria(String businessUnit, String masterBusinessUnit) throws Exception{
        List<CommonCriteriaLookupDTO> response = new ArrayList();
        if (businessUnit != null){
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT CRIT_CODE, CRIT_DESC, BUSINESS_UNIT, MAX(CRIT_REV) \n");
            sql.append("FROM IP_COMM_CRIT_HIST \n");
            sql.append("WHERE CRIT_CODE IS NOT NULL \n");
            sql.append("AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit) \n");
            sql.append("AND CRIT_STATUS = 'A' \n");
            sql.append("GROUP BY CRIT_CODE, BUSINESS_UNIT, CRIT_DESC ORDER BY CRIT_CODE \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("masterBusinessUnit", masterBusinessUnit);
            //Execute query and get response:
            List<Object[]> queryResponseList = query.list();
            //Convert query response to return type:
            for (Object[] queryResponse : queryResponseList) {
                response.add(new CommonCriteriaLookupDTO(queryResponse));
            }
        }
        return response;
    }
    
    public SingleCommonCriteriaLookupDTO lookupSingleCommonCriteria(
            String businessUnit, String critCode, Long critRev){
        SingleCommonCriteriaLookupDTO response = new SingleCommonCriteriaLookupDTO(null);
        if (businessUnit != null && critCode != null){
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT CRIT_CODE, CRIT_REV, CRIT_DESC, BUSINESS_UNIT, MEASUREMENT_REQ, SPEC_MIN, SPEC_MAX, TARGET, PLAN_CODE, PERCENT_QTY, INST_MTSN, SKILL_LEVEL, ATTACHMENT_GRP, MEASUREMENT_TYPE, TOLERANCE_TYPE, PRELOAD_QTY_TYPE, NUMBER_ROWS_PER_PIECE, ATTACHMENT_GRP_VIEWABLE \n");
            sql.append("FROM IP_COMM_CRIT_HIST \n");
            sql.append("WHERE CRIT_CODE = :critCode  \n");
            sql.append("AND BUSINESS_UNIT = :businessUnit \n");
            sql.append("AND CRIT_STATUS = 'A' \n");
            sql.append("AND CRIT_REV = :critRev \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("critCode", critCode);
            query.setParameter("critRev", critRev);
            //Execute query and get response:
            Object[] queryResponse = (Object[])query.uniqueResult();
            response = new SingleCommonCriteriaLookupDTO(queryResponse);
        }
        return response;
    }
    
     public List<RiCommCrit>  getCriteriaByPG (String partGroup, String businessUnit, String criteriaCert){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiCommCrit.class);
            DetachedCriteria detachedCr = DetachedCriteria.forClass(RiPgrpToCrit.class);
            detachedCr.add(Restrictions.eq("businessUnit", businessUnit));
            detachedCr.add(Restrictions.eq("partGroup", partGroup));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("critCode")));
            cr.add(Subqueries.propertyIn("critCode", detachedCr));    
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("sourceInsp", "T"));
        if("T".equals(criteriaCert)){
            cr.add(Restrictions.eq("appliesToCertify", "T"));
        }
        cr.add(Restrictions.eq("critStatus", "A"));
        List<RiCommCrit> siComnPgrpCrit = cr.list();   
        return siComnPgrpCrit;
      }
     
      public List<RiCommCrit>  getCriteriaByClause ( List clauseCodesList, String businessUnit, String criteriaCert){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiCommCrit.class);
            DetachedCriteria detachedCr = DetachedCriteria.forClass(RiClauseToCrit.class);
            detachedCr.add(Restrictions.eq("businessUnit", businessUnit));
            detachedCr.add(Restrictions.in("clauseCode", clauseCodesList));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("critCode")));
            cr.add(Subqueries.propertyIn("critCode", detachedCr));    
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("sourceInsp", "T"));
        if("T".equals(criteriaCert)){
            cr.add(Restrictions.eq("appliesToCertify", "T"));
        }
        cr.add(Restrictions.eq("critStatus", "A"));
        List<RiCommCrit> siComnPgrpCrit = cr.list();   
        return siComnPgrpCrit;
      }
      
       public List<RiCommCrit>  getCriteriaByComm ( String commRefNum, String businessUnit, String criteriaCert){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiCommCrit.class);
            DetachedCriteria detachedCr = DetachedCriteria.forClass(RiCommToCrit.class);
            detachedCr.add(Restrictions.eq("businessUnit", businessUnit));
            detachedCr.add(Restrictions.eq("commRefNum", commRefNum));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("critCode")));
            cr.add(Subqueries.propertyIn("critCode", detachedCr));    
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("sourceInsp", "T"));
        if("T".equals(criteriaCert)){
            cr.add(Restrictions.eq("appliesToCertify", "T"));
        }
        cr.add(Restrictions.eq("critStatus", "A"));
        List<RiCommCrit> siComnPgrpCrit = cr.list();   
        return siComnPgrpCrit;
      }
       
       public  List<RiCriteria> getSpecificCrit(String businessUnit,String supplier, String partNumber,long poLine, String poNumber, String partRevision ,String ignorePartRev){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(RiCriteria.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("supplier", supplier));
       cr.add(Restrictions.eq("partNumber", partNumber));
       cr.add(Restrictions.eq("critStatus", "A"));
       cr.add(Restrictions.eq("sourceInsp", "T"));
       cr.add(Restrictions.eq("poLine", poLine));
       cr.add(Restrictions.eq("poNumber", poNumber));
       if("F".equals(ignorePartRev)){
        cr.add(Restrictions.eq("partRevision", partRevision));
       }
        List<RiCriteria> siSuppRecord =  cr.list();
       return siSuppRecord;
    }
       
      public RiCommCritIntfc getDefaultCrit(String businessUnit){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(RiCriteria.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("critCode", "DFLT"));
       cr.add(Restrictions.eq("critStatus", "A"));
       cr.add(Restrictions.eq("sourceInsp", "T"));
       RiCommCritIntfc siSuppRecord = (RiCommCritIntfc) cr.uniqueResult();
       return siSuppRecord;
    }
    
}
