// LINT_TAG B2A39B61968BB0C47D761839590439F44A0FB694A8A1E7BAC031DDB42C0A9D1E
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.domain.CH5WhyPopup;
import com.tiptech.tipqadatamodel.dto.Get5WhyPopupRequestDTO;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

@Repository(value = "CodeMaintenanceUtilDAO")
@Transactional
public class CodeMaintenanceUtilDAO extends BaseDAO {
    
    @Autowired
    SessionFactory sessionFactory;
    
    public <T> T querySingleCode(Class<T> domain, String propertyName, Object propertyValue, Object businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, propertyName, propertyValue));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return querySingle(domain, conditions);
    }

    public <T> T querySingleWithCompositeKeyField(Class<T> domain, String propertyName, Object propertyValue, Object businessUnit, String compositeIdName) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, propertyName, propertyValue, compositeIdName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit, compositeIdName));
        return querySingle(domain, conditions);
    }


    public <T> List<T> queryCode(Class<T> domain, String propertyName, Object propertyValue, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, propertyName, propertyValue));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        List<T> result = queryList(domain, conditions);
        return result;
    }
    
    public <T> List<T> queryCodeWithCompositeKeyField(Class<T> domain, String propertyName, Object propertyValue, List<String> businessUnitList, String compositeKeyFieldName,
                                                      boolean isPropertyPartOfCompositeKey) {
        List<QueryCondition> conditions = new ArrayList<>();
        if(isPropertyPartOfCompositeKey) {
            conditions.add(new QueryCondition(ConditionType.EQ, propertyName, propertyValue, compositeKeyFieldName));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, propertyName, propertyValue));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList, compositeKeyFieldName));
        return queryList(domain, conditions);
    }
    
    public <T> List<T> queryWithMultipleProperty(Class<T> domain, Map<String, String> propertyPair, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        for (Map.Entry propertyValue : propertyPair.entrySet()) {
            conditions.add(new QueryCondition(ConditionType.EQ, (String) propertyValue.getKey(), propertyValue.getValue()));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        List<T> result = queryList(domain, conditions);
        return result;
    }

    public <T> T get5WhyPopupData(Get5WhyPopupRequestDTO request, Class<T> domain, String snFieldName, String letterFieldName) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, snFieldName, request.getModulesn()));
        if(request.getLetter() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, letterFieldName, request.getLetter()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, letterFieldName, null));
        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));
        List<T> popUpList = queryList(domain, conditions, orderConditions);
        T response = null;
        if(popUpList != null && !popUpList.isEmpty()) {
            response = popUpList.get(0);
        }
        return response;
    }

    public <T> List<T> get5WhyPopupData(long moduleSn, Class<T> domain, String businessUnit, String snFieldName) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, snFieldName, moduleSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));
        List<T> popUpList = queryList(domain, conditions, orderConditions);
        return popUpList;
    }

 public List<CH5WhyPopup> get5WhyPopupDataForAuditTrail(Get5WhyPopupRequestDTO request) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", request.getModulesn()));
        if(request.getLetter() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "chLetter", request.getLetter()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "chLetter", null));
        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));
        List<CH5WhyPopup> popUpList = queryList(CH5WhyPopup.class, conditions, orderConditions);
        List<CH5WhyPopup> response = popUpList;
        return response;
    }


 public <T> List<T> get5WhyPopupDataForAuditTrail(Get5WhyPopupRequestDTO request, Class<T> domain, String snFieldName, String letterFieldName) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, snFieldName, request.getModulesn()));
        if(request.getLetter() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, letterFieldName, request.getLetter()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, letterFieldName, null));
        }
        if (!request.getFromAuditTrail()) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", request.getrStatus()));
        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateModified"));
        List<T> popUpList = queryList(domain, conditions, orderConditions);
        List<T> response = popUpList;

        return response;
    }

    public <T> List<T> getTipPopupData(Class<T> domain, Map<String, Object> propertyPair,
                                       String snFieldName, long moduleSn) {
        return this.getTipPopupData(domain, propertyPair, snFieldName, moduleSn, null);
    }

    public <T> List<T> getTipPopupData(Class<T> domain, Map<String, Object> propertyPair,
                                       String snFieldName, long moduleSn, Map<String, OrderType>orderByPair) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, snFieldName, moduleSn));
        for (Map.Entry<String, Object> propertyValue : propertyPair.entrySet()) {
            Object value = propertyValue.getValue();
            if (value != null) {
                if (value instanceof Number) {
                    conditions.add(new QueryCondition(ConditionType.EQ, (String) propertyValue.getKey(), (Number) value));
                } else if (value instanceof String) {
                    conditions.add(new QueryCondition(ConditionType.EQ, (String) propertyValue.getKey(), (String) value));
                } else {
                    throw new IllegalArgumentException("Unsupported property value type: " + value.getClass());
                }
            }
        }

        if(orderByPair != null) {
            for (Map.Entry<String, OrderType> order: orderByPair.entrySet()) {
                orderConditions.add(new OrderCondition(order.getValue(), order.getKey()));
            }
        }

        if(ListUtils.isListNullOrEmpty(orderConditions)) {
            return queryList(domain, conditions);
        } else {
            return queryList(domain, conditions, orderConditions);
        }
    }

    public String getNcCountsSubQuerySql(boolean isOperationStepSpecificNC, String cteName) {
        String lockString = "";
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            lockString = " WITH (NOLOCK) ";
        }
        if(cteName == null) {
            cteName = "OpenNcCounts";
        }
        StringBuilder sb = new StringBuilder();
        sb.append(cteName + " AS (\n")
          .append("    SELECT \n")
          .append("        WORK_ORDER,\n")
          .append("        BUSINESS_UNIT");

        if (isOperationStepSpecificNC) {
            sb.append(",\n")
              .append("        OPERATION_CODE,\n")
              .append("        STEP_ORDER,\n")
              .append("        STEP_ORDER_SUB");
        }

        sb.append(",\n")
          .append("        SUM(CASE WHEN NC_STATUS <> 'CLS' \n")
          .append("                 AND NC_STATUS <> 'VD'\n")
          .append("                 THEN 1 ELSE 0 END) as OPEN_COUNT\n")
          .append("    FROM NONCONFORM\n")
          .append(lockString)
          .append("    WHERE BUSINESS_UNIT IN (:buList)\n")
          .append("    GROUP BY \n")
          .append("        WORK_ORDER,\n")
          .append("        BUSINESS_UNIT");

        if (isOperationStepSpecificNC) {
            sb.append(",\n")
              .append("        OPERATION_CODE,\n")
              .append("        STEP_ORDER,\n")
              .append("        STEP_ORDER_SUB");
        }
        sb.append("\n)\n");

        return sb.toString();

    }

    public String getNcCountsJoinSql(boolean isOperationStepSpecificNC, String cteName) {
        if(cteName == null) {
            cteName = "OpenNcCounts";
        }
        StringBuilder sb = new StringBuilder();
        sb.append("LEFT JOIN "+cteName+" onc ON\n")
          .append("    onc.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER\n")
          .append("    AND onc.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT\n");

        if (isOperationStepSpecificNC) {
            sb.append("    AND onc.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE\n")
              .append("    AND onc.STEP_ORDER = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER\n")
              .append("    AND onc.STEP_ORDER_SUB = G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB\n");
        }

        return sb.toString();
    }
}
