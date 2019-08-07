// LINT_TAG 9F074FD0E7FE0312B5577F6A7B984254C344F76A999DCFAC8BBA4BB51A4E5D82
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.LoggedInUsersDAO;
import com.tiptech.tipqadatamodel.domain.GLoggedInUsers;
import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;

import java.util.List;

@Service(value = "LoggedInUsersService")
public class LoggedInUsersService {
    @Autowired
    private LoggedInUsersDAO loggedInUsersDAO;

    public LoggedInUsersResponseDTO getLoggedInUsersList() throws Throwable {
        LoggedInUsersResponseDTO response = new LoggedInUsersResponseDTO();
        List<LoggedInUsersList> loggedInUsers = loggedInUsersDAO.getLoggedInUsers();
        response.setLoggedInUsersList(loggedInUsers);
        return response;
    }

    public boolean deleteLoggedInUsers(LoggedInUsersRequestDTO request) throws Throwable {
        return loggedInUsersDAO.deleteLoggedInUsers(request.getLoginId(), request.getBusinessUnit());
    }

    public void saveOrUpdateLoggedInUsers(LoggedInUsersRequestDTO request) throws Throwable {
        try {
            GLoggedInUsers userDetails = new GLoggedInUsers();
            String sessionId = RequestContextHolder.currentRequestAttributes().getSessionId();
            userDetails.setLoginid(request.getLoginId());
            userDetails.setBusinessUnit(request.getBusinessUnit());
            userDetails.setSessionId(sessionId);
            boolean isLoginApi = request.getApi().toLowerCase().contains("login");
            loggedInUsersDAO.saveOrUpdateLoggedInUsers(userDetails, isLoginApi);
        } catch (Throwable e) {
            throw e;
        }
    }
}
