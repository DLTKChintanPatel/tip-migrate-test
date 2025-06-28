// LINT_TAG 8DC59BDD09C3B8302A9EF3996B22686D98043144D67A8242E3B434CA9A041121
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtTransUse;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

@Repository("GtTransUseDAO")
@Transactional
public class GtTransUseDAO extends BaseDAO {

    public GtTransUse getGtTransUseByPk(long gtTransUsePk) {
        Session session = sessionFactory.getCurrentSession();
        return session.get(GtTransUse.class, gtTransUsePk);
    }

    public GtTransUse getTransUse(String toolNum, List<String> buList, String toolNumStatus) {

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtTransUse> criteria = builder.createQuery(GtTransUse.class);
        Root<GtTransUse> root = criteria.from(GtTransUse.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("toolNum"), toolNum));
        predicates.add(builder.equal(root.get("toolNumStatus"), toolNumStatus));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GtTransUse> rlist = session.createQuery(criteria).getResultList();
        GtTransUse retval = null;
        if (!rlist.isEmpty()) {
            retval = rlist.get(0);
        }
        return retval;
    }
    
    public void saveOrUpdateGtTransUse(GtTransUse gtTransUse, boolean isNewRecord) throws Exception {
        if(gtTransUse.getGtTransUsePk() == 0 ){
            ZNextId zNextIdSn = null;
            if (gtTransUse.getTransUseSn() == 0) {
                zNextIdSn = getNext("GT_TRANS_USE", gtTransUse.getBusinessUnit(), "TRANS_USE_SN");
                gtTransUse.setTransUseSn(zNextIdSn.getNextId());
            }
            ZNextId zNextIdGroupSn = null;
            if (gtTransUse.getToolUseGroup() == 0) {
                zNextIdGroupSn = getNext("GT_TRANS_USE", gtTransUse.getBusinessUnit(), "TOOL_USE_GROUP");
                gtTransUse.setToolUseGroup(zNextIdGroupSn.getNextId());
            }
        }
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtTransUse);
            } else {
                session.update(gtTransUse);
            }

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
}
