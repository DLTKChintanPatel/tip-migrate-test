package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Order;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "SnSpecInstDAO" )
@Transactional
public class SnSpecInstDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    public List<SnSpecInstructions> getSpecInstructions(String workOrder, String substWorkOrder, String partNumber, String substPartNumber, String operationCode, String partRev, String substPartRev, Long stepOrder, Long subStepOrder, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnSpecInstructions.class);
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.in("partNumber", new String[]{partNumber, substPartNumber}));
        cr.add(Restrictions.in("workOrder", new String[]{workOrder, substWorkOrder}));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.in("partRevision", new String[]{partRev, substPartRev}));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.or(
                Restrictions.isNull("stepOrder"),
                Restrictions.eq("stepOrder", stepOrder)
            ));
        cr.add(Restrictions.or(
                Restrictions.isNull("stepOrderSub"),
                Restrictions.eq("stepOrderSub", subStepOrder)
            ));
        cr.addOrder(Order.asc("specInstOrder"));
        return cr.list();
    }
    
    public List<SnSpecInstructions> getSnSpecInstructionsForSnTransHist(long snsn, String businessUnit, long revision){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("  SELECT SI.*\n" +
                    "    FROM SN_TRANS_SPEC_INST_REL SREL\n" +
                    "         LEFT JOIN SN_SPEC_INSTRUCTIONS SI\n" +
                    "             ON (    SI.SPEC_INST_SN = SREL.SPEC_INST_SN\n" +
                    "                 AND SI.SPEC_INST_REV = SREL.SPEC_INST_REV\n" +
                    "                 AND SI.BUSINESS_UNIT = SREL.BUSINESS_UNIT)\n" +
                    "   WHERE SREL.SNSN = :snsn AND SREL.REVISION = :revision AND SREL.BUSINESS_UNIT = :businessUnit \n" +
                    "ORDER BY SI.SPEC_INST_ORDER ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnSpecInstructions.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("revision", revision);
        query.setParameter("snsn", snsn);
        List<SnSpecInstructions> qlist = query.list();
        return qlist;
    }
}