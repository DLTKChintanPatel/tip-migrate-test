// LINT_TAG 4CD061EAE52A226B401AEA3E37AF0C2FDEDDFD860566995C1161D57109A8FEAB
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqadatamodel.dto.LoggedInUserHistObjDTO;
import com.tiptech.tipqadatamodel.dto.LoggedInUsersHistResponseDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service(value = "LoggedInUsersService")
public class LoggedInUsersService {
    @Autowired
    private LoggedInUsersDAO loggedInUsersDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private AcIdsDAO acIdsDAO;

    public LoggedInUsersResponseDTO getLoggedInUsersList(LoggedInUsersRequestDTO request) throws Throwable {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        List<LoggedInUsersList> loggedInUsers = loggedInUsersDAO.getLoggedInUsers(request.isShowAllBu(), request.getBusinessUnit());
        response.setLoggedInUsersList(loggedInUsers);

        List<String> loginIds = loggedInUsers.stream().map(x -> x.getLoginId()).collect(Collectors.toList());

        if (loginIds.size()!=0) {
            List<AcIds> acIdsList = acIdsDAO.getAcIdsList(loginIds);
            loggedInUsers = loggedInUsers.stream().map(user -> {
                AcIds acIds = acIdsList.stream().filter(x -> x.getLoginid().equals(user.getLoginId())).findFirst().orElse(new AcIds());
                user.setFirstName(acIds.getFirstname());
                user.setLastName(acIds.getLastname());
                return user;
            }).collect(Collectors.toList());
        }

        return response;
    }

    public boolean deleteLoggedInUsers(LoggedInUsersRequestDTO request, String sessionId) throws Throwable {
        return loggedInUsersDAO.deleteLoggedInUsers(request.getLoginId(), request.getBusinessUnit(), sessionId);
    }

    public void saveOrUpdateLoggedInUsers(LoggedInUsersRequestDTO request, String sessionId, String client) throws Throwable {
        try {
            GLoggedInUsers userDetails = new GLoggedInUsers();
            userDetails.setLoginid(request.getLoginId());
            userDetails.setBusinessUnit(request.getBusinessUnit());
            userDetails.setSessionId(sessionId);
            boolean isLoginApi = request.getApi().toLowerCase().contains("login");
            loggedInUsersDAO.saveOrUpdateLoggedInUsers(userDetails, isLoginApi, client);
        } catch (Throwable e) {
            throw e;
        }
    }

    public LoggedInUsersHistResponseDTO getLoggedInUsersHist(LoggedInUsersRequestDTO request) {
        LoggedInUsersHistResponseDTO response = new LoggedInUsersHistResponseDTO();
        String bu = request.isShowAllBu() ? "!!!" : request.getBusinessUnit();
        Date date = utilDAO.getCurrentUTCDate();
        List<LoggedInUserHistObjDTO> objList = loggedInUsersDAO.getUserHistObject(date ,bu);
        response.setLoginHistData(objList);
        return response;
    }

    public LoggedInUsersResponseDTO getModuleLicenseUsageData() throws Throwable {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        Date date = utilDAO.getCurrentUTCDate();

        Object[] countCurrent = loggedInUsersDAO.getLicenseUsageCurrent(date);
        if(countCurrent != null){
            response.setCurrentPeak(countCurrent[0] != null ? Long.parseLong(((Number) countCurrent[0]).toString()) : 0L);
            response.setCurrentAvg(countCurrent[1] != null ? Long.parseLong(((Number) countCurrent[1]).toString()) : 0L);
        }
        Object[] countWeek = loggedInUsersDAO.getLicenseUsageWeek(date);
        if(countWeek != null){
            response.setWeekPeak(countWeek[0] != null ? Long.parseLong(((Number) countWeek[0]).toString()) : 0L);
            response.setWeekAvg(countWeek[1] != null ? Long.parseLong(((Number) countWeek[1]).toString()) : 0L);
        }
        Object[] countMonth = loggedInUsersDAO.getLicenseUsageMonth(date);
        if(countMonth != null){
            response.setMonthPeak(countMonth[0] != null ? Long.parseLong(((Number) countMonth[0]).toString()) : 0L);
            response.setMonthAvg(countMonth[1] != null ? Long.parseLong(((Number) countMonth[1]).toString()) : 0L);
        }

        return response;
    }
}
