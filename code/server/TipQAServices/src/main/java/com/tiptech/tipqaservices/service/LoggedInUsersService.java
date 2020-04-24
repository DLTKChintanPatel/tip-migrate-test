// LINT_TAG 67440C223F0C09A43A3931A9E483BC3FB4C2CD94EC007C29689B759F14F47DBF
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqadatamodel.dto.LoggedInUserHistObjDTO;
import com.tiptech.tipqadatamodel.dto.LoggedInUsersHistResponseDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import com.tiptech.tipqaservices.util.NextDateInRange;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Service(value = "LoggedInUsersService")
public class LoggedInUsersService {
    @Autowired
    private LoggedInUsersDAO loggedInUsersDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private NextDateInRange nextDateInRange;

    public LoggedInUsersResponseDTO getLoggedInUsersList(LoggedInUsersRequestDTO request) throws Throwable {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        List<LoggedInUsersList> loggedInUsers = loggedInUsersDAO.getLoggedInUsers(request.isShowAllBu(), request.getBusinessUnit());
        response.setLoggedInUsersList(loggedInUsers);
        return response;
    }

    public boolean deleteLoggedInUsers(LoggedInUsersRequestDTO request, String sessionId) throws Throwable {
        return loggedInUsersDAO.deleteLoggedInUsers(request.getLoginId(), request.getBusinessUnit(), sessionId);
    }

    public void saveOrUpdateLoggedInUsers(LoggedInUsersRequestDTO request, String sessionId) throws Throwable {
        try {
            GLoggedInUsers userDetails = new GLoggedInUsers();
            userDetails.setLoginid(request.getLoginId());
            userDetails.setBusinessUnit(request.getBusinessUnit());
            userDetails.setSessionId(sessionId);
            boolean isLoginApi = request.getApi().toLowerCase().contains("login");
            loggedInUsersDAO.saveOrUpdateLoggedInUsers(userDetails, isLoginApi);
        } catch (Throwable e) {
            throw e;
        }
    }

    public LoggedInUsersHistResponseDTO getLoggedInUsersHist(LoggedInUsersRequestDTO request) {
        LoggedInUsersHistResponseDTO response = new LoggedInUsersHistResponseDTO();
        List<LoggedInUserHistObjDTO> histDataList = new ArrayList<>();
        String bu = request.isShowAllBu() ? "!!!" : request.getBusinessUnit();
        Date date = utilDAO.getDBCurrentDate();
        for(int i=0; i<=30;i++){
            LoggedInUserHistObjDTO obj = loggedInUsersDAO.getUserHistObject(date ,bu);
            histDataList.add(obj);
            date = nextDateInRange.calculateNextDate(date, -1, request.getBusinessUnit());
        }
        response.setLoginHistData(histDataList);
        return response;
    }
}
