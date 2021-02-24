// LINT_TAG 769710E21C46DF5FF7946ABA0C54888B6BE500FAD6DDBC4D0E1D00EA698F1C6C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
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
        Criteria cr = session.createCriteria(SnSpecInstructions.class);
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.in("partNumber", new String[]{partNumber, substPartNumber}));
        cr.add(Restrictions.in("workOrder", new String[]{workOrder, substWorkOrder}));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.in("partRevision", new String[]{partRev, substPartRev}));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.or(Restrictions.isNull("stepOrder"), Restrictions.eq("stepOrder", stepOrder)));
        cr.add(Restrictions.or(Restrictions.isNull("stepOrderSub"), Restrictions.eq("stepOrderSub", subStepOrder)));
        cr.addOrder(Order.asc("specInstOrder"));
        return cr.list();
    }

    public List<SnSpecInstructions> getSnSpecInstructionsForSnTransHist(long snsn, String businessUnit, long revision) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(
                "  SELECT SI.*\n" + "    FROM SN_TRANS_SPEC_INST_REL SREL\n" + "         LEFT JOIN " +
                        "SN_SPEC_INSTRUCTIONS SI\n" + "             ON (    SI.SPEC_INST_SN = SREL.SPEC_INST_SN\n" +
                        "                 AND SI.SPEC_INST_REV = SREL.SPEC_INST_REV\n" + "                 AND SI" +
                        ".BUSINESS_UNIT = SREL.BUSINESS_UNIT)\n" + "   WHERE SREL.SNSN = :snsn AND SREL.REVISION = " +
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

    public List<SnSpecInstructions> getSnSpecInstructionForChangeEvent(String workOrder, String businessUnit,
                                                                 String operationCode, long stepOrder,
                                                                 long stepOrderSub, long changeEventNum) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(
                " SELECT * FROM SN_SPEC_INSTRUCTIONS sn1  " +
                        " WHERE sn1.WORK_ORDER IN :woList  \n" +
                        " AND sn1.BUSINESS_UNIT = :businessUnit \n" +
                        " AND sn1.STEP_ORDER = :stepOrder \n" +
                        " AND sn1.STEP_ORDER_SUB = :stepOrderSub \n" +
                        " AND sn1.OPERATION_CODE = :operationCode \n" +
                        " AND sn1.SPEC_INST_REV = (SELECT max(SPEC_INST_REV) from SN_SPEC_INSTRUCTIONS sn2 WHERE sn1.SPEC_INST_SN = sn2.SPEC_INST_SN AND sn1.BUSINESS_UNIT = sn2.BUSINESS_UNIT and sn2.CHANGE_EVENT_NUM <= :changeEventNum) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnSpecInstructions.class);
        query.setParameter("businessUnit", businessUnit);

        List<String> woList = new ArrayList<>();
        woList.add(workOrder);
        woList.add("N/A");
        query.setParameter("woList", woList);

        query.setParameter("operationCode", operationCode);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("stepOrderSub", stepOrderSub);
        query.setParameter("changeEventNum", changeEventNum);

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
                " SELECT * FROM SN_SPEC_INSTRUCTIONS sn1  " +
                        " WHERE sn1.WORK_ORDER = :workOrder  \n" +
                        " AND sn1.BUSINESS_UNIT = :businessUnit \n" +
                        " AND sn1.SPEC_INST_REV = (SELECT max(SPEC_INST_REV) from SN_SPEC_INSTRUCTIONS sn2 WHERE sn1.SPEC_INST_SN = sn2.SPEC_INST_SN AND sn1.BUSINESS_UNIT = sn2.BUSINESS_UNIT and sn2.CHANGE_EVENT_NUM = :changeEventNum) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnSpecInstructions.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        query.setParameter("changeEventNum", changeEventNum);
        List<SnSpecInstructions> snSpecInstructionsList = query.list();
        return snSpecInstructionsList;
    }
}
