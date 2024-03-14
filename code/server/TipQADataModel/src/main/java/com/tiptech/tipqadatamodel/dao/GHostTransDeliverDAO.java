// LINT_TAG AD3A8E29FDC82FB1B0AFF71C7362DF414E5EC33CD1E83BE7675903FFFF2B4A7
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository(value = "gHostTransDeliverDAO")
@Transactional
public class GHostTransDeliverDAO {
    final static Logger logger = LogManager.getLogger(GHostTransDeliverDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTransDeliver(GHostTransDeliver gHostTransDeliver, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        try {
            if(isNew) {
                session.save(gHostTransDeliver);
            } else {
                session.update(gHostTransDeliver);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {

        }
    }

    public GHostTransDeliver getTransDeliverByGHostTrans(GHostTrans gHostTrans)  {
        Session session = null;
        GHostTransDeliver response = new GHostTransDeliver();
        try {
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT G_HOST_TRANS_DELIVER.* FROM G_HOST_TRANS_DELIVER WHERE TRANSTAT = 'W' ");
            sql.append(" AND PARENT_TRANSACTION_ID = :parentTransactionID");
            sql.append(" AND BUSINESS_UNIT = :businessUnit");

            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("parentTransactionID", Long.parseLong(gHostTrans.getHostOrderNumber()));
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());
            sqlQuery.addEntity(GHostTransDeliver.class);

            List<GHostTransDeliver> queryResult = (List<GHostTransDeliver>) sqlQuery.list();
            if (queryResult != null && queryResult.size() > 0) {
                response = queryResult.get(0);
            }
        } catch (Exception ex) {
            logger.error("GHostTransDeliverDAO.getTransDeliverByGHostTrans Exception ", ex);
            throw ex;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

}
