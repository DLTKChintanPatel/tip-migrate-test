//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.TraceableConfigurationListDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "TraceableConfigurationListDAO")
@Transactional
public class TraceableConfigurationListDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(TraceableConfigurationListDAO.class);
    
    public List<TraceableConfigurationListDTO> getTraceableConfigurationList(String businessUnit, String masterBusinessUnit, String orderNum, String serials, Boolean isSerialized) throws Exception{
        if (businessUnit == null || orderNum == null){
            return null;//Malformed input.
        }
        if(serials != null){
          serials = serials.trim();  
        }
        masterBusinessUnit = ((masterBusinessUnit == null) ? "" : masterBusinessUnit);
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SN_UPPER_LEVEL.UL_SERIAL_NUMBER, SN_UPPER_LEVEL.UL_OPERATION, SN_UPPER_LEVEL.IS_CONFIG_COMPLETE, SN_UPPER_LEVEL.DEVICE_APPROVED, SN_UPPER_LEVEL.DATE_MODIFIED, SN_UPPER_LEVEL.WHO_MODIFIED, SN_UPPER_LEVEL.UL_PART_NUMBER, G_ITEM_MASTER.PART_DESC, SN_UPPER_LEVEL.UL_LOT_CODE \n");
        sql.append("FROM SN_UPPER_LEVEL, G_ITEM_MASTER \n");
        sql.append("WHERE (SN_UPPER_LEVEL.UL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER) \n");
        sql.append("AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("AND (SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit) \n");
        if(isSerialized){
            sql.append("AND (SN_UPPER_LEVEL.WORK_ORDER = :orderNum) \n");
        }
        else{
            sql.append("AND (SN_UPPER_LEVEL.UL_LOT_CODE = :orderNum) \n");
        }
        if(isSerialized){
            if (serials.length() > 0) { 
                sql.append("AND (SN_UPPER_LEVEL.UL_SERIAL_NUMBER IN (").append(serials).append(")) ");
            }  
        }
        sql.append(" AND (SN_UPPER_LEVEL.R_STATUS = 'A') ");
        if(isSerialized){
            sql.append("ORDER BY SN_UPPER_LEVEL.UL_PART_NUMBER, SN_UPPER_LEVEL.UL_SERIAL_NUMBER ");
        }
        else{
            sql.append("ORDER BY SN_UPPER_LEVEL.UL_PART_NUMBER, SN_UPPER_LEVEL.UL_LOT_CODE ");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("orderNum", orderNum);
        
        logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
        logger.log(Level.DEBUG, 
                " BUSINESS_UNIT ==>" + businessUnit + " MBU ==>" + masterBusinessUnit + " orderNum ==>"+ orderNum);
        
        List<Object[]> queryResponse = query.list();
        List<TraceableConfigurationListDTO> response = new ArrayList();
        for (Object[] record : queryResponse){
            response.add(new TraceableConfigurationListDTO(record));
        }
        return response;
    }
    
    public void saveOrUpdateSnLowerLevel(SnLowerLevel snLowerLevel)throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(snLowerLevel);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    public SnLowerLevel getSnLowerLevel(String businessUnit, long llsn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnLowerLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("llsn", llsn));
        SnLowerLevel snLowerLevel = (SnLowerLevel)cr.uniqueResult();
        return snLowerLevel;
    }
    
    public long getLlsn(String businessUnit){
        ZNextId zNextIdLlsn;
        zNextIdLlsn = getNext("SN_LOWER_LEVEL", businessUnit, "LLSN");
        long llsn = zNextIdLlsn.getNextId();
        return llsn;
    }
    
    public long getComponentId(String businessUnit){
        ZNextId zNextIdComponentId;
        zNextIdComponentId= getNext("SN_LOWER_LEVEL", businessUnit, "COMPONENT_ID");
        long componentId = zNextIdComponentId.getNextId();
        return componentId;
    }

    public String checkWOasLotCode(String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select WORK_ORDER_AS_LOT_CODE from G_BUSINESS_UNIT \n");
        sql.append("where BUSINESS_UNIT = :businessUnit and R_STATUS = 'A' \n");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
        
        List<String> workOrderAsLotCode = query.list();
        String flagValue = (workOrderAsLotCode.size() > 0) ? workOrderAsLotCode.get(0): null;
        return flagValue;
        
    }
  
    public SnPwadmin getSnPwadmin(String businessUnit, List<String> securityGroupsList) throws Exception {
        if (businessUnit == null || securityGroupsList == null){
            return null;//Malformed input.
        }
        StringBuilder securityGroups = new StringBuilder(2048);   
        for (int i=0; i<securityGroupsList.size(); i++){
            if (i<securityGroupsList.size()-1){
                securityGroups.append("'").append(securityGroupsList.get(i)).append("', ");
            } else {
                securityGroups.append("'").append(securityGroupsList.get(i)).append("'");
            }
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT * \n");
        //sql.append("SELECT ALLOW_EDIT_KEY_TASK_DATA, ALLOW_DOCUMENT_CREATION, ALW_REASSIGN, ALLOW_PROC_WCL \n");
        sql.append("FROM SN_PWADMIN \n");
        sql.append("WHERE (SECURITY_GROUP IN (").append(securityGroups).append(")) and (BUSINESS_UNIT = :businessUnit) \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add class and parameters in:
        query.addEntity(SnPwadmin.class);
        query.setParameter("businessUnit", businessUnit);
        //Execute query:
        List<SnPwadmin> snPwadminList = query.list();
        //Consolidate results:
        SnPwadmin consolidatedAdmin = PropertyHelper.consolidateSecurityProperties(snPwadminList, SnPwadmin.class);
        return consolidatedAdmin;
    }
}
