// LINT_TAG DED755D1366FCC67305B8611F659F919AACBB2434EC56693BD41F23AF6CA3C4E
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoggedInUsersHistResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.LoggedInUsersRequestDTO;
import com.tiptech.tipqaservices.dto.LoggedInUsersResponseDTO;
import com.tiptech.tipqaservices.service.LoggedInUsersService;
import com.tiptech.tipqaservices.service.UserInfo;
import jakarta.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.transaction.annotation.Transactional;
import java.util.Date;


@RestController(value = "LoggedInUsersController")
public class LoggedInUsersController {
    final static Logger logger = LogManager.getLogger(LoggedInUsersController.class);

    @Autowired
    private LoggedInUsersService loggedInUsersService;

    @Autowired
    private HttpSession httpSession;
    
    @Autowired
    private UserInfo userInfo;

    @RequestMapping(value = "/getLoggedInUsersList", method = RequestMethod.PUT)
    @Transactional
    public LoggedInUsersResponseDTO getLoggedInUsers(@RequestBody LoggedInUsersRequestDTO request) {
        LoggedInUsersResponseDTO response;
        //this end-point is being called by application periodically for validation purposes
        try {
                response = loggedInUsersService.getLoggedInUsersList(request);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new LoggedInUsersResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/deleteLoggedInUsers", method = RequestMethod.PUT)
    public void deleteLoggedInUsers(@RequestBody LoggedInUsersRequestDTO request, HttpServletRequest req) {
        String sessionId = req.getSession().getId();
        //this end-point is being called from app.component and baseComponent.controller
        try {
            loggedInUsersService.deleteLoggedInUsers(request, sessionId);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
        }
    }

    @RequestMapping(value = "/saveOrUpdateLoggedInUsers", method = RequestMethod.PUT)
    public void saveOrUpdateLoggedInUsers(@RequestBody LoggedInUsersRequestDTO request, HttpServletRequest req) {
        String sessionId = req.getSession().getId();
        //this end-point is being called from app.component and dashboard.service
        
        // SECURITY FIX: Bug 2459542 - Prevent session hijacking through loginId manipulation
        // Use UserInfo as single source of truth for all user data
        if (userInfo == null || !userInfo.isIsAuthenticated()) {
            logger.warn("No authenticated user in session: {} - UserInfo: {} - silently ignoring request", 
                       sessionId, (userInfo != null ? "unauthenticated" : "null"));
            return; // Silent failure for invalid sessions
        }
        
        String authenticatedLoginId = userInfo.getLoginId();
        String authenticatedBusinessUnit = userInfo.getBusinessUnit();
        
        // Additional validation for complete user data
        if (authenticatedLoginId == null || authenticatedBusinessUnit == null) {
            logger.warn("Incomplete user info in session: {} - LoginId: {}, BusinessUnit: {} - silently ignoring request", 
                       sessionId, authenticatedLoginId, authenticatedBusinessUnit);
            return; // Silent failure for incomplete user data
        }
        
        // SECURITY: Detect manipulation attempts (silent detection)
        boolean loginIdManipulation = !authenticatedLoginId.equals(request.getLoginId());
        boolean businessUnitManipulation = !authenticatedBusinessUnit.equals(request.getBusinessUnit());
        
        if (loginIdManipulation || businessUnitManipulation) {
            // SILENT SECURITY LOGGING - Don't alert attacker
            logger.error("SECURITY_ALERT: Session manipulation detected - " +
                        "SessionLoginId: '{}' RequestLoginId: '{}' " +
                        "SessionBU: '{}' RequestBU: '{}' " +
                        "SessionId: '{}' RemoteHost: '{}' UserAgent: '{}' " +
                        "API: '{}' Timestamp: '{}'", 
                        authenticatedLoginId, request.getLoginId(),
                        authenticatedBusinessUnit, request.getBusinessUnit(),
                        sessionId, req.getRemoteHost(), req.getHeader("User-Agent"),
                        request.getApi(), new Date());
            
            // TODO Suggestion: Add security alert service integration here

            
            // CONTINUE WITH LEGITIMATE DATA - Use session values, not client payload
            request.setLoginId(authenticatedLoginId);
            request.setBusinessUnit(authenticatedBusinessUnit);
        }
        
        try {
            if (request.getApi().toLowerCase().contains("logout")) {
                loggedInUsersService.deleteLoggedInUsers(request, sessionId);
            } else {
                loggedInUsersService.saveOrUpdateLoggedInUsers(request, sessionId, req.getRemoteHost());
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
        }
    }

    @RequestMapping(value = "/getLoggedInUsersHist", method = RequestMethod.PUT)
    public LoggedInUsersHistResponseDTO getLoggedInUsersHist(@RequestBody LoggedInUsersRequestDTO request) {
        LoggedInUsersHistResponseDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmLoggedInUser326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = loggedInUsersService.getLoggedInUsersHist(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new LoggedInUsersHistResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getModuleLicenseUsageData", method = RequestMethod.PUT)
    public LoggedInUsersResponseDTO getModuleLicenseUsage(@RequestBody BaseRequestDTO request) {
        LoggedInUsersResponseDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"ACfrmLoggedInUser326"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = loggedInUsersService.getModuleLicenseUsageData(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new LoggedInUsersResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
