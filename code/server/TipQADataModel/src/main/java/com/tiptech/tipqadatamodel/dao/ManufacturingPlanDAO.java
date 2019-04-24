// LINT_TAG 132F264F495B81164350E43FDCDB056CD69E67BD597E422D099C91BC0E4A1666
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;


@Repository(value = "ManufacturingPlanDAO")
@Transactional
public class ManufacturingPlanDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<ManufacturingPlanDTO> getManufacturingPlanQueryList(QueryOptionsDTO qOptions, String rStatus, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(4096);
        addManufacturingPlanDTOSelectString(sql);
        
        for(SelectDTO s : qOptions.getSelects()) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");
        
        sql.append("        FROM G_MANUFACTURING_PLAN");
        addManufacturingPlanDTOJoinString(sql);
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        
        sql.append("        WHERE G_MANUFACTURING_PLAN.BUSINESS_UNIT = :businessUnit");
        sql.append("        AND G_MANUFACTURING_PLAN.R_STATUS = :rStatus ");
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("rStatus", rStatus);
        query.setParameterList("businessUnitList", businessUnitList);
        
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        List<ManufacturingPlanDTO> response = new ArrayList();
        queryResponse.stream().map((element) -> new ManufacturingPlanDTO(element)).forEachOrdered((manufacturingPlanDTO) -> {
            response.add(manufacturingPlanDTO);
        });
        
        return response;
    }
    
    public ManufacturingPlanDTO getLatestManufacturingPlan(long planNumber, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(4096);
        addManufacturingPlanDTOSelectString(sql);
        sql.append("        FROM G_MANUFACTURING_PLAN");
        addManufacturingPlanDTOJoinString(sql);
        sql.append("        WHERE G_MANUFACTURING_PLAN.BUSINESS_UNIT = :businessUnit");
        sql.append("        AND G_MANUFACTURING_PLAN.PLAN_NUMBER = :planNumber");
        sql.append("        ORDER BY G_MANUFACTURING_PLAN.PLAN_REVISION DESC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("planNumber", planNumber);
        query.setParameter("businessUnitList", businessUnitList);
        
        List<Objects[]> elements = query.list();
        
        ManufacturingPlanDTO manufacturingPlan = null;
        if(elements != null && elements.size() > 0) {
            manufacturingPlan = new ManufacturingPlanDTO(elements.get(0));
        }
        
        return manufacturingPlan;
    }
    
    private void addManufacturingPlanDTOSelectString(StringBuilder sql) {
        sql.append("SELECT G_MANUFACTURING_PLAN.G_MANUFACTURING_PLAN_PK,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_NUMBER,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_REVISION,");
        sql.append("        G_MANUFACTURING_PLAN.PART_NUMBER,");
        sql.append("        G_MANUFACTURING_PLAN.PART_REVISION,");
        sql.append("        G_MANUFACTURING_PLAN.PRIOR_PLAN_ON_HOLD,");
        sql.append("        G_MANUFACTURING_PLAN.AUDIT_REVISION,");
        sql.append("        G_MANUFACTURING_PLAN.R_STATUS,");
        sql.append("        G_MANUFACTURING_PLAN.CHANGE_COMMENTS_MTSN,");
        sql.append("        G_MANUFACTURING_PLAN.CHANGE_COMMENTS_ATTACHMENT_GRP,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_COMMENTS_MTSN,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_COMMENTS_ATTACHMENT_GRP,");
        sql.append("        G_MANUFACTURING_PLAN.BUSINESS_UNIT,");
        sql.append("        G_MANUFACTURING_PLAN.PLAN_APPROVAL_STATUS,");
        sql.append("        G_MANUFACTURING_PLAN.PLANNING_TYPE,");
        sql.append("        G_MANUFACTURING_PLAN.WHO_MODIFIED,");
        sql.append("        G_MANUFACTURING_PLAN.DATE_MODIFIED,");
        sql.append("		G_ITEM_MASTER.PART_DESC,");
        sql.append("		G_ITEM_MASTER.PART_PLANNER,");
        sql.append("		G_ITEM_MASTER.PART_GROUP,");
        sql.append("		G_ITEM_MASTER.PROD_GROUP,");
        sql.append("		G_ITEM_MASTER.MODEL_NUMBER,");
        sql.append("		G_ITEM_MASTER.COMM_REF_NUM,");
        sql.append("		G_ITEM_MASTER.MSDS_NUMBER,");
        sql.append("		G_ITEM_MASTER_EXT.PLANNING_APPROVAL_TYPE,");
        sql.append("		G_ROUTE_CODE.ROUTE_CODE,");
        sql.append("		G_ROUTE_CODE.ROUTE_NUMBER,");
        sql.append("		G_ROUTE_CODE.ALTERNATE");
    }
    
    private void addManufacturingPlanDTOJoinString(StringBuilder sql) {
        sql.append("        LEFT JOIN G_ITEM_MASTER");
        sql.append("		ON G_ITEM_MASTER.PART_NUMBER = G_MANUFACTURING_PLAN.PART_NUMBER");
        sql.append("		AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("		LEFT JOIN G_ITEM_MASTER_EXT");
        sql.append("		ON G_ITEM_MASTER_EXT.PART_NUMBER = G_MANUFACTURING_PLAN.PART_NUMBER");
        sql.append("		AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :businessUnitList )");
        sql.append("		LEFT JOIN G_ROUTE_CODE");
        sql.append("		ON G_ROUTE_CODE.PLAN_NUMBER = G_MANUFACTURING_PLAN.PLAN_NUMBER");
        sql.append("		AND G_ROUTE_CODE.PLAN_REVISION = G_MANUFACTURING_PLAN.PLAN_REVISION");
        sql.append("		AND G_ROUTE_CODE.BUSINESS_UNIT IN ( :businessUnitList )");
    }
    
    public long getNextManufacturingPlanNumber(String businessUnit) {
        ZNextId zNextId;
        zNextId = getNext("G_MANUFACTURING_PLAN", businessUnit, "PLAN_NUMBER");
        long planNumber = zNextId.getNextId();
        return planNumber;
    }
}
