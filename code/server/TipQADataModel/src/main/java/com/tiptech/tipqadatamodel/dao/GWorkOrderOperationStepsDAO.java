// LINT_TAG 707A34EE255C06F893B02447A14DAA2B6745161F7E325168B0E398CFB30DC63F

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.FindFormGWorkOrderOperationStepsDTO;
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
        sql.append(" MAX( G_WORK_ORDER_OPERATION_STEPS.ROUTE_REV ) AS ROUTE_REV ");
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
        sql.append(" G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT ");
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
}
