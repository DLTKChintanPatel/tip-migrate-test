// LINT_TAG E6433B4C16FBB5A6F20922A110B2A350B66B4C431FEE07AB06E11CD532E8AF0B
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.RiSerial;
import java.util.ArrayList;
import java.util.List;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */

@Repository(value = "RiSerialsDAO")
public class RiSerialsDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public void saveSISerials(RiSerial riSerial) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(riSerial);
            tx.commit();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    public void saveSISerials(Session session, RiSerial riSerial) {
        session.saveOrUpdate(riSerial);
    }
    
    public  List<RiSerial> getRiSerialsByBU(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getRiSerialsByBU(session, businessUnit);
    }
    
    public  List<RiSerial> getRiSerialsByBU(Session session, String businessUnit){
        List<RiSerial> riSerials = new ArrayList<>();

        if (businessUnit != null) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
            riSerials = queryList(RiSerial.class, conditions, session);
        }

        return riSerials;
    }
    @Transactional
    public List<RiSerial> getSerialsByReceiver(String businessUnit, String receiver){
        List<RiSerial> response = new ArrayList<>();
        List<QueryCondition> conditions = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiver));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        response = queryList(RiSerial.class, conditions, session);
        return response;
    }

    public List<RiSerial> getRiSerialList(Session session, String receiver, String partNumber, String riSerialSn, String businessUnit, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiver));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "riSerialSn", riSerialSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(RiSerial.class, conditions, session);
    }

    public void inactivateRiSerial(Session session, String receiverNum, String partNum, String serialNum, String businessUnit) {
        List <RiSerial> riSerialList = getRiSerialList(session, receiverNum, partNum, serialNum, businessUnit, "A");
        if (riSerialList != null && riSerialList.size() > 0) {
            RiSerial riSerial = riSerialList.get(0);
            riSerial.setRStatus("I");
            saveSISerials(session, riSerial);
        }
    }

    public RiSerial prepareNewRiSerialFromRiTransact(RiTransact riTransact) {
        RiSerial riSerial = new RiSerial();
        riSerial.setReceiverNum(riTransact.getReceiverNum());
        riSerial.setPartNumber(riTransact.getPartNumber());
        riSerial.setRiSerialSn(riTransact.getBeginningSn());
        riSerial.setRiStatus("O");
        riSerial.setRStatus("A");
        riSerial.setBusinessUnit(riTransact.getBusinessUnit());
        return riSerial;
    }
    
}
