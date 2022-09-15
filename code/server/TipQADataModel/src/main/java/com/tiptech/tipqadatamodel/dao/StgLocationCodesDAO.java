// LINT_TAG 42DEA4A0B4193D7EDDDF7CD10BE9D23AD2A0ED1B03FF7BE2FD590382130202DC
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgLocationCodes;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
import java.util.Date;
import java.util.List;

@Repository(value = "StgLocationCodesDAO")
@Transactional
public class StgLocationCodesDAO {
    final static Logger logger = LogManager.getLogger(StgLocationCodesDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    public Boolean saveLocationCodes(StgLocationCodes locationCodes, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            validateLocationCode(locationCodes,logId,agentInfo, logs);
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: " +  locationCodes, logs);
            }
            response = true;
        }
        catch (Exception e) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,"Saved Location Code: " + locationCodes.getLocationCode() + "; Exception: " + e.getMessage());
            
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

    public List<StgLocationCodes> getLocationCodes(String businessUnit) {
        Session session = null;
        List<StgLocationCodes> response;
        session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgLocationCodes.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        response = (List<StgLocationCodes>) cr.list();
        return  response;
    }

    public StgLocationCodes getLocationById(long locationId, String businessUnit) throws Exception {
        Transaction tx = null;
        Session session = null;
        StgLocationCodes stgLocationCode = null;
        try{
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            Criteria cr = session.createCriteria(StgLocationCodes.class);
            cr.add(Restrictions.eq("locationId",locationId));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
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

    private void validateLocationCode(StgLocationCodes locationCodes, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(locationCodes, logId, agentInfo, currentTime, logs);
        locationCodes.validateAllStringColumns(validationDto);
    }

}
