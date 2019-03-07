// LINT_TAG E35509F5948D6B8D6F724AFA4217025223D76FC9EDCB530F1358AF9D0E17FDC2
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtTransUse;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository("GtTransUseDAO")
@Transactional
public class GtTransUseDAO extends BaseDAO {

    public GtTransUse getGtTransUseByPk(long gtTransUsePk) {
        Session session = sessionFactory.getCurrentSession();
        return session.get(GtTransUse.class, gtTransUsePk);
    }
}
