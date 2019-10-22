// LINT_TAG 1C19F89B1A79684548A2267133965B5EBEA3AF26DF47D1877BB3A1DE989AE215
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.web.context.request.RequestContextHolder;

import java.net.InetAddress;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

@Repository(value = "LoggedInUsersDAO")
public class LoggedInUsersDAO extends BaseDAO {

    @Autowired
    private GSetupDAO gSetupDAO;

    public List<LoggedInUsersList> getLoggedInUsers() {
        List<LoggedInUsersList> response = new ArrayList<>();
        Session session = sessionFactory.openSession();

        final long ONE_MINUTE_IN_MILLIS = 60000;
        short minute = gSetupDAO.getGSetup().getInactiveUserTime();
        List<GLoggedInUsers> toDelete = new ArrayList<>();

        try {
            Criteria cr = session.createCriteria(GLoggedInUsers.class);
            List<GLoggedInUsers> gLoggedInUsers = cr.list();
            Calendar date = Calendar.getInstance();
            long t = date.getTimeInMillis();
            for (GLoggedInUsers items: gLoggedInUsers) {
                LoggedInUsersList cur = new LoggedInUsersList();
                cur.setLoginId(items.getLoginid());
                cur.setBusinessUnit(items.getBusinessUnit());
                cur.setMachine(items.getMachine());
                cur.setConnectTime(items.getConnectTime());
                cur.setLastActive(items.getLastActive());

                Date afterSubtract = new Date(t - (minute * ONE_MINUTE_IN_MILLIS));
                if (afterSubtract.after(items.getLastActive())) {
                    toDelete.add(items);
                } else {
                    response.add(cur);
                }
            }
            if (toDelete.size() > 0) {
                deleteObjects(toDelete);
            }
        } catch (Exception e) {
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public void saveOrUpdateLoggedInUsers(GLoggedInUsers request, boolean isLoginApi) {
        Session session = sessionFactory.openSession();
        try {
            Criteria cr = session.createCriteria(GLoggedInUsers.class);
            Date date = new Date();
            cr.add(Restrictions.eq("businessUnit", request.getBusinessUnit()));
            cr.add(Restrictions.eq("loginid", request.getLoginid()));
            cr.add(Restrictions.eq("sessionId", request.getSessionId()));
            List<GLoggedInUsers> response =  (List<GLoggedInUsers>) cr.list();

            /*User already exists with same sessionId*/
            if (response.size() > 0) {
                request.setgLoggedInUsersPk(response.get(0).getgLoggedInUsersPk());
                request.setConnectTime((isLoginApi) ? date : response.get(0).getConnectTime());
                request.setMachine(InetAddress.getLocalHost().getHostName());
                request.setLastActive(date);
            }
            else {
                /*check if user with same (loginId, businessUnit, Machine) exists*/
                Criteria sql = session.createCriteria(GLoggedInUsers.class);
                sql.add(Restrictions.eq("businessUnit", request.getBusinessUnit()));
                sql.add(Restrictions.eq("loginid", request.getLoginid()));
                sql.add(Restrictions.eq("machine", InetAddress.getLocalHost().getHostName()));
                List<GLoggedInUsers> duplicate = (List<GLoggedInUsers>) sql.list();

                request.setConnectTime(date);
                request.setLastActive(date);
                request.setMachine(InetAddress.getLocalHost().getHostName());

                if (duplicate.size() > 0) {
                    request.setgLoggedInUsersPk(duplicate.get(0).getgLoggedInUsersPk());
                    request.setConnectTime((isLoginApi) ? date : duplicate.get(0).getConnectTime());
                }
            }
            saveOrUpdate(request);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
    }

    public boolean deleteLoggedInUsers(String loginId, String businessUnit) {
        Session session = sessionFactory.openSession();
        boolean success = false;
        try {
            Criteria cr = session.createCriteria(GLoggedInUsers.class);
            String sessionId = RequestContextHolder.currentRequestAttributes().getSessionId();
            cr.add(Restrictions.eq("loginid", loginId));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("sessionId", sessionId));
            List<GLoggedInUsers> response = (List<GLoggedInUsers>) cr.list();

            if (response != null && !response.isEmpty()) {
                GLoggedInUsers userDetails = new GLoggedInUsers();
                userDetails.setgLoggedInUsersPk(response.get(0).getgLoggedInUsersPk());
                userDetails.setLoginid(loginId);
                userDetails.setBusinessUnit(businessUnit);
                userDetails.setSessionId(sessionId);
                userDetails.setConnectTime(response.get(0).getConnectTime());
                userDetails.setMachine(response.get(0).getMachine());
                userDetails.setLastActive(response.get(0).getLastActive());

                deleteObject(userDetails);
            }
            success = true;
        } catch (Exception e) {
            throw e;
        } finally {
            session.close();
        }
        return success;
    }
}
