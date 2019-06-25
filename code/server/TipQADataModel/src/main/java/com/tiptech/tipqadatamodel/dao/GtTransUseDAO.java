// LINT_TAG 1FDB92B407EA9377E6DF55DEC0548A71682A86AB3003ACF8DAE89E59DE204F1D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtTransUse;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.tiptech.tipqadatamodel.domain.ZNextId;

@Repository("GtTransUseDAO")
@Transactional
public class GtTransUseDAO extends BaseDAO {

    public GtTransUse getGtTransUseByPk(long gtTransUsePk) {
        Session session = sessionFactory.getCurrentSession();
        return session.get(GtTransUse.class, gtTransUsePk);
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
