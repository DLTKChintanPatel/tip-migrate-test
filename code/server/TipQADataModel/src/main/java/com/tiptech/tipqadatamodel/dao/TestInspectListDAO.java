// LINT_TAG F2FF5917E3153FC74E15AAACBD9BE2E4B8F81B3784F498BC2CAD05267DC6BF19
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.TestInspectDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "TestInspectListDAO" )
@Transactional
public class TestInspectListDAO extends BaseDAO {

final static Logger logger = LogManager.getLogger(TestInspectListDAO.class); 

public List<TestInspectDTO> getTestInspectList(String workOrder, String operationCode, String stepOrder, String stepOrderSub, String businessUnit, String masterBusinessUnit, List<String> serials) {             
        List<TestInspectDTO> response = new ArrayList();
        
        Session session = sessionFactory.getCurrentSession();
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
        Criteria cr = session.createCriteria(SnTransHist.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.eq("operation", operationCode));
        if(!isNullorEmpty(stepOrder)){
            cr.add(Restrictions.eq("stepOrder", Long.parseLong(stepOrder)));
        }
        if(!isNullorEmpty(stepOrderSub)){
            cr.add(Restrictions.eq("stepOrderSub", Long.parseLong(stepOrderSub)));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (serials != null && !serials.isEmpty()) {
            cr.add(Restrictions.in("serialnum", serials));
        }
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.desc("snsn"));
        List<Object> queryResponse = cr.list();
        
        queryResponse.stream().forEach((record) -> {
            response.add(new TestInspectDTO((SnTransHist)record));
        });

        return response;
    }

    public List<TestInspectDTO> getTestInspectList( List<Long> snsn ,List<String> businessUnits) {
        List<TestInspectDTO> response = new ArrayList();

        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(SnTransHist.class);
        cr.add(Restrictions.in("snsn", snsn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<Object> queryResponse = cr.list();

        queryResponse.stream().forEach((record) -> {
            response.add(new TestInspectDTO((SnTransHist)record));
        });

        return response;
    }

    public SnTransHist getTestInspect( Long ncsn, String serialnum, String dateCode, String heatCode, String lotCode, List<String> businessUnits) {
        SnTransHist response = new SnTransHist();

        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(SnTransHist.class);
        cr.add(Restrictions.eq("ncsn", ncsn));
        if(!isNullorEmpty(serialnum)) {
            cr.add(Restrictions.eq("serialnum", serialnum));
        }
        if(!isNullorEmpty(dateCode)) {
            cr.add(Restrictions.eq("dateCode", dateCode));
        }
        if(!isNullorEmpty(heatCode)) {
            cr.add(Restrictions.eq("heatCode", heatCode));
        }
        if(!isNullorEmpty(lotCode)) {
            cr.add(Restrictions.eq("lotCode", lotCode));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));

        response = (SnTransHist) cr.uniqueResult();

        return response;
    }
  
    public List<GOperationToSkill> getGOperationToSkillList(String operation, String businessUnit, String masterBusinessUnit){
        return getGOperationToSkillList(operation, null, null, businessUnit, masterBusinessUnit);
    }
    public List<GOperationToSkill> getGOperationToSkillList(String operation, Long planNumber, Long planRevision, String businessUnit, String masterBusinessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
        Criteria cr = session.createCriteria(GOperationToSkill.class);
        cr.add(Restrictions.eq("operationCode", operation));
        if (planNumber == null) {
            cr.add(Restrictions.eq("planNumber", 0L));

        } else {
            cr.add(Restrictions.eq("planNumber", planNumber));
        }
        if (planNumber == null) {
            cr.add(Restrictions.eq("planRevision", 0L));
        } else {
            cr.add(Restrictions.eq("planRevision", planRevision));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GOperationToSkill> queryResponse = cr.list();
    
        return queryResponse;
    }

}
