// LINT_TAG C2AA9FDD1A5AC6BEFCFA8C1C8A77663DBB9436689B51F35A23CC6226987D4A43
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AdditionalParamsToFetchInstruction;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Repository(value = "SnSpecInstDAO")
@Transactional
public class SnSpecInstDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<SnSpecInstructions> getSpecInstructions(String workOrder, String substWorkOrder, String partNumber,
                                                        String substPartNumber, String operationCode, String partRev,
                                                        String substPartRev, Long stepOrder, Long subStepOrder,
                                                        String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
        List<String> partNumbers = Arrays.asList(partNumber, substPartNumber);
        List<String> partRevs = Arrays.asList(partRev, substPartRev);
        List<String> workOrders = Arrays.asList(workOrder, substWorkOrder);


        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.IN, "partNumber", partNumbers));
        conditions.add(new QueryCondition(ConditionType.IN, "workOrder", workOrders));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "partRevision", partRevs));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "stepOrder", null));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));

        groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
        groupQueryConditionList.get(1).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "stepOrderSub", null));
        groupQueryConditionList.get(1).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "stepOrderSub", subStepOrder));

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "specInstOrder"));

        return queryList(SnSpecInstructions.class, conditions, session, orders, groupQueryConditionList);
    }

    public List<SnSpecInstructions> getSnSpecInstructionsForSnTransHist(long snsn, String businessUnit, long revision) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(
                "  SELECT DISTINCT SI.*\n" + "    FROM SN_TRANS_SPEC_INST_REL SREL\n" + "         LEFT JOIN " +
                        "SN_SPEC_INSTRUCTIONS SI\n" + "             ON (    SI.SPEC_INST_SN = SREL.SPEC_INST_SN\n" +
                        "                 AND SI.SPEC_INST_REV = SREL.SPEC_INST_REV\n" + "                 AND SI" +
                        ".BUSINESS_UNIT = SREL.ORG_BUSINESS_UNIT)\n" + "   WHERE SREL.SNSN = :snsn AND SREL.REVISION = " +
                        ":revision AND SREL.BUSINESS_UNIT = :businessUnit \n" + "ORDER BY SI.SPEC_INST_ORDER ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnSpecInstructions.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("revision", revision);
        query.setParameter("snsn", snsn);
        List<SnSpecInstructions> qlist = query.list();
        return qlist;
    }

    public List<SnSpecInstructions> getSnSpecInstructionForChangeEvent(long planNumber, long planRev, String workOrder, String substWorkOrder, String partNumber, String substPartNum, List<String> businessUnits,
                                                                       String operationCode, long stepOrder, long stepOrderSub, long changeEventNum, boolean common) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT sn1.*, se1.PLAN_NUMBER, se1.PLAN_REVISION, se1.PLAN_APPROVAL_STATUS, se1.APPROVAL_MTSN, se1.ATTACH_GRP_APPR, se1.RECORD_CHANGED FROM SN_SPEC_INSTRUCTIONS sn1 \n" +
                "LEFT JOIN SN_SPEC_INSTRUCTIONS_EXT se1 ON \n" +
                    "se1.SPEC_INST_SN = sn1.SPEC_INST_SN \n" +
                    "AND se1.PLAN_NUMBER IN :planNumbers \n" +
                    "AND se1.PLAN_REVISION IN :planRevs \n" +
                    "AND se1.BUSINESS_UNIT IN :businessUnits \n" +
                "WHERE sn1.WORK_ORDER IN :workOrders \n" +
                    "AND sn1.PART_NUMBER IN :partNumbers \n" +
                    "AND sn1.BUSINESS_UNIT IN :businessUnits \n" +
                    "AND sn1.OPERATION_CODE = :operationCode \n");
        if ( !common ) {
            sql.append("AND sn1.STEP_ORDER = :stepOrder \n");
            sql.append("AND sn1.STEP_ORDER_SUB = :stepOrderSub \n");
        }
        sql.append("AND sn1.SPEC_INST_REV = (SELECT MAX(SPEC_INST_REV) FROM SN_SPEC_INSTRUCTIONS sn2 WHERE sn1.SPEC_INST_SN = sn2.SPEC_INST_SN AND sn1.BUSINESS_UNIT = sn2.BUSINESS_UNIT and sn2.CHANGE_EVENT_NUM = :changeEventNum) \n");
        sql.append("AND se1.SPEC_INST_REV = (SELECT MAX(SPEC_INST_REV) FROM SN_SPEC_INSTRUCTIONS_EXT se2 WHERE se1.SPEC_INST_SN = se2.SPEC_INST_SN AND se1.BUSINESS_UNIT = se2.BUSINESS_UNIT)");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnSpecInstructions.class);

        List<Long> planNumbers = new ArrayList<>();
        planNumbers.add(planNumber);
        planNumbers.add(0L);
        query.setParameter("planNumbers", planNumbers);

        List<Long> planRevs = new ArrayList<>();
        planRevs.add(planRev);
        planRevs.add(0L);
        query.setParameter("planRevs", planRevs);

        List<String> workOrders = new ArrayList<>();
        workOrders.add(workOrder);
        workOrders.add(substWorkOrder);
        query.setParameter("workOrders", workOrders);

        List<String> partNumbers = new ArrayList<>();
        partNumbers.add(partNumber);
        partNumbers.add(substPartNum);
        query.setParameter("partNumbers", partNumbers);

        query.setParameter("businessUnits", businessUnits);
        query.setParameter("operationCode", operationCode);

        if ( !common ) {
            query.setParameter("stepOrder", stepOrder);
            query.setParameter("stepOrderSub", stepOrderSub);
        }

        query.setParameter("changeEventNum", ((changeEventNum >= 0) ? changeEventNum : 0));

        List<SnSpecInstructions> snSpecInstructionsList = query.list();

        return snSpecInstructionsList;
    }

    public SnSpecInstructionsExt getSpecificInstructionExt(long specInstSn, long specInstRev, String businessUnit,
                                                           Session session) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstRev", specInstRev));
        SnSpecInstructionsExt specInstExt =  querySingle(session, SnSpecInstructionsExt.class, conditions);
        if(specInstExt != null) {
            session.evict(specInstExt);
    }
        return specInstExt;
    }

    public SnSpecInstructionsExt getSpecificInstructionExt(long pk, Session session) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snSpecInstructionsPk", pk));
        return querySingle(session, SnSpecInstructionsExt.class, conditions);
    }

    public List<SnSpecInstructions> getSpecificInstructionDetails(String workOrder, String businessUnit,
                                                                  String operationCode, long stepOrder,
                                                                  long stepOrderSub) {
        Session session = sessionFactory.getCurrentSession();
        return getSpecificInstructionDetails(session, workOrder, businessUnit, operationCode, stepOrder, stepOrderSub);
    }

    public List<SnSpecInstructions> getSpecificInstructionDetails(Session session, String workOrder,
                                                                  String businessUnit, String operationCode,
                                                                  long stepOrder, long stepOrderSub) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSpecInstructions> criteria = builder.createQuery(SnSpecInstructions.class);
        Root<SnSpecInstructions> root = criteria.from(SnSpecInstructions.class);

        final List<Predicate> predicates = new ArrayList<>(6);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        predicates.add(builder.equal(root.get("operationCode"), operationCode));
        predicates.add(builder.equal(root.get("stepOrder"), stepOrder));
        predicates.add(builder.equal(root.get("stepOrderSub"), stepOrderSub));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(builder.asc(root.get("specInstOrder")), builder.asc(root.get("specInstSn")));

        List<SnSpecInstructions> rlist = session.createQuery(criteria).getResultList();

        for (SnSpecInstructions item : rlist) {
            SnSpecInstructionsExt ext = getSpecificInstructionExt(item.getSpecInstSn(), item.getSpecInstRev(),
                    item.getBusinessUnit(), session);
            if (ext != null) {
                BeanUtils.copyProperties(ext, item);
            }
        }
        return rlist;
    }

    public SnSpecInstructions getSpecificInstructionDetails(long specInstSn, String businessUnit, Session session) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        SnSpecInstructions response = querySingle(session, SnSpecInstructions.class, conditions);
        if (response != null) {
            session.evict(response);
            SnSpecInstructionsExt ext = getSpecificInstructionExt(response.getSpecInstSn(), response.getSpecInstRev(),
                    response.getBusinessUnit(), session);
            if (ext != null) {
                BeanUtils.copyProperties(ext, response);
            }
        }
        return response;
    }

    public SnSpecInstructions saveOrUpdateSnSpecInstruction(SnSpecInstructions instruction) {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateSnSpecInstruction(session, instruction);
    }

    public SnSpecInstructions saveOrUpdateSnSpecInstruction(Session session, SnSpecInstructions instruction) {
        boolean isNew = false;
        if (instruction.getSpecInstSn() == 0) {
            isNew = true;
            ZNextId zNextIdStepSN = getNext("SN_SPEC_INSTRUCTIONS", instruction.getBusinessUnit(), "SPEC_INST_SN");
            instruction.setSpecInstSn(zNextIdStepSN.getNextId());
            instruction.setSnSpecInstructionsPk(0);
        }
        if (isNew) {
            session.save(instruction);
        } else {
            session.update(instruction);
        }

        isNew = false;

        SnSpecInstructionsExt ext = getSpecificInstructionExt(instruction.getSnSpecInstructionsPk(), session);
        if (ext == null) {
            ext = new SnSpecInstructionsExt();
            isNew = true;
        }
        PropertyHelper.copyProperties(instruction, ext);
        if (isNew) {
            session.save(ext);
        } else {
            session.update(ext);
        }

        return instruction;
    }

    public Boolean saveOrUpdateSnSpecInstruction(SnSpecInstructions oldInstructionRecord,
                                                 SnSpecInstructions newInstructionRecord,
                                                 GManufacturingChangeRecord changeEvent) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.update(oldInstructionRecord);

            SnSpecInstructionsExt extensionProperties = new SnSpecInstructionsExt();
            BeanUtils.copyProperties(newInstructionRecord, extensionProperties);


            session.save(newInstructionRecord);

            SnSpecInstructions instruction = getSpecificInstructionDetails(newInstructionRecord.getSpecInstSn(),
                    newInstructionRecord.getBusinessUnit(), session);
            extensionProperties.setSnSpecInstructionsPk(instruction.getSnSpecInstructionsPk());
            session.save(extensionProperties);

            if (changeEvent != null) {
                session.saveOrUpdate(changeEvent);
            }

            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<SnSpecInstructions> getSnSpecInstructionForChangeEventByWorkOrder(Session session, String workOrder, String businessUnit, long changeEventNum) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(
                " SELECT sn1.* FROM SN_SPEC_INSTRUCTIONS sn1  " +
                        " WHERE sn1.WORK_ORDER = :workOrder  \n" +
                        " AND sn1.BUSINESS_UNIT = :businessUnit \n" +
                        " AND sn1.SPEC_INST_REV = (SELECT max(SPEC_INST_REV) from SN_SPEC_INSTRUCTIONS sn2 WHERE sn1.SPEC_INST_SN = sn2.SPEC_INST_SN AND sn1.BUSINESS_UNIT = sn2.BUSINESS_UNIT and sn2.CHANGE_EVENT_NUM = :changeEventNum) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnSpecInstructions.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("changeEventNum", ((changeEventNum >= 0) ? changeEventNum : 0));
        List<SnSpecInstructions> snSpecInstructionsList = query.list();
        return snSpecInstructionsList;
    }

    public String getCombinedConditionForInstructionColumn(String columnName, String parameterName, boolean nullAllowed, String extraStaticValue) {
        List<String> conditions = new ArrayList<>();
        conditions.add(columnName + " = :" + parameterName);
        if (extraStaticValue != null) {
            conditions.add(columnName + " = " + extraStaticValue);
        }
        if (nullAllowed) {
            conditions.add(columnName + " IS NULL ");
        }
        return " (" + String.join(" OR ", conditions) + ") ";
    }

    public List<SnSpecInstructions> getSnSpecInstructionUptoChangeEvent(Session session, String workOrder,
                                                                        List<String> businessUnits,
                                                                        long changeEventNum,
                                                                        AdditionalParamsToFetchInstruction additionalParams) {
        logger.error("TWJ-8760: Starting  getSnSpecInstructionUptoChangeEvent ");
        String naString = "'N/A'";
        String zeroString = "0";
        StringBuilder sql = new StringBuilder();
        sql.append(
                " SELECT sn1.* FROM SN_SPEC_INSTRUCTIONS sn1  " +
                        " WHERE sn1.WORK_ORDER = :workOrder  \n" +
                        " AND sn1.BUSINESS_UNIT IN (:businessUnits) \n" +
                        " AND sn1.SPEC_INST_REV = (SELECT max(SPEC_INST_REV) from SN_SPEC_INSTRUCTIONS sn2 WHERE sn1.SPEC_INST_SN = sn2.SPEC_INST_SN AND sn1.BUSINESS_UNIT = sn2.BUSINESS_UNIT and (sn2.CHANGE_EVENT_NUM <= :changeEventNum OR sn2.CHANGE_EVENT_NUM IS NULL)) ");
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        if (additionalParams != null) {
            if (!StringHelper.isNullorEmpty(additionalParams.getOperationCode())) {
                sql.append(" AND sn1.OPERATION_CODE = :operationCode ");
            }
            if (!StringHelper.isNullorEmpty(additionalParams.getPartNumber())) {
                sql.append(" AND").append(getCombinedConditionForInstructionColumn("sn1.PART_NUMBER",
                        "partNumber",
                        false,
                        additionalParams.isNaPartNumberAllowed() ? naString : null));
            }
            if (!StringHelper.isNullorEmpty(additionalParams.getPartRevision())) {
                sql.append(" AND").append(getCombinedConditionForInstructionColumn("sn1.PART_REVISION",
                        "partRevision",
                        false,
                        additionalParams.isNaPartRevisionAllowed() ? naString : null));
            }
            if (additionalParams.getStepOrder() != null) {
                sql.append(" AND ")
                        .append(getCombinedConditionForInstructionColumn("sn1.STEP_ORDER",
                                "stepOrder",
                                additionalParams.isNullStepOrderAllowed(),
                                additionalParams.isZeroStepOrderAllowed() ? zeroString : null));
            }
            if (additionalParams.getStepOrderSub() != null) {
                sql.append(" AND ")
                        .append(getCombinedConditionForInstructionColumn("sn1.STEP_ORDER_SUB",
                                "stepOrderSub",
                                additionalParams.isNullStepOrderSubAllowed(),
                                additionalParams.isZeroStepOrderSubAllowed() ? zeroString : null));
            }
            if (!StringHelper.isNullorEmpty(additionalParams.getRouteCode())) {
                sql.append(" AND ")
                        .append(getCombinedConditionForInstructionColumn("sn1.ROUTE_CODE",
                                "routeCode",
                                additionalParams.isNullRouteCodeAllowed(),
                                additionalParams.isNaRouteCodeAllowed() ? naString : null));
            }
            if (additionalParams.getRouteNumber() != null) {
                sql.append(" AND sn1.ROUTE_NUMBER = :routeNumber ");
            }
            if (additionalParams.getAlternate() != null) {
                sql.append(" AND sn1.ALTERNATE = :alternate ");
            }
            if (additionalParams.getMrpRouteRev() != null) {
                sql.append(" AND sn1.MRP_ROUTE_REV = :mrpRouteRev ");
            }
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        logger.error("TWJ-8760: SqlQuery " + sql);
        query.addEntity(SnSpecInstructions.class);
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("workOrder", workOrder);
        query.setParameter("changeEventNum", ((changeEventNum >= 0) ? changeEventNum : 0));
        if (additionalParams != null) {
            if (!StringHelper.isNullorEmpty(additionalParams.getOperationCode())) {
                query.setParameter("operationCode", additionalParams.getOperationCode());
            }
            if (!StringHelper.isNullorEmpty(additionalParams.getPartNumber())) {
                query.setParameter("partNumber", additionalParams.getPartNumber());
            }
            if (!StringHelper.isNullorEmpty(additionalParams.getPartRevision())) {
                query.setParameter("partRevision", additionalParams.getPartRevision());
            }
            if (additionalParams.getStepOrder() != null) {
                query.setParameter("stepOrder", additionalParams.getStepOrder());
            }
            if (additionalParams.getStepOrderSub() != null) {
                query.setParameter("stepOrderSub", additionalParams.getStepOrderSub());
            }
            if (!StringHelper.isNullorEmpty(additionalParams.getRouteCode())) {
                query.setParameter("routeCode", additionalParams.getRouteCode());
            }
            if (additionalParams.getRouteNumber() != null) {
                query.setParameter("routeNumber", additionalParams.getRouteNumber());
            }
            if (!StringHelper.isNullorEmpty(additionalParams.getAlternate())) {
                query.setParameter("alternate", additionalParams.getAlternate());
            }
            if (!StringHelper.isNullorEmpty(additionalParams.getMrpRouteRev())) {
                query.setParameter("mrpRouteRev", additionalParams.getMrpRouteRev());
            }
        }
        List<SnSpecInstructions> snSpecInstructionsList = query.list();
        if (snSpecInstructionsList != null) {
            for (SnSpecInstructions instruction : snSpecInstructionsList) {
                session.detach(instruction);
            }
        }
        logger.error("TWJ-8760: End of getSnSpecInstructionUptoChangeEvent ");
        return snSpecInstructionsList;
    }

    public Long maxRevisionOfASpecificInstruction(long specInstSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return maxRevisionOfASpecificInstruction(session, specInstSn, businessUnit);
    }

    public Long maxRevisionOfASpecificInstruction(Session session, long specInstSn, String businessUnit) {
        logger.error("TWJ-8760: Starting maxRevisionOfASpecificInstruction  ");
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(SPEC_INST_REV) AS MAXREV FROM SN_SPEC_INSTRUCTIONS WHERE SPEC_INST_SN = :specInstSn AND BUSINESS_UNIT = :bu ");

        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        NativeQuery query = session.createNativeQuery(sql.toString());
        logger.error("TWJ-8760: SqlQuery " + sql);
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.setParameter("bu", businessUnit);
        query.setParameter("specInstSn", specInstSn);
        Long max = (Long) query.uniqueResult();
        logger.error("TWJ-8760: End of maxRevisionOfASpecificInstruction ");
        return max == null ? 0L : max;
    }
}
