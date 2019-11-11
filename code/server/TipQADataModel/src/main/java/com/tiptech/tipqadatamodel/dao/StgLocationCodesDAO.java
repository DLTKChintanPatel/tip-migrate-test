// LINT_TAG 3869CE007C0A46960B3077E95368183E8EA3C7868A48456F806812222DC1307E
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgLocationCodes;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.List;

@Repository(value = "StgLocationCodesDAO")
@Transactional
public class StgLocationCodesDAO {
    final static Logger logger = LogManager.getLogger(StgLocationCodesDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public Boolean saveLocationCodes(StgLocationCodes locationCodes, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            validateLocationCode(locationCodes,logId,agentInfo);
            if(locationCodes.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if(isNewRecord) {
                    session.save(locationCodes);
                }
                else {
                    session.update(locationCodes);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Location Code: " +  locationCodes.getLocationCode(), logs);
            }
            response = true;
        }
        catch (Exception e) {
            logs.add(new AgentLogDTO(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION.getValue(),
                    "Saved Location Code: " + locationCodes.getLocationCode() + "; Exception: " + e.getMessage()));

            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        finally {
            session.close();
        }
        return  response;
    }

    List<StgLocationCodes> getLocationCodes(String businessUnit) throws Exception{
        Transaction tx = null;
        Session session = null;
        List<StgLocationCodes> response;
        try{
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            Criteria cr = session.createCriteria(StgLocationCodes.class);
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("rStatus", "A"));
            String transType[] = {"A", "U", "D"};
            cr.add(Restrictions.in("transType", transType));
            response =(List<StgLocationCodes>) cr.list();
            tx.commit();
        }catch(Exception e){
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }finally{
            if(session != null){
                session.close();
            } 
        }
        return  response;
    }

    StgLocationCodes getLocationById(long locationId) throws Exception {
        Transaction tx = null;
        Session session = null;
        StgLocationCodes stgLocationCode = null;
        try{
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            Criteria cr = session.createCriteria(StgLocationCodes.class);
            cr.add(Restrictions.eq("locationId",locationId));
            //cr.add(Restrictions.eq("rStatus","A"));
            cr.addOrder(Order.desc("hostLastImportDate"));
            List<StgLocationCodes> locationCodes = cr.list();
            if(!locationCodes.isEmpty()) {
                stgLocationCode = locationCodes.get(0);
            }
            tx.commit();
        }catch(Exception e){
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }finally{
            if(session!=null){
               session.close();
            }
        }
        return stgLocationCode;
    }

    private void validateLocationCode(StgLocationCodes locationCodes, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        locationCodes.setBusinessUnit(locationCodes.validate("BUSINESS_UNIT", locationCodes.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        locationCodes.setLocationCode(locationCodes.validate("LOCATION_CODE", locationCodes.getLocationCode(), 60, true, logId, agentInfo, agentLog));
        locationCodes.setLocationCodeDesc(locationCodes.validate("LOCATION_CODE_DESC", locationCodes.getLocationCodeDesc(), 120, false, logId, agentInfo, agentLog));
        locationCodes.setrStatus(locationCodes.validate("R_STATUS", locationCodes.getrStatus(), 1, true, logId, agentInfo, agentLog));
        locationCodes.setTransType(locationCodes.validate("TRANS_TYPE", locationCodes.getTransType(), 1, true, logId, agentInfo, agentLog));
        locationCodes.setAppliesToRi(locationCodes.validate("APPLIES_TO_RI", locationCodes.getAppliesToRi(), 1, true, logId, agentInfo, agentLog));
        locationCodes.setHostMrpType(locationCodes.validate("HOST_MRP_TYPE", locationCodes.getHostMrpType(), 12, false, logId, agentInfo, agentLog));
        locationCodes.setHostOrganization(locationCodes.validate("HOST_ORGANIZATION", locationCodes.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
    }

}
