// LINT_TAG 9430672F7D261269CC1A4C799180B75568C1493B220D5BD1ADAF8105129DAA02
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import org.hibernate.Criteria;
import org.hibernate.Session;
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
            e.printStackTrace();
        } finally {
            session.close();
        }
        return response;
    }
}
