// LINT_TAG D625B50829E590842309932146B538DCEC34B207C3F895FA11734FA915AE7FBE
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "gHostTransDAO")
public class GHostTransDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTrans(GHostTrans gHostTrans, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        try {
            if(isNew) {
                session.save(gHostTrans);
            } else {
                session.update(gHostTrans);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {

        }
    }

}
