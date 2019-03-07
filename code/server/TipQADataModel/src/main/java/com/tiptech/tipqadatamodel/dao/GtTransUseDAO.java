// LINT_TAG C3BC1EFB9FD9D52239BD587E1433B829B71B78140513FF5679692767030563C6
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
