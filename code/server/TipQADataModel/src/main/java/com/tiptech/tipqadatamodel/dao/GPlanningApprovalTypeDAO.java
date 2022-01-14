// LINT_TAG 45342E1A684F10AA2D79359CF5BF4BA95F7721F9DA53F66F47B3BAC5BBF757EC
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GPlanningApprovalType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GPlanningApprovalTypeListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "GPlanningApprovalTypeDAO")
@Transactional
public class GPlanningApprovalTypeDAO extends BaseDAO {
    public List<GPlanningApprovalType> getPlanningApprovalTypeList(GPlanningApprovalTypeListRequestDTO req, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();
        sql.append("SELECT DISTINCT \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.G_PLANNING_APPROVAL_TYPE_PK, \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.PLANNING_APPROVAL_TYPE, \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.PLANNING_APPROVAL_DESC, \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.R_STATUS, \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.BUSINESS_UNIT, \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.WHO_MODIFIED, \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.DATE_MODIFIED, \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.REQUIRE_COMPLETE_CM \n");
        sql.append("FROM \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE \n");
        sql.append("LEFT JOIN G_PLAN_APPR_TYPE_APPR_GRP ON \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.PLANNING_APPROVAL_TYPE = G_PLAN_APPR_TYPE_APPR_GRP.PLANNING_APPROVAL_TYPE \n");
        sql.append("AND G_PLANNING_APPROVAL_TYPE.BUSINESS_UNIT = G_PLAN_APPR_TYPE_APPR_GRP.BUSINESS_UNIT \n");
        sql.append("WHERE \n");
        sql.append("	G_PLANNING_APPROVAL_TYPE.BUSINESS_UNIT IN (:businessUnitList) \n");

        if(req.isActive()) {
            sql.append("	and G_PLANNING_APPROVAL_TYPE.R_STATUS = 'A' \n");
        } else {
            sql.append("	and G_PLANNING_APPROVAL_TYPE.R_STATUS = 'I' \n");
        }
        
        if(!StringHelper.isNullorEmpty(req.getRequireCompleteCm())) {
            sql.append("    and G_PLANNING_APPROVAL_TYPE.REQUIRE_COMPLETE_CM = :requireCompleteCm \n");
        }

        if(!StringHelper.isNullorEmpty(req.getApprovalType())){
            if(req.getApprovalType().contains("%")){
                sql.append("    and G_PLANNING_APPROVAL_TYPE.PLANNING_APPROVAL_TYPE like :approvalType \n");
            }
            else{
                sql.append("    and G_PLANNING_APPROVAL_TYPE.PLANNING_APPROVAL_TYPE = :approvalType \n");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getApprovalGroup())){
            if(req.getApprovalGroup().contains("%")){
                sql.append("    and G_PLAN_APPR_TYPE_APPR_GRP.APPROVAL_GROUP like :approvalGroup \n");
            }
            else{
                sql.append("    and G_PLAN_APPR_TYPE_APPR_GRP.APPROVAL_GROUP = :approvalGroup \n");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%")){
                sql.append("    and G_PLANNING_APPROVAL_TYPE.PLANNING_APPROVAL_DESC like :description \n");
            }
            else{
                sql.append("    and G_PLANNING_APPROVAL_TYPE.PLANNING_APPROVAL_DESC = :description \n");
            }
        }
        sql.append("    ORDER BY G_PLANNING_APPROVAL_TYPE.PLANNING_APPROVAL_TYPE \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if(!StringHelper.isNullorEmpty(req.getRequireCompleteCm())){
            query.setParameter("requireCompleteCm", req.getRequireCompleteCm());
        }
        if(!StringHelper.isNullorEmpty(req.getApprovalType())){
            query.setParameter("approvalType", req.getApprovalType());
        }
        if(!StringHelper.isNullorEmpty(req.getApprovalGroup())){
            query.setParameter("approvalGroup", req.getApprovalGroup());
        }
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            query.setParameter("description", req.getDescription());
        }

        List<GPlanningApprovalType> response = new ArrayList<>();
        
        List<Object[]> qlist = query.list();
        for ( Object item[] : qlist ){
            GPlanningApprovalType type = new GPlanningApprovalType();
            type.setgPlanningApprovalTypePk(item[0] != null ? ((BigDecimal) item[0]).longValue() : null);
            type.setPlanningApprovalType((String)item[1]);
            type.setPlanningApprovalDesc((String)item[2]);
            type.setrStatus((String)item[3]);
            type.setBusinessUnit((String)item[4]);
            type.setWhoModified((String)item[5]);
            type.setDateModified(item[6] != null ? (Date)item[6] : null);
            type.setRequireCompleteCm((String)item[7]);
            response.add(type);
        }
        return response;
    }

    public GPlanningApprovalType getGPlanningApprovalType(String planningApprovalType, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.LIKE, "planningApprovalType", planningApprovalType));
        GPlanningApprovalType response = querySingle(GPlanningApprovalType.class, conditions);
        return response;
    }

    public GPlanningApprovalType getGPlanningApprovalType(String planningApprovalType, List<String> businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.LIKE, "planningApprovalType", planningApprovalType));
        GPlanningApprovalType response = querySingle(GPlanningApprovalType.class, conditions);
        return response;
    }

    public List<GPlanningApprovalType> getGPlanningApprovalTypeList(String planningApprovalType, List<String> businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.LIKE, "planningApprovalType", planningApprovalType));
        List<GPlanningApprovalType> response = queryList(GPlanningApprovalType.class, conditions);
        return response;
    }

    public BaseDTO deleteOrReactivatePlannApprType(long plannApprPk) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gPlanningApprovalTypePk", plannApprPk));
        GPlanningApprovalType type = querySingle(GPlanningApprovalType.class, conditions);
        if (type != null) {
            GPlanningApprovalType record = type;
            if ("A".equals(record.getrStatus())) {
                record.setrStatus("I");
            } else {
                record.setrStatus("A");
            }
            session.update(record);
        } else {
            response.setMessage("PLANNING_APPROVAL_TYPE_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
