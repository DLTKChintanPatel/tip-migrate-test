// LINT_TAG 8722D72270FB34A6FA921444061FD3147EEF58F65F413D992DD5F9F63D9C540B
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.RiSerial;
import java.util.ArrayList;
import java.util.List;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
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

    public void saveSISerials(Session session, RiSerial riSerial) throws Exception {
        session.saveOrUpdate(riSerial);
    }
    
    public  List<RiSerial> getRiSerialsByBU(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getRiSerialsByBU(session, businessUnit);
    }
    
    public  List<RiSerial> getRiSerialsByBU(Session session, String businessUnit){
      List<RiSerial> riSerials = new ArrayList<>();
      if (businessUnit != null) {
        
        Criteria cr = session.createCriteria(RiSerial.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        riSerials = (List<RiSerial>)cr.list();
      } 
      return riSerials;
    }
    @Transactional
    public List<RiSerial> getSerialsByReceiver(String businessUnit, String receiver){
        List<RiSerial> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiSerial.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("receiverNum",receiver));
        cr.add(Restrictions.eq("RStatus", "A"));
        response = (List<RiSerial>)cr.list();
        return response;
    }

    public List<RiSerial> getRiSerialList(String receiver, String partNumber, String riSerialSn, String businessUnit, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        return getRiSerialList(session, receiver, partNumber, riSerialSn, businessUnit, rStatus);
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

    public void inactivateRiSerial(Session session, String receiverNum, String partNum, String serialNum, String businessUnit) throws Exception {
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
