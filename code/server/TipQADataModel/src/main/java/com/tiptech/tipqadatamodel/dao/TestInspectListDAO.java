// LINT_TAG F2FF5917E3153FC74E15AAACBD9BE2E4B8F81B3784F498BC2CAD05267DC6BF19
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.TestInspectDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;

import com.tiptech.tipqadatamodel.util.Query;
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

        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "operation", operationCode));

        if(!isNullorEmpty(stepOrder)){
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", Long.parseLong(stepOrder)));
        }
        if(!isNullorEmpty(stepOrderSub)){
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", Long.parseLong(stepOrderSub)));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (serials != null && !serials.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "serialnum", serials));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "snsn"));
        List<SnTransHist> queryResponse = queryList(SnTransHist.class, conditions, orderConditions, session);

        if(queryResponse != null) {
            queryResponse.stream().forEach((record) -> {
                response.add(new TestInspectDTO((SnTransHist) record));
            });
        }

        return response;
    }

    public List<TestInspectDTO> getTestInspectList( List<Long> snsnList ,List<String> businessUnits) {
        List<TestInspectDTO> response = new ArrayList();

        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "snsn", snsnList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<SnTransHist> queryResponse = queryList(SnTransHist.class, conditions, session);

        if(queryResponse != null) {
            queryResponse.stream().forEach((record) -> {
                response.add(new TestInspectDTO((SnTransHist) record));
            });
        }

        return response;
    }

    public SnTransHist getTestInspect( Long ncsn, String serialnum, String dateCode, String heatCode, String lotCode, List<String> businessUnits) {
        SnTransHist response = new SnTransHist();

        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));

        if(!isNullorEmpty(serialnum)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialnum));
        }
        if(!isNullorEmpty(dateCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dateCode", dateCode));
        }
        if(!isNullorEmpty(heatCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "heatCode", heatCode));
        }
        if(!isNullorEmpty(lotCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lotCode", lotCode));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        response = (SnTransHist) querySingle(session, SnTransHist.class, conditions);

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

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operation));

        if (planNumber == null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));

        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        }
        if (planNumber == null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<GOperationToSkill> queryResponse = queryList(GOperationToSkill.class, conditions, session);

        return queryResponse;
    }

}
