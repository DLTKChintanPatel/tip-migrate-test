// LINT_TAG 127A19F7364E91E86B8BC20054DCBB348E71276426C74FD9E2623C9A42AEF261
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "LoggedInUsersDAO")
public class LoggedInUsersDAO extends BaseDAO {

    public List<LoggedInUsersList> getLoggedInUsers() {
        List<LoggedInUsersList> response = new ArrayList<>();
        Session session = sessionFactory.openSession();
        try {
            Criteria cr = session.createCriteria(GLoggedInUsers.class);
            List<GLoggedInUsers> gLoggedInUsers = cr.list();

            for (GLoggedInUsers items: gLoggedInUsers) {
                LoggedInUsersList cur = new LoggedInUsersList();
                cur.setLoginId(items.getLoginid());
                cur.setBusinessUnit(items.getBusinessUnit());
                cur.setMachine(items.getMachine());
                cur.setConnectTime(items.getConnectTime());
                cur.setLastActive(items.getLastActive());
                response.add(cur);
            }
        } catch (Exception e) {
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public void saveOrUpdateLoggedInUsers(GLoggedInUsers request) {
        Session session = sessionFactory.openSession();
        try {
            Criteria cr = session.createCriteria(GLoggedInUsers.class);
            cr.add(Restrictions.eq("businessUnit", request.getBusinessUnit()));
            cr.add(Restrictions.eq("loginid", request.getLoginid()));
            List<GLoggedInUsers> response =  (List<GLoggedInUsers>) cr.list();
            if (response.size() > 0) {
                request.setgLoggedInUsersPk(response.get(0).getgLoggedInUsersPk());
            }
            saveOrUpdate(request);
        } finally {
            session.close();
        }
    }

    public boolean deleteLoggedInUsers(String loginId, String businessUnit) {
        Session session = sessionFactory.openSession();
        boolean success = false;
        try {
            Criteria cr = session.createCriteria(GLoggedInUsers.class);
            cr.add(Restrictions.eq("loginid", loginId));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            List<GLoggedInUsers> response = (List<GLoggedInUsers>) cr.list();

            GLoggedInUsers userDetails = new GLoggedInUsers();
            userDetails.setgLoggedInUsersPk(response.get(0).getgLoggedInUsersPk());
            userDetails.setLoginid(loginId);
            userDetails.setBusinessUnit(businessUnit);
            userDetails.setrStatus("I");
            userDetails.setConnectTime(response.get(0).getConnectTime());
            userDetails.setMachine(response.get(0).getMachine());
            userDetails.setLastActive(response.get(0).getLastActive());

            saveOrUpdate(userDetails);
            success = true;
        } catch (Exception e) {
            throw e;
        } finally {
            session.close();
        }
        return success;
    }
}
