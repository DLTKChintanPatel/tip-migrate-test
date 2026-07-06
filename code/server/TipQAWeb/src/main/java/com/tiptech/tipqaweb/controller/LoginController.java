// LINT_TAG 6E874256CF995BCDD0B6ECE369B784DA2E0CD99B0A0FC2E0A82EDEB308EFC284
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableAccess;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.domain.MessageJob;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.SQMDashboardPrefsDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.VersionInfoResponse;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaservices.dto.ChangeBURequestDTO;
import com.tiptech.tipqaservices.dto.ChangeBUResponseDTO;
import com.tiptech.tipqaservices.dto.OtherUserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.OtherUserChangePinRequestDTO;
import com.tiptech.tipqaservices.dto.SQMDashboardPrefsRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListRequestDTO;
import com.tiptech.tipqaservices.dto.TransactionLogDTO;
import com.tiptech.tipqaservices.dto.CreatePinRequestDTO;
import com.tiptech.tipqaservices.dto.VerifyPinRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserModuleSkillsRequestDTO;
import com.tiptech.tipqaservices.dto.UserModuleSkillsResponseDTO;
import com.tiptech.tipqaservices.dto.ValidatePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.ValidatePasswordResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateUserSkillsResponseDTO;
import com.tiptech.tipqaservices.dto.getBUObjectRequestDTO;
import com.tiptech.tipqaservices.dto.getLanguageRequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBURequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBUResponseDTO;
import com.tiptech.tipqaservices.service.LanguageService;
import com.tiptech.tipqaservices.service.LoggedInUsersService;
import com.tiptech.tipqaservices.service.TransactionLogService;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaservices.service.VersionInfoService;
import com.tiptech.tipqaweb.security.TipUser;
import com.tiptech.tipqaweb.service.PushNotificationService;
import jakarta.servlet.http.HttpServletResponse;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationServiceException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.context.SecurityContextHolderStrategy;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.saml2.provider.service.authentication.Saml2AuthenticatedPrincipal;
import org.springframework.security.saml2.provider.service.authentication.Saml2Authentication;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import javax.sql.rowset.serial.SerialClob;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ExecutionException;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

import com.tiptech.tipqaweb.security.EncryptionPassPhraseGenerator;

import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.UserSettingsService;
import com.tiptech.tipqaservices.dto.UserSettingsRequestDTO;
import com.tiptech.tipqaservices.dto.UserSettingsResponseDTO;

import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.fasterxml.jackson.databind.JsonNode;

@RestController(value = "LoginController")
public class LoginController {

    final static Logger logger = LogManager.getLogger(LoginController.class);

    @Autowired
    private ServletContext context;
    
    @Autowired
    private UserService userService;

    @Autowired
    private UserInfo userInfo;
       
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private TransactionLogService transactionLogService;
    
    @Autowired
    private VersionInfoService versionInfoService;

    @Autowired
    private LanguageService langService;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    private UserSettingsService userSettingsService;

    @Autowired
    private PushNotificationService pushNotificationService;

    private SecurityContextRepository securityContextRepository =
            new HttpSessionSecurityContextRepository();

    final SecurityContextHolderStrategy securityContextHolderStrategy = SecurityContextHolder.getContextHolderStrategy();


    public LoginController() {
    }

    private void setSessionTimeout(UserLoginResponseDTO userLogin, HttpServletRequest request) {
        if (!isNull(userLogin.getSetupObj())) {
            short defaultInactiveUserTime = 120;
            if (!isNull(userLogin.getSetupObj().getInactiveUserTime()) && userLogin.getSetupObj().getInactiveUserTime() > 0) {
                defaultInactiveUserTime =  userLogin.getSetupObj().getInactiveUserTime();
            }
            HttpSession session = request.getSession(false);
            if (session != null) {
                session.setMaxInactiveInterval(defaultInactiveUserTime * 60);
            }
        }
    }
    
    // TODO - rjw, should not be used anywhere, Portal has been removed
//    @RequestMapping(value = "/login", method = RequestMethod.PUT)
//    public UserLoginResponseDTO portalLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
//        try {  //mob: Added HttpServletRequest to get client ipAddress
//            userLoginRequestDTO.setRemoteHost(request.getRemoteHost());
//            UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, true, "PORTAL", context.getRealPath(""));
//            return resp;
//        } catch (Exception e) {
//            System.out.println(userLoginRequestDTO.toString());
//            logger.error(e.getMessage(), e);
//            UserLoginResponseDTO response = new UserLoginResponseDTO();
//            response.setMessage("Service failed due to unexpected exception.");
//            return response;
//        }
//    }

    @RequestMapping(value = "/iframe/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {  //mob: Added HttpServletRequest to get client ipAddress
            userLoginRequestDTO.setRemoteHost(request.getRemoteHost());
            UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, false, EnumTypes.APPLICATION_ID.IFRAME, context.getRealPath(""), request.getSession().getId());
            setSessionTimeout(resp, request);
            return resp;
        } catch (Throwable e) {
            System.out.println(userLoginRequestDTO.toString());
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception: " + e.getMessage());
            return response;
        }
   }

    @RequestMapping(value = "/authorize", method = RequestMethod.PUT)
    public Object authorization(@RequestBody String client, HttpServletRequest request) throws FileNotFoundException, IOException{
        return PropertyUtil.getSystemPropertyObjectAsJSON(context.getRealPath(""));
    }
    @RequestMapping(value = "/sfs/getUser", method = RequestMethod.PUT)
    public UserLoginResponseDTO sfsGetUser(HttpServletRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserLoginResponseDTO response = null;
        logger.info("sessionId :"+request.getSession().getId());
        logger.info("authentication.getName :"+authentication.getName());
        UserLoginRequestDTO requestDTO = new UserLoginRequestDTO();
        boolean addTipInfoToAuth = false;
         boolean samlAuthEnabled = false;
        try{
//            SAMLCredential credential = (SAMLCredential)authentication.getCredentials();
//            logger.info("credential:"+ credential);
//            logger.info("credential attribute:"+ credential.getAttributes().toString());
//            logger.info("credential loginid:"+ credential.getAttributeAsString("loginId"));
//            requestDTO.setLoginId(credential.getAttributeAsString("loginId"));
//            addTipInfoToAuth = true;
//            logger.info("SAML Login Enabled");
//            samlAuthEnabled = true;
        }catch(Throwable e){
            logger.info(e.getMessage());
            requestDTO.setLoginId(authentication.getName());
        }       
        try {
            requestDTO.setRemoteHost(request.getRemoteHost());
            response = userService.login(requestDTO, false, EnumTypes.APPLICATION_ID.SFS_AUTHENTICATED, context.getRealPath(""), request.getSession().getId());

            if (addTipInfoToAuth) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), requestDTO.getLoginId(), "none", response.getIsSupplier(), response.getModuleId(), request.getSession().getId(), grantedAuths);
                authentication = new UsernamePasswordAuthenticationToken(principal, "none", grantedAuths);
                SecurityContextHolder.getContext().setAuthentication(authentication);
                setSessionTimeout(response, request);
            }            
        } catch (Throwable e) {
            e.printStackTrace();
            throw new AuthenticationServiceException(e.getMessage());
        }
        if(samlAuthEnabled) {
            response.setSamlUser(true);
        }
        return response;
    }
    
    @RequestMapping(value = "/sfs/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO sfsLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request, HttpServletResponse resp) {
        UserLoginResponseDTO response = null;
//        srAgentService.startCron(userLoginRequestDTO.getLoginId()); 
        try {
            UserLoginRequestDTO login = new UserLoginRequestDTO();
            String username = userLoginRequestDTO.getLoginId();
            String password = userLoginRequestDTO.getPassword();
            logger.info("Username: "+ username + ", Sessionid: "+ request.getSession().getId());
            login.setLoginId(username);
            login.setPassword(password); 
            
            try {
                login.setRemoteHost(request.getRemoteHost());
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SFS, context.getRealPath(""), request.getSession().getId());
            } catch (Exception e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
                //We do not need to worry about password because user is already authenticated by third party
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), username, password, response.getIsSupplier(), response.getModuleId(), request.getSession().getId(), grantedAuths);
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
//                SecurityContextHolder.getContext().setAuthentication(auth);
                SecurityContext context = securityContextHolderStrategy.createEmptyContext();
                context.setAuthentication(auth);
                securityContextHolderStrategy.setContext(context);
                securityContextRepository.saveContext(SecurityContextHolder.getContext(), request, resp);
                setSessionTimeout(response, request);
            } else { 
//                SecurityContextHolder.getContext().setAuthentication(null);
            }
        } catch (UsernameNotFoundException e) {
            System.out.println(userLoginRequestDTO.toString());
//            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return response;
        } catch (Throwable f) {
            logger.info("Failure in autoLogin", f);
            response = new UserLoginResponseDTO();
            response.setMessage(f.getMessage());
        }
        logger.info("response: "+ response);
        return response;
   }
    @LoggableAccess
    @RequestMapping(value = "/sm/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO sqmLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request, HttpServletResponse resp) throws Exception, Throwable {
        UserLoginResponseDTO response = new UserLoginResponseDTO();
        try {
            UserLoginRequestDTO login = new UserLoginRequestDTO();
            String username = userLoginRequestDTO.getLoginId();
            String password = userLoginRequestDTO.getPassword();
            logger.info("Username: "+ username + ", Sessionid: "+ request.getSession().getId());
            login.setLoginId(username);
            login.setPassword(password); 
            login.setRemoteHost(request.getRemoteHost());
            login.setSignOutFromOtherDevice(userLoginRequestDTO.getSignOutFromOtherDevice());
            //If module id doesn't work in request then default it to SQM for now
            if(userLoginRequestDTO.getModuleId() != null && "SFE".equals(userLoginRequestDTO.getModuleId())) {
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SFE, context.getRealPath(""), request.getSession().getId());
            } else {
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SQM, context.getRealPath(""), request.getSession().getId());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                if(userLoginRequestDTO.getSignOutFromOtherDevice() != null && userLoginRequestDTO.getSignOutFromOtherDevice()) {
                    record NotificationPayload(String sessionId, String loginId, String action) {}
                    NotificationPayload payload = new NotificationPayload(request.getSession().getId(), response.getLoginId(), "signout");
                    pushNotificationService.publish("signout", payload);
                }
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
               EncryptionPassPhraseGenerator encryptionPassPhraseGenerator = new EncryptionPassPhraseGenerator();
                String passphrase = encryptionPassPhraseGenerator.generatePassPhraseForCurrentSession();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
                //We do not need to worry about password because user is already authenticated by third party
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), username, password, response.getIsSupplier(), response.getModuleId(), request.getSession().getId(), grantedAuths);
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
//                SecurityContextHolder.getContext().setAuthentication(auth);
                SecurityContext context = securityContextHolderStrategy.createEmptyContext();
                context.setAuthentication(auth);
                securityContextHolderStrategy.setContext(context);
                securityContextRepository.saveContext(SecurityContextHolder.getContext(), request, resp);

                HttpSession currentSession = request.getSession();
                if(currentSession != null){
                    currentSession.setAttribute("passphrase", passphrase);
//                    currentSession.setAttribute("menuAccessMap", response.getMenuAccessMap());
//                    currentSession.setAttribute("userLogin", response.getLoginId());
                    response.setPassPhrase(passphrase);
                }

            setSessionTimeout(response, request);
            } else { 
//                SecurityContextHolder.getContext().setAuthentication(null);
            }
        } catch (UsernameNotFoundException e) {
            System.out.println(userLoginRequestDTO.toString());
//            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return response;
        } catch (Exception e) {
            response.setIsAuthenticated(false);
            String errorMessage = e.getMessage();
            String userMessage;

            // Initializing language properties to ensure they're loaded
            try {
                PropertyUtil.getAllPropertyObjectsAsJSON(context.getRealPath(""), null);
            } catch (Exception propEx) {
                logger.warn("Failed to reload language properties", propEx);
            }

            if (errorMessage != null && errorMessage.toLowerCase().contains("invalid column")) {
                userMessage = PropertyUtil.getString("LOGIN_INVALID_DB_STRUCTURE_ERROR");
            } else if (errorMessage != null && errorMessage.toLowerCase().contains("connection")) {
                userMessage = PropertyUtil.getString("LOGIN_DB_CONNECTION_ERROR");
            } else if (errorMessage != null && errorMessage.toLowerCase().contains("timeout")) {
                userMessage = PropertyUtil.getString("LOGIN_TIMEOUT_ERROR");
            } else if (errorMessage != null && errorMessage.toLowerCase().contains("table") &&
                    (errorMessage.toLowerCase().contains("not found") || errorMessage.toLowerCase().contains("doesn't exist"))) {
                userMessage = PropertyUtil.getString("LOGIN_INVALID_DB_STRUCTURE_ERROR");
            } else {
                userMessage = PropertyUtil.getString("LOGIN_UNEXPECTED_SYSTEM_ERROR");
            }
            response.setMessage(userMessage);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            logger.error(userMessage + " for user: {}", userLoginRequestDTO.getLoginId(), e);
            return response;
        }
        logger.info("response: "+ response);
        return response;
   }
    
   @RequestMapping(value = "/sqm/getUser", method = RequestMethod.PUT)
    public UserLoginResponseDTO sqmGetUser(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserLoginResponseDTO response = new UserLoginResponseDTO();
        logger.info("sessionId :"+request.getSession().getId());
        logger.info("authentication.getName :"+authentication.getName());
        UserLoginRequestDTO requestDTO = new UserLoginRequestDTO();
        boolean addTipInfoToAuth = false;
        String applicationId = null;
        boolean samlAuthEnabled = false;
        String userParams = null;
        if(authentication instanceof Saml2Authentication) {
            Saml2AuthenticatedPrincipal principal = (Saml2AuthenticatedPrincipal) authentication.getPrincipal();
            String loginId = null;
            boolean foundKey = false;
            for(Map.Entry<String, List<Object>> entry: principal.getAttributes().entrySet()) {
                if(entry.getKey().equalsIgnoreCase("loginid") && !entry.getValue().isEmpty() && !isNull(entry.getValue().get(0))) {
                    loginId = (String) entry.getValue().get(0);
                    foundKey = true;
                    break;
                }
            }
            if(!foundKey) {
                response.setMessage("Login ID Key does not exist in SSO response");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
            logger.info("credential loginid:"+ loginId);
            requestDTO.setLoginId(loginId);
            String relayState = principal.getFirstAttribute("relayState");
            logger.info("SAML Login Enabled");
            samlAuthEnabled = true;
            if(!isNull(userLoginRequestDTO) && !isNullorEmpty(userLoginRequestDTO.getModuleId())) {
                //when switching to SFE from TIPQA
                requestDTO.setModuleId(userLoginRequestDTO.getModuleId());
                applicationId = userLoginRequestDTO.getModuleId();
            } else if(isNullorEmpty(relayState)) {
                //saml/login
                requestDTO.setModuleId(principal.getFirstAttribute("moduleId"));
                applicationId = principal.getFirstAttribute("moduleId");
            } else {
                if(!"SFE".equalsIgnoreCase(relayState)) {
                    userParams = relayState;
                    System.out.println("userParams2: " + userParams);
                } else {
                    //saml/login?moduleId=SFE
                    requestDTO.setModuleId(relayState.toUpperCase());
                    applicationId = relayState.toUpperCase();
                    System.out.println("userParams3: " + userParams);
                }
            }
            addTipInfoToAuth = true;
        } else {
            requestDTO.setLoginId(authentication.getName());
            if(!isNull(userLoginRequestDTO) && !isNullorEmpty(userLoginRequestDTO.getModuleId())) {
                applicationId = userLoginRequestDTO.getModuleId();
            } else if (!isNull(userInfo) && userInfo.getApplicationId() != null){
                applicationId = userInfo.getApplicationId().toString();
            }
            if(!isNull(userLoginRequestDTO) && !isNullorEmpty(userLoginRequestDTO.getBusinessUnit())){
                requestDTO.setBusinessUnit(userLoginRequestDTO.getBusinessUnit());
            } else if( !isNull(userLoginRequestDTO) && isNullorEmpty(userLoginRequestDTO.getBusinessUnit()) ) {
                requestDTO.setBusinessUnit(userInfo.getBusinessUnit());
            }
        }
        try {
            requestDTO.setRemoteHost(request.getRemoteHost());

            System.out.println("userParams: " + userParams);
            Map<String, String> userParamsResp = new HashMap<>();
            if(!isNullorEmpty(userParams)) {
                String[] userParamTokens;
                if(userParams.startsWith("?")) {
                    //Handle url parameters for record link via saml
                    userParamsResp.put("urlParams", userParams);
                    userParamTokens = userParams.split("&");

                } else {
                    //IP creation using SAML login
                    userParamTokens = userParams.split("\\?");
                }

                for (String token : userParamTokens) {
                    if(token.contains("=")) {
                        String[] keyValue = token.split("=");
                        if (keyValue.length > 1) {
                            userParamsResp.put(keyValue[0], keyValue[1]);
                        }
                    }
                }
            }

            if(!isNullorEmpty(userParamsResp.get("businessUnit"))) {
                requestDTO.setBusinessUnit(userParamsResp.get("businessUnit"));
            }

            if(samlAuthEnabled || userLoginRequestDTO.isSamlUser()) {
                response.setSamlUser(true);
                requestDTO.setSamlUser(true);
            }

            //If module id doesn't work in request then default it to SQM for now
            if(applicationId != null && "SFE".equals(applicationId)) {
                response = userService.login(requestDTO, false, EnumTypes.APPLICATION_ID.SFE_AUTHENTICATED, context.getRealPath(""), request.getSession().getId());

            } else {
                response = userService.login(requestDTO, false, EnumTypes.APPLICATION_ID.SQM_AUTHENTICATED, context.getRealPath(""), request.getSession().getId());
            }

            System.out.println("userParams: " + userParams);
            if(!userParamsResp.isEmpty()) {
                response.setUserParameters(userParamsResp);
            }
            // TWJ-9437 - Set menuAccessMap in getUser call such that SAML user will have menuAccessMap in currentSession.
            HttpSession currentSession = request.getSession();
            if(currentSession != null){
                UserSettingsRequestDTO userSettingsRequest = new UserSettingsRequestDTO();
                userSettingsRequest.setLoginId(response.getLoginId());
                UserSettingsResponseDTO userSettingsResponseDTO = userSettingsService.getUserPreferences(userSettingsRequest);
                if (userSettingsResponseDTO != null && !StringHelper.isNullorEmpty(userSettingsResponseDTO.getLData())) {
                    JsonNode jsonNode = JsonHelper.stringToJSON(userSettingsResponseDTO.getLData());
                    currentSession.setAttribute("showDashboard", jsonNode.get("ShowDashboard"));
                }
                currentSession.setAttribute("menuAccessMap", response.getMenuAccessMap());
                currentSession.setAttribute("userLogin", response.getLoginId());
            }

            if (addTipInfoToAuth) {
                if(StringHelper.isNullorEmpty(requestDTO.getLoginId())) {
                    throw new Exception("Login ID Key has no value");
                }
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                final UserDetails principal = new TipUser(
                        response.getBusinessUnit(), request.getRemoteHost(), requestDTO.getLoginId(),
                        "none", response.getIsSupplier(), response.getModuleId(),
                        ((request.getSession() != null) ? request.getSession().getId() :null), grantedAuths);
                authentication = new UsernamePasswordAuthenticationToken(principal, "none", grantedAuths);
                SecurityContextHolder.getContext().setAuthentication(authentication);
                setSessionTimeout(response, request);
            }
        } catch (Throwable e) {
            e.printStackTrace();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/sfs/callback", method = RequestMethod.POST)
    public String sfsCallback(String username, String businessUnit, HttpServletRequest request, HttpServletResponse resp){
         try {
//         Must be called from request filtered by Spring Security, otherwise SecurityContextHolder is not updated
//             UsernamePasswordAuthenticationToken token = new UsernamePasswordAuthenticationToken(username, password);
//             token.setDetails(new WebAuthenticationDetails(request));
//             TipAuthenticationProvider tipAuthenticationProvider = new TipAuthenticationProvider();
//             Authentication authentication = tipAuthenticationProvider.authenticate(token);
//             logger.info("Logging in with [{}]", authentication.getPrincipal());
//             SecurityContextHolder.getContext().setAuthentication(authentication);
          
            UserLoginRequestDTO login = new UserLoginRequestDTO();
            login.setLoginId(username);
            login.setBusinessUnit(businessUnit); 
            UserLoginResponseDTO response = null;
            try {
                login.setRemoteHost(request.getRemoteHost());
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SFS_AUTHENTICATED, context.getRealPath(""), request.getSession().getId());
            } catch (Throwable e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
//                final UserDetails principal = new User(username, password, grantedAuths);
//                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), username, "none", response.getIsSupplier(), response.getModuleId(), request.getSession().getId(), grantedAuths);  //We do not need to worry about password because user is already authenticated by third party
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, "none", grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
//                SecurityContextHolder.getContext().setAuthentication(auth);
                SecurityContext context = securityContextHolderStrategy.createEmptyContext();
                context.setAuthentication(auth);
                securityContextHolderStrategy.setContext(context);
                securityContextRepository.saveContext(SecurityContextHolder.getContext(), request, resp);
            } else { 
                return response.getMessage();
//                throw new UsernameNotFoundException(message);
            }
        } catch (Exception e) {
            System.out.println("username : "+username+", businessUnit :"+businessUnit);
//            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return "Failed";
        }
        return "Success";
    }
    
    @RequestMapping(value = "/sqm/callback", method = RequestMethod.POST)
    public String sqmCallback(@RequestParam(name = "username", required = false) String username, @RequestParam(name = "businessUnit", required = false) String businessUnit, @RequestParam(name = "moduleId", required = false) String moduleId, HttpServletRequest request, HttpServletResponse resp){
         try {

            UserLoginRequestDTO login = new UserLoginRequestDTO();
            login.setLoginId(username);
            login.setBusinessUnit(businessUnit); 
            login.setModuleId(moduleId);
            UserLoginResponseDTO response = null;
            try {
                login.setRemoteHost(request.getRemoteHost());
                if("SFE".equals(moduleId)) {
                    response = userService.login(login, false, EnumTypes.APPLICATION_ID.SFE_AUTHENTICATED, context.getRealPath(""), request.getSession().getId());
                } else {
                    response = userService.login(login, false, EnumTypes.APPLICATION_ID.SQM_AUTHENTICATED, context.getRealPath(""), request.getSession().getId());
                }
            } catch (Throwable e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), username, "none", response.getIsSupplier(), response.getModuleId(), request.getSession().getId(), grantedAuths);  //We do not need to worry about password because user is already authenticated by third party
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, "none", grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
//                SecurityContextHolder.getContext().setAuthentication(auth);
                SecurityContext context = securityContextHolderStrategy.createEmptyContext();
                context.setAuthentication(auth);
                securityContextHolderStrategy.setContext(context);
                securityContextRepository.saveContext(SecurityContextHolder.getContext(), request, resp);
            } else { 
                return response.getMessage();
            }
        } catch (Exception e) {
            System.out.println("username : "+username+", businessUnit :"+businessUnit);
//            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return "Failed";
        }
        return "Success";
    }
    
    @RequestMapping(value = "/iframe/getLangProps", method = RequestMethod.PUT)
    public synchronized Object iframegetLangProps(@RequestBody getLanguageRequestDTO languageDTO) throws FileNotFoundException, IOException, SQLException {
        PropertyUtil.resetLoadedUIStrings();
        if(!langService.isValidLanguage(languageDTO.getLanguage(), userInfo.getLoginId())){
            languageDTO.setLanguage(null);
        }
        return PropertyUtil.getAllPropertyObjectsAsJSON(context.getRealPath(""), languageDTO.getLanguage());
    }
    
    //mob: Added logout to cleanup GAudit
    @LoggableAccess
    @RequestMapping(value = "/iframe/logout", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogout(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        UserLoginResponseDTO response = null;
        try {
            if (userLoginRequestDTO != null && userLoginRequestDTO.validate()) {
                response = userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.IFRAME.toString(), false, request.getSession().getId());
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new UserLoginResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/changePassword", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO changePassword(@RequestBody UserChangePasswordRequestDTO userChangePasswordRequestDTO) {
        UserChangePasswordResponseDTO response = null;
        try {
            if (userChangePasswordRequestDTO != null) {
                response = userService.changepassword(userChangePasswordRequestDTO, true, false, null);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserChangePasswordResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/createPin", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO createPin(@RequestBody CreatePinRequestDTO createPinRequestDTO) {
        UserChangePasswordResponseDTO response = null;
        try {
            if (createPinRequestDTO != null) {
                response = userService.createPin(createPinRequestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserChangePasswordResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/verifyPin", method = RequestMethod.POST)
    public UserChangePasswordResponseDTO verifyPin(@RequestBody VerifyPinRequestDTO verifyPinRequestDTO) {
        UserChangePasswordResponseDTO response = null;
        try {
            if (verifyPinRequestDTO != null) {
                response = userService.verifyPin(verifyPinRequestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserChangePasswordResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/changeOtherUserPassword", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO changeOtherUserPassword(@RequestBody OtherUserChangePasswordRequestDTO request) {
        UserChangePasswordResponseDTO response = null;
        //ACfrmLoginIdSetup318 , also being called from transfer
        try {
            if (request != null && request.validate()) {
                response = userService.changeOtherUserPassword(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserChangePasswordResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/changeOtherUserPin", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO changeOtherUserPin(@RequestBody OtherUserChangePinRequestDTO request) {
        UserChangePasswordResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = userService.changeOtherUserPin(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserChangePasswordResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/authenticatePin", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO authenticatePin(@RequestBody OtherUserChangePinRequestDTO request) {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = userService.authenticatePin(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/changePin", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO changePin(@RequestBody OtherUserChangePinRequestDTO request) {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = userService.changePin(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/checkPinHistory", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO checkPinHistory(@RequestBody OtherUserChangePinRequestDTO request) {
        UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = userService.checkPinHistory(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/changeBU", method = RequestMethod.PUT)
    public ChangeBUResponseDTO changeBU(@RequestBody ChangeBURequestDTO changeBURequestDTO) {
        ChangeBUResponseDTO response = null;
        try {
            if (changeBURequestDTO != null && changeBURequestDTO.validate()) {
                response = userService.getBU(changeBURequestDTO);
            }
        } catch (Exception e) {
            System.out.println(changeBURequestDTO.toString());
            logger.error(e.getMessage(), e);
            response = new ChangeBUResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/setDefaultBU", method = RequestMethod.PUT)
    public setDefaultBUResponseDTO setDefaultBU(@RequestBody setDefaultBURequestDTO defaultBURequestDTO) {
        setDefaultBUResponseDTO response = null;
        //this end-point is being called from app.component
        try {
            if (defaultBURequestDTO != null && defaultBURequestDTO.validate()) {
                response = userService.setDefaultBU(defaultBURequestDTO);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new setDefaultBUResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/getSkillsForModule", method = RequestMethod.PUT)
    public UserModuleSkillsResponseDTO getSkillsForModule(@RequestBody UserModuleSkillsRequestDTO req) {
        UserModuleSkillsResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                response = userService.getSkillsForModule(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserModuleSkillsResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/getBUObj", method = RequestMethod.PUT)
    public BusinessUnitDTO getBUObj(@RequestBody getBUObjectRequestDTO getBUObjectRequest) {
        BusinessUnitDTO resp = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmItemMaster953"};
        try {
            if(com.tiptech.tipqadatamodel.util.StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                resp = userService.getBUObj(getBUObjectRequest);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            //System.out.println(getBUObjectRequest.toString());
            logger.error(e.getMessage(), e);
            e.printStackTrace();
        }
        return resp;
    }
    
    @RequestMapping(value = "/sqm/getSQMDashboardPreferences", method = RequestMethod.PUT)
    public List<SQMDashboardPrefsDTO> getSQMDashboardPreferences(@RequestBody SQMDashboardPrefsRequestDTO reqDTO){
        //this end-point is not being called from front-end
        String userType = reqDTO.getUserType();
        
        return userService.getSQMDashboardPrefs(userType);
    }
    
    @RequestMapping(value = "/sqm/updateSQMDashboardPreferences", method = RequestMethod.PUT)
    public UserSavedQueryResponseDTO updateSQMDashboardPreferences(@RequestBody SQMDashboardPrefsDTO reqDTO){
        //this end-point is being called from dashboard
        String userType = reqDTO.getUserType();
        String prefDetails = reqDTO.getPrefDetails();
        
        return userService.updateSQMDashboardPrefs(userType, prefDetails);
    }
    
    /*@RequestMapping(value = "/sqm/getDataForDashboardQuery", method = RequestMethod.PUT)
    public List getDataForDashboardQuery(@RequestBody SQMDashboardQueryGetDataDTO reqDTO){
        return userService.getDataForDashboardQuery(reqDTO);
    }*/
    
    @RequestMapping(value = "/validateUserSkillLevelForOperation", method = RequestMethod.PUT)
    public ValidateUserSkillsResponseDTO ifUserHasValidSkillLevelForOperation(@RequestBody TestInspectListRequestDTO request) {
        ValidateUserSkillsResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SFEfrmSfeProcess822", "SNfrmSnTestInsp5"};
        try {
            if (request != null && request.validate()){
                response = userService.ifUserHasSkills(request);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ValidateUserSkillsResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    
    //for debugging only!
    @RequestMapping(value = "/getTransactionLog", method = RequestMethod.PUT)
    public Boolean getTransactionLog(@RequestBody TransactionLogDTO transactionLogDTO, HttpServletRequest request) throws SQLException, InterruptedException, ExecutionException {        
        //this end-point is not being called from front-end
        GTransactLog transactLog = new GTransactLog();
        
        transactLog.setBusinessUnit(userInfo.getBusinessUnit());
        transactLog.setLoginId(userInfo.getLoginId());
        transactLog.setTransactDate(dateUtils.getDateTime());
        transactLog.setUserType(StringUtils.isNotEmpty(userInfo.getRestrictSupplier()) ? "Supplier" : "Internal");
        transactLog.setOperation("/getTransactionLog");
        Clob clob;
        clob = new SerialClob(transactionLogDTO.getRequest().toCharArray());
        transactLog.setRequest(clob);
        clob = new SerialClob(transactionLogDTO.getResponse().toCharArray());
        transactLog.setResponse(clob);
        
        transactionLogService.processTransactionLog(transactLog);
        return true;
   }
    
    @RequestMapping(value = "/getBuildVersionDetails", method = RequestMethod.PUT)
    public @ResponseBody VersionInfoResponse getVersionInfo(){
        VersionInfoResponse response = new VersionInfoResponse();
        String warPath = context.getRealPath("");
        //this end-point is being called from app.component
        try {
            response = versionInfoService.getVersionInfo(warPath);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage("Service failed due to unexpected exception. " + e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/validatePassword", method = RequestMethod.PUT)
    public ValidatePasswordResponseDTO validatePassword(@RequestBody ValidatePasswordRequestDTO request) {
        ValidatePasswordResponseDTO response;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckInCustomer233", "GTfrmCheckInEmp233", "GTfrmCheckInSupplier233", "GTfrmTransferInEmp233", "GTfrmCheckOutCustomer233",
        "GTfrmCheckOutEmp233","GTfrmCheckOutSupplier233", "GTfrmTransferOutEmp233", "GTfrmConsumableTransaction1156", "GTfrmGtIssuedToUpdate233"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = userService.validatePassword(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ValidatePasswordResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/loginSuccess", method = RequestMethod.PUT)
    public UserLoginResponseDTO loginSuccess(@RequestBody UserLoginRequestDTO request) {
        UserLoginResponseDTO response;
        //this end-point is being called from app.component
        try{
            response = userService.loginSuccess(request);
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserLoginResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/saml/logout", method = RequestMethod.GET)
    public void samlLogout(HttpServletRequest request, HttpServletResponse response) throws IOException {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String moduleId = null;

        if (authentication != null && authentication.getPrincipal() instanceof TipUser) {
            TipUser tipUser = (TipUser) authentication.getPrincipal();
            moduleId = tipUser.getModuleId();
            logger.info("SAML Logout - Module: {}, User: {}", moduleId, tipUser.getUsername());
        }

        if ("SFE".equals(moduleId)) {
            response.sendRedirect("../sfe/login.html");
        } else {
            response.sendRedirect("../views/login.html");
        }
    }

}
