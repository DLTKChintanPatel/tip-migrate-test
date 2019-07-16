// LINT_TAG D8497E01550E0194130DFD93106CFD2D306CBE30DD42F370CA0BC0D7CBED9E3A

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.FindFormGWorkOrderOperationStepsDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationResponseDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GWorkOrderOperationStepsDAO")
@Transactional
public class GWorkOrderOperationStepsDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<FindFormGWorkOrderOperationStepsDTO> getWorkOrderOperationStepsList(String workOrder, String operationCode, 
            String operationDesc, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(3000);
        sql.append(" SELECT G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, ");
        sql.append(" (SELECT G_OPERATION.OPERATION_DESC ");
        sql.append("  FROM G_OPERATION ");
        sql.append("  WHERE OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE ");
        sql.append("  AND BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT ");
        sql.append(" ) AS OPERATION_DESC, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT, ");
        sql.append(" MAX( G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV ) AS ROUTE_REV, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER ");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS ");
        sql.append(" LEFT JOIN G_OPERATION ");
        sql.append(" ON G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = G_OPERATION.OPERATION_CODE  ");
        sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_OPERATION.BUSINESS_UNIT ");
        sql.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT IN (:businessUnitList)");
        if(!isNullorEmpty(operationCode)){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE LIKE (:operationCode) ");
        }
        if(!isNullorEmpty(operationDesc)){
            sql.append(" AND G_OPERATION.OPERATION_DESC LIKE (:operationDesc) ");
        }
        if(!isNullorEmpty(workOrder)){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = (:workOrder) ");
        }
        sql.append(" GROUP BY G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB,");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT, G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER");
        sql.append(" ORDER BY G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(operationCode)){
            query.setParameter("operationCode", operationCode);
        }
        if(!isNullorEmpty(operationDesc)){
            query.setParameter("operationDesc", operationDesc);
        }
        query.setParameterList("businessUnitList", businessUnitList);
        
        List<Object[]> queryResponse = query.list();
        List<FindFormGWorkOrderOperationStepsDTO> response = new ArrayList<>();
        if(queryResponse != null && !queryResponse.isEmpty()){
            for(Object[] element : queryResponse){
                FindFormGWorkOrderOperationStepsDTO record = new FindFormGWorkOrderOperationStepsDTO(element);
                response.add(record);
            }
        }
        return response;
    }
    
    public WorkOrderOperationResponseDTO getWorkOrderOperationStepsRecord(
            String workOrder, String operationCode, 
            long stepOrder, long stepOrderSub, 
            String businessUnit) throws Exception {
        
        StringBuilder sql = new StringBuilder(3000);
        sql.append(" SELECT G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, ");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, ");
        sql.append(" MAX( G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV ) AS ROUTE_REV ");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS ");
        sql.append(" LEFT JOIN G_OPERATION ");
        sql.append(" ON G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = G_OPERATION.OPERATION_CODE  ");
        sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_OPERATION.BUSINESS_UNIT ");
        sql.append(" WHERE G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = :businessUnit");
        sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.R_STATUS = 'A'");
        if(!isNullorEmpty(workOrder)){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = (:workOrder) ");
        }
        if(!isNullorEmpty(operationCode)){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE LIKE (:operationCode) ");
        }
        if(stepOrder != 0L){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER = (:stepOrder) ");
        }
        if(stepOrderSub != 0L){
            sql.append(" AND G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB = (:stepOrderSub) ");
        }
        sql.append(" GROUP BY G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB,");
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER, G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT ");
        sql.append(" ORDER BY G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(operationCode)){
            query.setParameter("operationCode", operationCode);
        }
        if(stepOrder != 0L){
            query.setParameter("stepOrder", stepOrder);
        }
        if(stepOrderSub != 0L){
            query.setParameter("stepOrderSub", stepOrderSub);
        }
        
        query.setParameter("businessUnit", businessUnit);
        
        Object queryResponse = query.getSingleResult();
        WorkOrderOperationResponseDTO response = new WorkOrderOperationResponseDTO();
        if(queryResponse != null && queryResponse.getClass().isArray()) {
            Object[] objectArr = (Object[])queryResponse;
            response.setStepOrder((objectArr[0] == null) ? null : ((Number) objectArr[0]).longValue());
            response.setStepOrderSub((objectArr[1] == null) ? null : ((Number) objectArr[1]).longValue());
            response.setOperationCode((String)objectArr[2]);
            response.setWorkOrder((String)objectArr[3]);
        } else {
            response.setMessage("Invalid Routing Information Provided.");
        }

        return response;
    }
}
