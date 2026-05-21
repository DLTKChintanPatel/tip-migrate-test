// LINT_TAG 853280FA41D3B50D5301B5973866C9647C97F60C555C410E06594AA097A4CF33
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAgeHours;
import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.domain.GContractProgramRel;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocRel;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GFactoryOperationRel;
import com.tiptech.tipqadatamodel.domain.GFctryDfctRel;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;
import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GProcessToDefectRel;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectProgramRel;
import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.NcProLog;
import com.tiptech.tipqadatamodel.domain.NcProgramToLogin;
import com.tiptech.tipqadatamodel.domain.NcStdDspToFct;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.LocationFactoryRelDTO;
import com.tiptech.tipqadatamodel.dto.LocationWorkCenterRelDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralContractDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralDefectDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralDefectLocationDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralFactoryDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProcessDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProgramDataDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProjectDataDTO;
import com.tiptech.tipqadatamodel.dto.NcListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.ProcessAgentEscalationNcDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */
@Repository(value = "NonconformanceGeneralDAO")
@Transactional
public class NonconformanceGeneralDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private DateUtils dateUtils;

    public List<NcGeneralContractDataDTO> getContractList(String contract, List<String> businessUnits) {
        List<NcGeneralContractDataDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT CONTRACT, BUSINESS_UNIT \n");
        sql.append(" FROM G_PROJECT \n");
        if (!StringHelper.isNullorEmpty(contract)) {
            if (contract.contains("%") || contract.contains(" ")) {
                sql.append(" WHERE CONTRACT LIKE :contract \n");
            } else {
                sql.append(" WHERE CONTRACT = :contract \n");
            }
        } else {
            sql.append(" WHERE CONTRACT IS NOT NULL  \n");
        }
        sql.append(" AND (BUSINESS_UNIT IN :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" ORDER BY contract \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnits);
        if (!StringHelper.isNullorEmpty(contract)) {
            query.setParameter("contract", contract);
        }
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            NcGeneralContractDataDTO temp = new NcGeneralContractDataDTO();
            temp.setContract((String) item[0]);
            temp.setBusinessUnit((String) item[1]);
            response.add(temp);
        }
        return response;
    }

    public List<GContractLocationRel> getContractLocationData(String contract, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "contract", contract));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return queryList(GContractLocationRel.class, conditions);
    }

    public List<GContractLocationRel> validateContractLocationData(Session session, String contract, String locateCode, long GContractLocationRelPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"contract", contract));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ,"locateCode", locateCode));
        conditions.add(new QueryCondition(ConditionType.NE,"GContractLocationRelPk", GContractLocationRelPk));
        List<GContractLocationRel> contractLocationData = queryList(GContractLocationRel.class, conditions, session);
        return contractLocationData;
    }

    public GLocationCodes getLocationCodeData(String locateCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getLocationCodeData(session, locateCode, businessUnit);
    }

    public GLocationCodes getLocationCodeData(Session session, String locateCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"locateCode", locateCode));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
        GLocationCodes contractLocationData = querySingle(session, GLocationCodes.class, conditions);
        return contractLocationData;
    }

    public GLocationCodes getActiveLocationCodeData(String locateCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", locateCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GLocationCodes.class, conditions);
    }

    public Boolean deleteContractLocationData(Long gContractLocationRelPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_CONTRACT_LOCATION_REL \n"
                + "WHERE G_CONTRACT_LOCATION_REL_PK = :G_CONTRACT_LOCATION_REL_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_CONTRACT_LOCATION_REL_PK", gContractLocationRelPk);
        query.executeUpdate();
        return true;
    }

    public void saveUpdateContractLocationData(GContractLocationRel gContractLocationRel) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gContractLocationRel);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<GContractProgramRel> getContractProgramData(String contract, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "contract", contract));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "programCode"));
        return queryList(GContractProgramRel.class, conditions, orders);
    }

    public GProgramCode getProgramCodeData(String programCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getProgramCodeData(session, programCode, businessUnit);
    }

    public GProgramCode getProgramCodeData(Session session, String programCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GProgramCode programData = querySingle(session, GProgramCode.class, conditions);
        return programData;
    }

    public GProgramCode getActiveProgramCodeData(String programCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GProgramCode.class, conditions);
    }

    public Boolean deleteContractToProgramCode(Long gContractProgramRelPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_CONTRACT_PROGRAM_REL \n"
                + "WHERE G_CONTRACT_PROGRAM_REL_PK = :G_CONTRACT_PROGRAM_REL_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_CONTRACT_PROGRAM_REL_PK", gContractProgramRelPk);
        query.executeUpdate();
        return true;
    }

    public List<GContractProgramRel> validateContractProgramData(Session session, String contract, String programCode, long gContractProgramRelPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "contract", contract));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.NE, "GContractProgramRelPk", gContractProgramRelPk));
        List<GContractProgramRel> contractProgramData = queryList(GContractProgramRel.class, conditions, session);
        return contractProgramData;
    }

    public void saveUpdateContractProgramData(GContractProgramRel gContractProgramRel) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gContractProgramRel);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<NcGeneralDefectLocationDataDTO> getDefectLocationList(String defectLocation, String defectLocDesc, List<String> businessUnits) {
        List<NcGeneralDefectLocationDataDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT DEFECT_LOCATION, DEFECT_LOC_DESC, BUSINESS_UNIT \n");
        sql.append(" FROM G_DEFECT_LOCATION \n");
        if (!StringHelper.isNullorEmpty(defectLocation)) {
            if (defectLocation.contains("%") || defectLocation.contains(" ")) {
                sql.append(" WHERE DEFECT_LOCATION LIKE :defectLocation \n");
            } else {
                sql.append(" WHERE DEFECT_LOCATION = :defectLocation \n");
            }
        } else {
            sql.append(" WHERE DEFECT_LOCATION IS NOT NULL  \n");
        }
        if (!StringHelper.isNullorEmpty(defectLocDesc)) {
            if (defectLocDesc.contains("%") || defectLocDesc.contains(" ")) {
                sql.append(" AND DEFECT_LOC_DESC LIKE :defectLocDesc \n");
            } else {
                sql.append(" AND DEFECT_LOC_DESC = :defectLocDesc \n");
            }
        }
        sql.append(" AND (BUSINESS_UNIT IN :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" ORDER BY DEFECT_LOCATION \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnits);
        if (!StringHelper.isNullorEmpty(defectLocation)) {
            query.setParameter("defectLocation", defectLocation);
        }
        if (!StringHelper.isNullorEmpty(defectLocDesc)) {
            query.setParameter("defectLocDesc", defectLocDesc);
        }
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            NcGeneralDefectLocationDataDTO temp = new NcGeneralDefectLocationDataDTO();
            temp.setDefectLocation((String) item[0]);
            temp.setDefectLocDesc((String) item[1]);
            temp.setBusinessUnit((String) item[2]);
            response.add(temp);
        }
        return response;
    }

    public List<GDefectLocRel> getDefectLocationDefectData(String defectLocation, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectLocation", defectLocation));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "defectCode"));
        List<GDefectLocRel> defectLocationDefectData = queryList(GDefectLocRel.class, conditions, orders);
        return defectLocationDefectData;
    }

    public GDefectCodes getDefectCodeData(String defectCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDefectCodeData(session, defectCode, businessUnit);
    }

    public GDefectCodes getDefectCodeData(Session session, String defectCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        GDefectCodes gDefectCodes = querySingle(session, GDefectCodes.class, conditions);
        return gDefectCodes;
    }

    public GDefectCodes getActiveDefectCodeData(String defectCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GDefectCodes.class, conditions);
    }

    public List<GDefectLocRel> validateDefectLocationData(Session session, String defectCode, String defectLocation, long gDefectLocRelPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "defectLocation", defectLocation));
        conditions.add(new QueryCondition(ConditionType.NE, "GDefectLocRelPk", gDefectLocRelPk));
        List<GDefectLocRel> result = queryList(GDefectLocRel.class, conditions, session);
        return result;
    }

    public Boolean deleteDefectLocationDefectData(Long gContractLocationRelPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_DEFECT_LOC_REL \n"
                + "WHERE G_DEFECT_LOC_REL_PK = :G_DEFECT_LOC_REL_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_DEFECT_LOC_REL_PK", gContractLocationRelPk);
        query.executeUpdate();
        return true;
    }

    public void saveUpdateDefectLocationDefectData(GDefectLocRel gDefectLocRel) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gDefectLocRel);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<NcTaskPlanTemplateUpper> getTemplateNameList(String templateName, String templateDesc, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(templateName)) {
            if(templateName.contains("%") || templateName.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"templateName", templateName));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"templateName", templateName));
            }
        }
        if(!StringHelper.isNullorEmpty(templateDesc)) {
            if(templateDesc.contains("%") || templateDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"templateDesc", templateDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"templateDesc", templateDesc));
            }
        }
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "templateName"));
        List<NcTaskPlanTemplateUpper> templateNameData = queryList(NcTaskPlanTemplateUpper.class, conditions, orders);
        return templateNameData;
    }

    public NcTaskPlanTemplateUpper getTaskPlanTemplateRecord(String templateName, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "templateName", templateName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "templateName"));
        List<NcTaskPlanTemplateUpper> templateNameData = queryList(NcTaskPlanTemplateUpper.class, conditions, orders);
        NcTaskPlanTemplateUpper response = null;
        if(templateNameData.size() > 0){
            response = templateNameData.get(0);
        }
        return response;
    }

    public NcTaskCode getNcTaskCodeData(String taskCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        NcTaskCode ncTaskCode = querySingle(NcTaskCode.class, conditions);
        return ncTaskCode;
    }

    public NcTaskCode getNcTaskCodeData(String taskCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", taskCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        NcTaskCode ncTaskCode = querySingle(NcTaskCode.class, conditions);
        return ncTaskCode;
    }

    public List<NcTaskPlanTemplateLower> getNcTaskPlanTemplateLowerData(long templateUlsn, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "templateUlsn", templateUlsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskSequence"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskCode"));
        List<NcTaskPlanTemplateLower> defectLocationDefectData = queryList(NcTaskPlanTemplateLower.class, conditions, orders);
        return defectLocationDefectData;
    }

    public void saveUpdateDefectLocationDefectData(NcTaskPlanTemplateLower ncTaskPlanTemplateLower) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId ncTaskPlanTemplateLowerNext = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (ncTaskPlanTemplateLower.getTemplateLlsn() == 0) {
                ncTaskPlanTemplateLowerNext = getNext("NC_TASK_PLAN_TEMPLATE_LOWER", ncTaskPlanTemplateLower.getBusinessUnit(), "TEMPLATE_LLSN");
                ncTaskPlanTemplateLower.setTemplateLlsn(ncTaskPlanTemplateLowerNext.getNextId());
            }
            session.saveOrUpdate(ncTaskPlanTemplateLower);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public Boolean deleteTaskCodeTemplateData(Long ncTaskPlanTemplateLowPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM NC_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE NC_TASK_PLAN_TEMPLATE_LOW_PK = :NC_TASK_PLAN_TEMPLATE_LOW_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("NC_TASK_PLAN_TEMPLATE_LOW_PK", ncTaskPlanTemplateLowPk);
        query.executeUpdate();
        return true;
    }

    public void saveTaskPlanUpperData(NcTaskPlanTemplateUpper ncTaskPlanTemplateUpper) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(ncTaskPlanTemplateUpper);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public Boolean deleteNcTaskPlanUpperData(Long ncTaskPlanTemplateUppPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM NC_TASK_PLAN_TEMPLATE_UPPER \n"
                + "WHERE NC_TASK_PLAN_TEMPLATE_UPP_PK = :NC_TASK_PLAN_TEMPLATE_UPP_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("NC_TASK_PLAN_TEMPLATE_UPP_PK", ncTaskPlanTemplateUppPk);
        query.executeUpdate();
        return true;
    }

    public Boolean deleteAllNcTaskUpperDataFromLower(Long templateUlsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM NC_TASK_PLAN_TEMPLATE_LOWER \n"
                + "WHERE TEMPLATE_ULSN = :TEMPLATE_ULSN \n"
                + "AND BUSINESS_UNIT = :businessUnit");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("TEMPLATE_ULSN", templateUlsn);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }

    public List<NcGeneralDefectDataDTO> getDefectList(String defectCode, String defLongDesc, List<String> businessUnits) {
        List<NcGeneralDefectDataDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT DEFECT_CODE, DEF_LONG_DESC, BUSINESS_UNIT \n");
        sql.append(" FROM G_DEFECT_CODES \n");
        if (!StringHelper.isNullorEmpty(defectCode)) {
            if (defectCode.contains("%") || defectCode.contains(" ")) {
                sql.append(" WHERE DEFECT_CODE LIKE :defectCode \n");
            } else {
                sql.append(" WHERE DEFECT_CODE = :defectCode \n");
            }
        } else {
            sql.append(" WHERE DEFECT_CODE IS NOT NULL  \n");
        }
        if (!StringHelper.isNullorEmpty(defLongDesc)) {
            if (defLongDesc.contains("%") || defLongDesc.contains(" ")) {
                sql.append(" AND DEF_LONG_DESC LIKE :defLongDesc \n");
            } else {
                sql.append(" AND DEF_LONG_DESC = :defLongDesc \n");
            }
        }
        sql.append(" AND (BUSINESS_UNIT IN :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" ORDER BY DEFECT_CODE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnits);
        if (!StringHelper.isNullorEmpty(defectCode)) {
            query.setParameter("defectCode", defectCode);
        }
        if (!StringHelper.isNullorEmpty(defLongDesc)) {
            query.setParameter("defLongDesc", defLongDesc);
        }
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            NcGeneralDefectDataDTO temp = new NcGeneralDefectDataDTO();
            temp.setDefectCode((String) item[0]);
            temp.setDefLongDesc((String) item[1]);
            temp.setBusinessUnit((String) item[2]);
            response.add(temp);
        }
        return response;
    }

    public List<GFctryDfctRel> getDefectFactoryData(String defectCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GFctryDfctRel> defectFactoryData = queryList(GFctryDfctRel.class, conditions);
        return defectFactoryData;
    }

    public GFactoryCode getFactoryCodeData(String factoryCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getFactoryCodeData(session, factoryCode, businessUnit);
    }

    public GFactoryCode getFactoryCodeData(Session session, String factoryCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        GFactoryCode defectFactoryData = querySingle(session, GFactoryCode.class, conditions);
        return defectFactoryData;
    }

    public GFactoryCode getActiveFactoryCodeData(String factoryCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GFactoryCode.class, conditions);
    }

    public Boolean deleteDefectToFactoryCode(Long getGFctryDfctRelPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_FCTRY_DFCT_REL \n"
                + "WHERE G_FCTRY_DFCT_REL_PK = :G_FCTRY_DFCT_REL_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_FCTRY_DFCT_REL_PK", getGFctryDfctRelPk);
        query.executeUpdate();
        return true;
    }

    public List<GFctryDfctRel> validateDefectFactoryData(Session session, String defectCode, String factoryCode, long gFctryDfctRelPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.NE, "GFctryDfctRelPk", gFctryDfctRelPk));
        List<GFctryDfctRel> result = queryList(GFctryDfctRel.class, conditions, session);
        return result;
    }

    public void saveUpdateDefectFactoryData(GFctryDfctRel defectFactoryRel) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(defectFactoryRel);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<NcGeneralFactoryDataDTO> getFactoryList(String factoryCode, String factoryDesc, List<String> businessUnits, String locateCode) {
        List<NcGeneralFactoryDataDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT FACTORY_CODE, FACTORY_DESC, BUSINESS_UNIT \n");
        sql.append(" FROM G_FACTORY_CODE WHERE 1=1 \n");
        if (!StringHelper.isNullorEmpty(factoryCode)) {
            if (factoryCode.contains("%") || factoryCode.contains(" ")) {
                sql.append(" AND FACTORY_CODE LIKE :factoryCode \n");
            } else {
                sql.append(" AND FACTORY_CODE = :factoryCode \n");
            }
        } else {
            sql.append(" AND FACTORY_CODE IS NOT NULL  \n");
        }
        if (!StringHelper.isNullorEmpty(factoryDesc)) {
            if (factoryDesc.contains("%") || factoryDesc.contains(" ")) {
                sql.append(" AND UPPER(FACTORY_DESC) LIKE UPPER(:factoryDesc) \n");
            } else {
                sql.append(" AND UPPER(FACTORY_DESC) = UPPER(:factoryDesc) \n");
            }
        }
        if (!StringHelper.isNullorEmpty(locateCode)) {
            sql.append(" AND EXISTS ( \n");
            sql.append("     SELECT 1 FROM G_LOCATION_FACTORY_REL lfr \n");
            sql.append("     WHERE lfr.FACTORY_CODE = G_FACTORY_CODE.FACTORY_CODE \n");
            sql.append("     AND lfr.ORIG_BUSINESS_UNIT = G_FACTORY_CODE.BUSINESS_UNIT \n");
            sql.append("     AND lfr.LOCATE_CODE = :locateCode \n");
            sql.append("     AND lfr.BUSINESS_UNIT IN (:businessUnit) \n");
            sql.append(" ) \n");
        }
        sql.append(" AND (BUSINESS_UNIT IN (:businessUnit)) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" ORDER BY FACTORY_CODE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnits);
        if (!StringHelper.isNullorEmpty(locateCode)) {
            query.setParameter("locateCode", locateCode);
        }
        if (!StringHelper.isNullorEmpty(factoryCode)) {
            query.setParameter("factoryCode", factoryCode);
        }
        if (!StringHelper.isNullorEmpty(factoryDesc)) {
            query.setParameter("factoryDesc", factoryDesc);
        }
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            NcGeneralFactoryDataDTO temp = new NcGeneralFactoryDataDTO();
            temp.setFactoryCode((String) item[0]);
            temp.setFactoryDesc((String) item[1]);
            temp.setBusinessUnit((String) item[2]);
            response.add(temp);
        }
        return response;
    }

    public List<GFctryDfctRel> getFactoryDefectData(String factoryCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GFctryDfctRel> factoryDefectData = queryList(GFctryDfctRel.class, conditions);
        return factoryDefectData;
    }

    public GDefectCodes getDefectData(String defectCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDefectData(session, defectCode, businessUnit);
    }

    public GDefectCodes getDefectData(Session session, String defectCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        GDefectCodes factoryDefectData = querySingle(session, GDefectCodes.class, conditions);
        return factoryDefectData;
    }

    public GDefectCodes getActiveDefectData(String defectCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GDefectCodes.class, conditions);
    }

    public List<GFactoryOperationRel> getFactoryOperationData(String factoryCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GFactoryOperationRel> factoryOperationData = queryList(GFactoryOperationRel.class, conditions);
        return factoryOperationData;
    }

    public GOperation getOperationCodeData(String operationCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getOperationCodeData(session, operationCode, businessUnit);
    }
    
    // will return operation code where plan details is null
    public GOperation getOperationCodeData(Session session, String operationCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        GOperation factoryOperationData = querySingle(session, GOperation.class, conditions);
        return factoryOperationData;
    }

    public GOperation getActiveOperationCodeData(String operationCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GOperation.class, conditions);
    }

    public List<GFactoryOperationRel> validateFactoryOperationData(Session session, String factoryCode, String operationCode, long gFactoryOperationRelPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.NE, "GFactoryOperationRelPk", gFactoryOperationRelPk));
        return queryList(GFactoryOperationRel.class, conditions, session);
    }

    public Boolean deleteFactoryToOperationCode(Long gFactoryOperationRelPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_FACTORY_OPERATION_REL \n"
                + "WHERE G_FACTORY_OPERATION_REL_PK = :G_FACTORY_OPERATION_REL_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_FACTORY_OPERATION_REL_PK", gFactoryOperationRelPk);
        query.executeUpdate();
        return true;
    }

    public void saveUpdateFactoryToOperation(GFactoryOperationRel gFactoryOperationRel) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gFactoryOperationRel);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<NcGeneralProcessDataDTO> getProcessList(String processCode, String processDesc, List<String> businessUnits) {
        List<NcGeneralProcessDataDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT PROCESS_CODE, BUSINESS_UNIT, PROCESS_DESC \n");
        sql.append(" FROM G_PROCESS_CODES \n");
        if (!StringHelper.isNullorEmpty(processCode)) {
            if (processCode.contains("%") || processCode.contains(" ")) {
                sql.append(" WHERE PROCESS_CODE LIKE :processCode \n");
            } else {
                sql.append(" WHERE PROCESS_CODE = :processCode \n");
            }
        } else {
            sql.append(" WHERE PROCESS_CODE IS NOT NULL  \n");
        }
        if (!StringHelper.isNullorEmpty(processDesc)) {
            if (processDesc.contains("%") || processDesc.contains(" ")) {
                sql.append(" AND PROCESS_DESC LIKE :processDesc \n");
            } else {
                sql.append(" AND PROCESS_DESC = :processDesc \n");
            }
        }
        sql.append(" AND (BUSINESS_UNIT IN :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" ORDER BY PROCESS_CODE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnits);
        if (!StringHelper.isNullorEmpty(processCode)) {
            query.setParameter("processCode", processCode);
        }
        if (!StringHelper.isNullorEmpty(processDesc)) {
            query.setParameter("processDesc", processDesc);
        }
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            NcGeneralProcessDataDTO temp = new NcGeneralProcessDataDTO();
            temp.setProcessCode((String) item[0]);
            temp.setBusinessUnit((String) item[1]);
            temp.setProcessDesc((String) item[2]);
            response.add(temp);
        }
        return response;
    }

    public List<GProcessToDefectRel> validateProcessDefectData(Session session, String processCode, String defectCode, long gProcessToDefectRelPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.NE, "GProcessToDefectRelPk", gProcessToDefectRelPk));
        List<GProcessToDefectRel> result = queryList(GProcessToDefectRel.class, conditions, session);
        return result;
    }

    public List<GProcessToDefectRel> getProcessDefectData(String processCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GProcessToDefectRel> processDefectData = queryList(GProcessToDefectRel.class, conditions);
        return processDefectData;
    }

    public Boolean deleteProcessDefectData(Long gProcessToDefectRelPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_PROCESS_TO_DEFECT_REL \n"
                + "WHERE G_PROCESS_TO_DEFECT_REL_PK = :G_PROCESS_TO_DEFECT_REL_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_PROCESS_TO_DEFECT_REL_PK", gProcessToDefectRelPk);
        query.executeUpdate();
        return true;
    }

    public void saveUpdateProcessDefectData(GProcessToDefectRel gProcessToDefectRel) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gProcessToDefectRel);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<NcGeneralProgramDataDTO> getProgramList(String programCode, String ProgramDesc, String useProgramMrbAppr, List<String> businessUnits) {
        List<NcGeneralProgramDataDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT PROGRAM_CODE, BUSINESS_UNIT, USE_PROGRAM_MRB_APPR, PROGRAM_DESC \n");
        sql.append(" FROM G_PROGRAM_CODE WHERE 1=1 \n");
        if (!StringHelper.isNullorEmpty(programCode)) {
            if (programCode.contains("%") || programCode.contains(" ")) {
                sql.append(" AND PROGRAM_CODE LIKE :programCode \n");
            } else {
                sql.append(" AND PROGRAM_CODE = :programCode \n");
            }
        } else {
            sql.append(" AND PROGRAM_CODE IS NOT NULL  \n");
        }
        if (!StringHelper.isNullorEmpty(ProgramDesc)) {
            if (ProgramDesc.contains("%") || ProgramDesc.contains(" ")) {
                sql.append(" AND PROGRAM_DESC LIKE :ProgramDesc \n");
            } else {
                sql.append(" AND PROGRAM_DESC = :ProgramDesc \n");
            }
        }
        if (!StringHelper.isNullorEmpty(useProgramMrbAppr)) {
            if (useProgramMrbAppr.contains("%") || useProgramMrbAppr.contains(" ")) {
                sql.append(" AND USE_PROGRAM_MRB_APPR LIKE :useProgramMrbAppr \n");
            } else {
                sql.append(" AND USE_PROGRAM_MRB_APPR = :useProgramMrbAppr \n");
            }
        }
        sql.append(" AND (BUSINESS_UNIT IN :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" ORDER BY PROGRAM_CODE \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnits);
        if (!StringHelper.isNullorEmpty(programCode)) {
            query.setParameter("programCode", programCode);
        }
        if (!StringHelper.isNullorEmpty(ProgramDesc)) {
            query.setParameter("ProgramDesc", ProgramDesc);
        }
        if (!StringHelper.isNullorEmpty(useProgramMrbAppr)) {
            query.setParameter("useProgramMrbAppr", useProgramMrbAppr);
        }
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            NcGeneralProgramDataDTO temp = new NcGeneralProgramDataDTO();
            temp.setProgramCode((String) item[0]);
            temp.setBusinessUnit((String) item[1]);
            temp.setUseProgramMrbAppr((String) item[2]);
            temp.setProgramDesc((String) item[3]);
            response.add(temp);
        }
        return response;
    }

    public List<GProgramProjectRel> getProgramProjectData(String programCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GProgramProjectRel> programProjectData = queryList(GProgramProjectRel.class, conditions);
        return programProjectData;
    }

    public GProject getProjectCodeData(String project, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getProjectCodeData(session, project, businessUnit);
    }

    public GProject getProjectCodeData(Session session, String project, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "project", project));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        GProject projectData = querySingle(session, GProject.class, conditions);
        return projectData;
    }

    public GProject getActiveProjectCodeData(String project, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "project", project));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GProject.class, conditions);
    }

    public List<GProgramProjectRel> validateProgramProjData(Session session, String programCode, String project, long gProgramProjectRelPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "project", project));
        conditions.add(new QueryCondition(ConditionType.NE, "GProgramProjectRelPk", gProgramProjectRelPk));
        List<GProgramProjectRel> result = queryList(GProgramProjectRel.class, conditions, session);
        return result;
    }

    public List<GProjectProgramRel> validateProjectProgramData(Session session, String programCode, String project, long gProjectProgramRelPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "project", project));
        conditions.add(new QueryCondition(ConditionType.NE, "GProjectProgramRelPk", gProjectProgramRelPk));
        List<GProjectProgramRel> result = queryList(GProjectProgramRel.class, conditions, session);
        return result;
    }

    public Boolean deleteProgramToProjectCode(Long gProgramProjectRelPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_PROGRAM_PROJECT_REL \n"
                + "WHERE G_PROGRAM_PROJECT_REL_PK = :G_PROGRAM_PROJECT_REL_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_PROGRAM_PROJECT_REL_PK", gProgramProjectRelPk);
        query.executeUpdate();
        return true;
    }

    public void saveUpdateProgramToProjectData(GProgramProjectRel gProgramProjectRel) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gProgramProjectRel);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<NcGeneralProjectDataDTO> getProjectList(String project, String contract, String priorityRating, String projectDesc, List<String> businessUnits) {
        List<NcGeneralProjectDataDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT PROJECT, CONTRACT, PRIORITY_RATING, PROJECT_DESC,  BUSINESS_UNIT \n");
        sql.append(" FROM G_PROJECT WHERE 1=1 \n");
        if (!StringHelper.isNullorEmpty(project)) {
            if (project.contains("%") || project.contains(" ")) {
                sql.append(" AND PROJECT LIKE :project \n");
            } else {
                sql.append(" AND PROJECT = :project \n");
            }
        } else {
            sql.append(" AND PROJECT IS NOT NULL  \n");
        }
        if (!StringHelper.isNullorEmpty(contract)) {
            if (contract.contains("%") || contract.contains(" ")) {
                sql.append(" AND CONTRACT LIKE :contract \n");
            } else {
                sql.append(" AND CONTRACT = :contract \n");
            }
        }
        if (!StringHelper.isNullorEmpty(priorityRating)) {
            if (priorityRating.contains("%") || priorityRating.contains(" ")) {
                sql.append(" AND PRIORITY_RATING LIKE :priorityRating \n");
            } else {
                sql.append(" AND PRIORITY_RATING = :priorityRating \n");
            }
        }
        if (!StringHelper.isNullorEmpty(projectDesc)) {
            if (projectDesc.contains("%") || projectDesc.contains(" ")) {
                sql.append(" AND PROJECT_DESC LIKE :projectDesc \n");
            } else {
                sql.append(" AND PROJECT_DESC = :projectDesc \n");
            }
        }
        sql.append(" AND (BUSINESS_UNIT IN :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" ORDER BY PROJECT \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnits);
        if (!StringHelper.isNullorEmpty(project)) {
            query.setParameter("project", project);
        }
        if (!StringHelper.isNullorEmpty(contract)) {
            query.setParameter("contract", contract);
        }
        if (!StringHelper.isNullorEmpty(priorityRating)) {
            query.setParameter("priorityRating", priorityRating);
        }
        if (!StringHelper.isNullorEmpty(projectDesc)) {
            query.setParameter("projectDesc", projectDesc);
        }
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            NcGeneralProjectDataDTO temp = new NcGeneralProjectDataDTO();
            temp.setProject((String) item[0]);
            temp.setContract((String) item[1]);
            temp.setPriorityRating((String) item[2]);
            temp.setProjectDesc((String) item[3]);
            temp.setBusinessUnit((String) item[4]);
            response.add(temp);
        }
        return response;
    }

    public List<GProjectProgramRel> getProjectProgramData(String project, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "project", project));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GProjectProgramRel> projectProgram = queryList(GProjectProgramRel.class, conditions);
        return projectProgram;
    }

    public Boolean deleteProjectToProgramCode(Long gProjectProgramRelPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_PROJECT_PROGRAM_REL \n"
                + "WHERE G_PROJECT_PROGRAM_REL_PK = :G_PROJECT_PROGRAM_REL_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("G_PROJECT_PROGRAM_REL_PK", gProjectProgramRelPk);
        query.executeUpdate();
        return true;
    }

    public void saveUpdateProjectToProgramData(GProjectProgramRel gProjectProgramRel) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gProjectProgramRel);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<NcProgramToLogin> getProgramLoginIdData(String programCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<NcProgramToLogin> programLoginData = queryList(NcProgramToLogin.class, conditions);
        return programLoginData;
    }

    public Boolean deleteProgramToNcrApprovalCode(Long ncProgramToLoginPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM NC_PROGRAM_TO_LOGIN \n"
                + "WHERE NC_PROGRAM_TO_LOGIN_PK = :NC_PROGRAM_TO_LOGIN_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("NC_PROGRAM_TO_LOGIN_PK", ncProgramToLoginPk);
        query.executeUpdate();
        return true;
    }

    public void saveUpdateProgramNcrApprovalCodeData(NcProgramToLogin ncProgramToLogin) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(ncProgramToLogin);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<NcProLog> getProjectLoginIdData(String project, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncProject", project));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<NcProLog> projectLoginData = queryList(NcProLog.class, conditions);
        return projectLoginData;
    }

    public Boolean deleteProjectToNcrApprovalCode(Long ncProLogPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM NC_PRO_LOG \n"
                + "WHERE NC_PRO_LOG_PK = :NC_PRO_LOG_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("NC_PRO_LOG_PK", ncProLogPk);
        query.executeUpdate();
        return true;
    }

    public List<NcProgramToLogin> validateProgramNcrData(Session session, String programCode, String loginid, long ncProgramToLoginPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.NE, "ncProgramToLoginPk", ncProgramToLoginPk));
        List<NcProgramToLogin> result = queryList(NcProgramToLogin.class, conditions, session);
        return result;
    }

    public List<NcProLog> validateProjectNcrData(Session session, String ncProject, String loginid, long ncProLogPk, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncProject", ncProject));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.NE, "ncProLogPk", ncProLogPk));
        List<NcProLog> result = queryList(NcProLog.class, conditions, session);
        return result;
    }

    public void saveUpdateProjectToNcrApprovalCode(NcProLog ncProLog) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(ncProLog);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public GStandardDisp getDispCommentData(long uniquesn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "uniquesn", uniquesn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        GStandardDisp dispCommentData = querySingle(GStandardDisp.class, conditions);
        return dispCommentData;
    }

    public GStandardDisp getDispCommentDataByShortDesc(String shortDesc, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDispCommentDataByShortDesc(session, shortDesc, businessUnit);
    }

    public GStandardDisp getDispCommentDataByShortDesc(Session session, String shortDesc, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "shortDesc", shortDesc));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        GStandardDisp dispCommentData = querySingle(session, GStandardDisp.class, conditions);
        return dispCommentData;
    }

    public GStandardDisp getActiveDispCommentDataByShortDesc(String shortDesc, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "shortDesc", shortDesc));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(GStandardDisp.class, conditions);
    }

    public List<NcStdDspToFct> validateFactoryDspData(Session session, String factoryCode, long uniquesn, long ncStdDspToFctPk, String businessUnit, String origBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "origBusinessUnit", origBusinessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "uniquesn", uniquesn));
        conditions.add(new QueryCondition(ConditionType.NE, "ncStdDspToFctPk", ncStdDspToFctPk));
        List<NcStdDspToFct> result = queryList(NcStdDspToFct.class, conditions, session);
        return result;
    }

    public List<NcStdDspToFct> getFactoryDispCommentsData(String factoryCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<NcStdDspToFct> factoryDispData = queryList(NcStdDspToFct.class, conditions);
        return factoryDispData;
    }

    public Boolean deleteFactoryToDispositionComment(Long ncStdDspToFctPk) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM NC_STD_DSP_TO_FCT \n"
                + "WHERE NC_STD_DSP_TO_FCT_PK = :NC_STD_DSP_TO_FCT_PK");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("NC_STD_DSP_TO_FCT_PK", ncStdDspToFctPk);
        query.executeUpdate();
        return true;
    }

    public void saveUpdateFactoryToDispComment(NcStdDspToFct ncStdDspToFct) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(ncStdDspToFct);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public void saveUpdateStandardDispComment(GStandardDisp gStandardDisp) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId gStandardDispNext = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (gStandardDisp.getStandDispMtsn() == 0) {
                gStandardDispNext = getNext("G_STANDARD_DISP", gStandardDisp.getBusinessUnit(), "STAND_DISP_MTSN");
                gStandardDisp.setStandDispMtsn(gStandardDispNext.getNextId());
            }
            session.saveOrUpdate(gStandardDisp);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<GAgeHours> getDayOfWeekData(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        return  queryList(GAgeHours.class, conditions);
    }

    public Boolean deleteDayData(Long dow, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_AGE_HOURS \n"
                + "WHERE DOW = :DOW \n");
        sb.append(" AND (BUSINESS_UNIT IN :BUSINESS_UNIT)");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("DOW", dow);
        query.setParameterList("BUSINESS_UNIT", businessUnitList);
        query.executeUpdate();
        return true;
    }

    public void saveGAgeHoursData(GAgeHours gAgeHours) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gAgeHours);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }

    public List<Nonconform> getNonconformanceList(NcListEscalationRequestDTO request, List<String> ncTypeList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Nonconform> criteria = builder.createQuery(Nonconform.class);
        Root<Nonconform> root = criteria.from(Nonconform.class);
        final List<Predicate> predicates = new ArrayList<>(11);

        if (!StringHelper.isNullorEmpty(request.getNcType())) {
            predicates.add(builder.equal(root.get("ncType"), request.getNcType()));
        } else {
            predicates.add(builder.in(root.get("ncType")).value(ncTypeList));
        }
        if (!StringHelper.isNullorEmpty(request.getNcnumber())) {
            predicates.add(builder.equal(root.get("ncnumber"), request.getNcnumber()));
        }
        if (request.getSelectedNcStatus().size() > 0) {
            predicates.add(builder.in(root.get("ncStatus")).value(request.getSelectedNcStatus()));
        }
        if (!isNull(request.getNextEscDate())) {
            Date startOfDay = dateUtils.getStartOfDay(request.getNextEscDate());
            Date endOfDay = dateUtils.getLastTimeOfDate(request.getNextEscDate());

            predicates.add(builder.between(root.get("nextEscDate"), startOfDay, endOfDay));
        }
        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));
        Predicate supplierRestrictPredicate = utilDAO.getSupplierRestrictPredicates(root, builder,
                request.getSupplierSiteCodeMap(), "ncSupplier", "siteCode");
        if(!isNull(supplierRestrictPredicate)) {
            predicates.add(supplierRestrictPredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<Nonconform> ncRecord = session.createQuery(criteria).getResultList();
        return ncRecord;
    }

    public void saveEscalationData(Nonconform nonconform) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(nonconform);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

    }
    
    public GDispCodes getDispCode(List<String> businessUnit, String type) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "disCode", type));
        return querySingle(GDispCodes.class, conditions);
    }
    
    public List<ProcessAgentEscalationNcDTO> getNonconformanceList(String ncStatus, String businessUnit){
        StringBuilder sql = new StringBuilder(3000);
        
        sql.append(" SELECT NONCONFORM.NONCONFORM_PK, \n");
        sql.append(" NONCONFORM.NCSN, \n");
        sql.append(" NONCONFORM.NC_STATUS, \n");
        sql.append(" NONCONFORM.NC_TYPE, \n");
        sql.append(" NONCONFORM.NCNUMBER, \n");
        sql.append(" NONCONFORM.NC_WHO_RESP, \n");
        sql.append(" NONCONFORM.NC_PROJECT, \n");
        sql.append(" NONCONFORM.WHO_MODIFIED, \n");
        sql.append(" NONCONFORM.DATE_MODIFIED, \n");
        sql.append(" NONCONFORM.NEXT_ESC_DATE,  \n");
        sql.append(" NONCONFORM.LAST_ESC_LOGINID,  \n");
        sql.append(" NONCONFORM.BUSINESS_UNIT, \n");
        sql.append(" NONCONFORM.REVISION, \n");
        sql.append(" NCA.ACTION_DATE \n");
        sql.append(" FROM NONCONFORM \n");
        sql.append("    LEFT JOIN NC_AGING NCA ON NONCONFORM.NCSN = NCA.NCSN \n");
        sql.append("        AND NONCONFORM.BUSINESS_UNIT = NCA.BUSINESS_UNIT \n");
        sql.append("        AND NCA.ACTION_DATE = ( SELECT MAX(B.ACTION_DATE) FROM NC_AGING B \n");
        sql.append("                    WHERE NCA.NCSN = B.NCSN AND NCA.BUSINESS_UNIT = B.BUSINESS_UNIT ) \n");
        sql.append(" WHERE NONCONFORM.NC_STATUS = :ncStatus AND NONCONFORM.BUSINESS_UNIT = :businessUnit \n");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("ncStatus", ncStatus);
        query.setParameter("businessUnit", businessUnit);
        
        List<Object[]> queryList = query.list();
        List<ProcessAgentEscalationNcDTO> response = new ArrayList<>();
        queryList.forEach((element) -> {
            ProcessAgentEscalationNcDTO record = new ProcessAgentEscalationNcDTO(element);
            response.add(record);
        });
        return response;
    }
    
    public Nonconform getNcEscalationRecord(String ncnumber, String ncStatus, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncnumber", ncnumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncStatus", ncStatus));
        Nonconform response = querySingle(Nonconform.class, conditions);
        return response;
    }
    
    public List<NcTaskPlan> getNcTaskPlanList(String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<NcTaskPlan> response = queryList(NcTaskPlan.class, conditions);
        return response;
    }

    public List<NcTaskPlanTemplateUpper> getNcTaskPlanTemplateUpperList(List<String> templateNameList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "templateName", templateNameList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(NcTaskPlanTemplateUpper.class, conditions);
    }

    public List<NcTaskPlanTemplateLower> getNcTaskPlanTemplateLowerListByUlsn(List<Long> ulsnList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "templateUlsn", ulsnList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(NcTaskPlanTemplateLower.class, conditions);
    }

    public void deleteLowerTemplateDataByULSN(Long templateULSN, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE \n");
        sql.append(" FROM \n");
        sql.append(" 	NC_TASK_PLAN_TEMPLATE_LOWER \n");
        sql.append(" WHERE \n");
        sql.append(" 	TEMPLATE_ULSN = :templateULSN \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("templateULSN", templateULSN);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }

    public List<NcTaskCode> getNcTaskCodeList(List<String> taskCodeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "taskCode", taskCodeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(NcTaskCode.class, conditions);
    }

    public List<LocationFactoryRelDTO> getLocationFactoryRelList(String locateCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<LocationFactoryRelDTO> criteria = builder.createQuery(LocationFactoryRelDTO.class);
        Root<GLocationFactoryRel> root = criteria.from(GLocationFactoryRel.class);
        Root<GFactoryCode> subRoot = criteria.from(GFactoryCode.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("locateCode"), locateCode));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("factoryCode"), subRoot.get("factoryCode")));
        predicates.add(builder.equal(root.get("origBusinessUnit"), subRoot.get("businessUnit")));

        criteria.multiselect(root, subRoot.get("factoryDesc"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<LocationFactoryRelDTO> resultList = session.createQuery(criteria).getResultList();
        return resultList;
    }

    public List<GLocationFactoryRel> validateLocationFactoryRel(String locateCode, String factoryCode, long gLocationFactoryRelPk,
                                                                List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", locateCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", factoryCode));
        conditions.add(new QueryCondition(ConditionType.NE, "GLocationFactoryRelPk", gLocationFactoryRelPk));
        List<GLocationFactoryRel> result = queryList(GLocationFactoryRel.class, conditions);
        return result;
    }

    public List<LocationWorkCenterRelDTO> getLocationWorkCenterRelList(String locateCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<LocationWorkCenterRelDTO> criteria = builder.createQuery(LocationWorkCenterRelDTO.class);
        Root<GLocationWorkCenterRel> root = criteria.from(GLocationWorkCenterRel.class);
        Root<GWorkCenter> subRoot = criteria.from(GWorkCenter.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("locateCode"), locateCode));
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("workCenter"), subRoot.get("workCenter")));
        predicates.add(builder.equal(root.get("origBusinessUnit"), subRoot.get("businessUnit")));

        criteria.multiselect(root, subRoot.get("wcDesc"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<LocationWorkCenterRelDTO> resultList = session.createQuery(criteria).getResultList();
        return resultList;
    }

    public List<GLocationWorkCenterRel> validateLocationWorkCenterRel(String locateCode, String workCenter, long gLocationWorkCenterRelPk,
                                                                List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "locateCode", locateCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "workCenter", workCenter));
        conditions.add(new QueryCondition(ConditionType.NE, "GLocationWorkCenterRelPk", gLocationWorkCenterRelPk));
        List<GLocationWorkCenterRel> result = queryList(GLocationWorkCenterRel.class, conditions);
        return result;
    }
}
