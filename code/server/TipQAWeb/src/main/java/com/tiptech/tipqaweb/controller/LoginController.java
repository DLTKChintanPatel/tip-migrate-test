package com.tiptech.tipqaweb.controller;

import java.io.File;
import java.io.FilenameFilter;
import java.io.FileInputStream;
import java.util.Enumeration;
import java.util.Properties;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dto.SQMDashboardPrefsDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.BusinessUnitDTO;
import com.tiptech.tipqaservices.dto.ChangeBURequestDTO;
import com.tiptech.tipqaservices.dto.ChangeBUResponseDTO;
import com.tiptech.tipqaservices.dto.SQMDashboardPrefsRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.dto.UserModuleSkillsRequestDTO;
import com.tiptech.tipqaservices.dto.UserModuleSkillsResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateUserSkillsResponseDTO;
import com.tiptech.tipqaservices.dto.getBUObjectRequestDTO;
import com.tiptech.tipqaservices.dto.getLanguageRequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBURequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBUResponseDTO;
import com.tiptech.tipqaservices.service.UserInfo;
//import com.tiptech.tipqaservices.service.SrAgentService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaweb.security.TipUser;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationServiceException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.saml.SAMLCredential;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;


@RestController(value = "LoginController")
public class LoginController {

    final static Logger logger = LogManager.getLogger(LoginController.class);

    @Autowired
    private ServletContext context;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private UserInfo userInfo;
       
    public LoginController() {
    }

    private void setSessionTimeout(UserLoginResponseDTO userLogin, HttpServletRequest request) {
        if (!isNull(userLogin.getSetupObj()) && userLogin.getSetupObj().getInactiveUserLogout().equals("T") && userLogin.getSetupObj().getInactiveUserTime() > 0) {
            HttpSession session = request.getSession(false);
            if (session != null) {
                session.setMaxInactiveInterval(userLogin.getSetupObj().getInactiveUserTime() * 60);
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
            UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, false, EnumTypes.APPLICATION_ID.IFRAME, context.getRealPath(""));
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
        logger.info("client :"+client); 

        String securityFilePath = context.getRealPath("");
        logger.info("path: "+securityFilePath +File.separator+ "WEB-INF"+File.separator);
        File file = new File(securityFilePath + File.separator+"WEB-INF"+File.separator+"security.properties");
        if(!file.exists()){            
            try {
                file.createNewFile();
                PrintWriter writer = new PrintWriter(file.getAbsoluteFile());
                String props= "#Select authentication provider\n" +
                              "TIP_AUTHENTICATION = True\n" +
                              "THIRD_PARTY_AUTHENTICATION = False\n"+
                        "SAML_AUTHENTICATION = FALSE\n" +
                        "\n" +
                        "#Uncomment below line and enter URL if third party authentication is enabled\n" +
                        "#THIRD_PARTY_AUTHENTICATION_URL = http://example.com/"; 
                writer.print(props);
                writer.close();
                logger.info("New file has been created at : "+securityFilePath);
            } catch (FileNotFoundException e) {
                logger.error("Error: "+e.getMessage());
            }
        }
            
        FileInputStream fileInput = new FileInputStream(file);
        Properties properties = new Properties();
        properties.load(fileInput);
        try {    
            ObjectMapper mapper = new ObjectMapper();
            ArrayNode arrayNode = mapper.createArrayNode();
            ObjectNode objectNode1 = mapper.createObjectNode();
            Enumeration enuKeys = properties.keys();
            while (enuKeys.hasMoreElements()) {
                String key = (String) enuKeys.nextElement();
                String value = properties.getProperty(key).toUpperCase();
                logger.info("Key :"+key+"Value :"+value);
                objectNode1.put(key, value);
            }                
            arrayNode.add(objectNode1);
            return arrayNode;
        } catch (Throwable e) {
            logger.info("Error :" +e);
            return "Error";
        }
    }
    @RequestMapping(value = "/sfs/getUser", method = RequestMethod.PUT)
    public UserLoginResponseDTO sfsGetUser(HttpServletRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserLoginResponseDTO response = null;
        logger.info("sessionId :"+request.getSession().getId());
        logger.info("authentication.getName :"+authentication.getName());
        UserLoginRequestDTO requestDTO = new UserLoginRequestDTO();
        boolean addTipInfoToAuth = false; 
        try{
            SAMLCredential credential = (SAMLCredential)authentication.getCredentials();
            logger.info("credential:"+ credential); 
            logger.info("credential attribute:"+ credential.getAttributes().toString()); 
            logger.info("credential loginid:"+ credential.getAttributeAsString("loginId"));
            requestDTO.setLoginId(credential.getAttributeAsString("loginId"));
            addTipInfoToAuth = true;
        }catch(Exception e){
            logger.info(e.getMessage());
            requestDTO.setLoginId(authentication.getName());
        }       
        try {
            requestDTO.setRemoteHost(request.getRemoteHost());
            response = userService.login(requestDTO, false, EnumTypes.APPLICATION_ID.SFS_AUTHENTICATED, context.getRealPath(""));
            if (addTipInfoToAuth) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), requestDTO.getLoginId(), "none", grantedAuths);     
                authentication = new UsernamePasswordAuthenticationToken(principal, "none", grantedAuths);
                SecurityContextHolder.getContext().setAuthentication(authentication);
                setSessionTimeout(response, request);
            }            
        } catch (Exception e) {
            e.printStackTrace();
            throw new AuthenticationServiceException(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/sfs/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO sfsLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {        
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
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SFS, context.getRealPath(""));
            } catch (Exception e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
                //We do not need to worry about password because user is already authenticated by third party
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), username, password, grantedAuths);     
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
                SecurityContextHolder.getContext().setAuthentication(auth);
                setSessionTimeout(response, request);
            } else { 
                String message = "An unspecified error occured while logging in.";
                if (Objects.nonNull(response)) {
                    message = response.getMessage();
                }
                SecurityContextHolder.getContext().setAuthentication(null);
            }
        } catch (UsernameNotFoundException e) {
            System.out.println(userLoginRequestDTO.toString());
            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return response;
        }
        logger.info("response: "+ response);
        return response;
   }
    
    @RequestMapping(value = "/sm/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO sqmLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        UserLoginResponseDTO response = null;
        try {
            UserLoginRequestDTO login = new UserLoginRequestDTO();
            String username = userLoginRequestDTO.getLoginId();
            String password = userLoginRequestDTO.getPassword();
            logger.info("Username: "+ username + ", Sessionid: "+ request.getSession().getId());
            login.setLoginId(username);
            login.setPassword(password); 
            
            try {
                login.setRemoteHost(request.getRemoteHost());
                //Todo: Change appplication id when we finalize it for Supplier Management // Using SFS for now
                if(StringHelper.isNullorEmpty(userLoginRequestDTO.getModuleId())){
                    response = userService.login(login, false, EnumTypes.APPLICATION_ID.SQM, context.getRealPath(""));
                }else{
                    response = userService.login(login, false, EnumTypes.APPLICATION_ID.SFS, context.getRealPath(""));
                }
            } catch (Exception e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
                //We do not need to worry about password because user is already authenticated by third party
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), username, password, grantedAuths);     
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
                SecurityContextHolder.getContext().setAuthentication(auth);
                setSessionTimeout(response, request);
            } else { 
                String message = "An unspecified error occured while logging in.";
                if (Objects.nonNull(response)) {
                    message = response.getMessage();
                }
                SecurityContextHolder.getContext().setAuthentication(null);
            }
        } catch (UsernameNotFoundException e) {
            System.out.println(userLoginRequestDTO.toString());
            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return response;
        }
        logger.info("response: "+ response);
        return response;
   }
   
   @RequestMapping(value = "/sqm/getUser", method = RequestMethod.PUT)
    public UserLoginResponseDTO sqmGetUser(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserLoginResponseDTO response = null;
        logger.info("sessionId :"+request.getSession().getId());
        logger.info("authentication.getName :"+authentication.getName());
        UserLoginRequestDTO requestDTO = new UserLoginRequestDTO();
        boolean addTipInfoToAuth = false; 
        try{
            SAMLCredential credential = (SAMLCredential)authentication.getCredentials();
            logger.info("credential:"+ credential); 
            logger.info("credential attribute:"+ credential.getAttributes().toString()); 
            logger.info("credential loginid:"+ credential.getAttributeAsString("loginId"));
            requestDTO.setLoginId(credential.getAttributeAsString("loginId"));
            addTipInfoToAuth = true;
        }catch(Exception e){
            logger.info(e.getMessage());
            requestDTO.setLoginId(authentication.getName());
            if(!isNull(userLoginRequestDTO) && !isNullorEmpty(userLoginRequestDTO.getBusinessUnit())){
                requestDTO.setBusinessUnit(userLoginRequestDTO.getBusinessUnit());
            }
        }       
        try {
            requestDTO.setRemoteHost(request.getRemoteHost());
            if(EnumTypes.APPLICATION_ID.SFS == userInfo.getApplicationId()){
                response = userService.login(requestDTO, false, EnumTypes.APPLICATION_ID.SFS_AUTHENTICATED, context.getRealPath(""));
            }else{
                response = userService.login(requestDTO, false, EnumTypes.APPLICATION_ID.SQM_AUTHENTICATED, context.getRealPath(""));
            }
            if (addTipInfoToAuth) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), requestDTO.getLoginId(), "none", grantedAuths);     
                authentication = new UsernamePasswordAuthenticationToken(principal, "none", grantedAuths);
                SecurityContextHolder.getContext().setAuthentication(authentication);
                setSessionTimeout(response, request);
            }            
        } catch (Exception e) {
            e.printStackTrace();
            throw new AuthenticationServiceException(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/sfs/callback", method = RequestMethod.POST)
    public String sfsCallback(String username, String businessUnit, HttpServletRequest request){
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
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SFS_AUTHENTICATED, context.getRealPath(""));
            } catch (Exception e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
//                final UserDetails principal = new User(username, password, grantedAuths);
//                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), username, "none", grantedAuths);  //We do not need to worry about password because user is already authenticated by third party
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, "none", grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
                SecurityContextHolder.getContext().setAuthentication(auth);
            } else { 
                String message = "An unspecified error occured while logging in.";
                if (Objects.nonNull(response)) {
                    message = response.getMessage();
                }
                return response.getMessage();
//                throw new UsernameNotFoundException(message);
            }
        } catch (Exception e) {
            System.out.println("username : "+username+", businessUnit :"+businessUnit);
            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return "Failed";
        }
        return "Success";
    }
    
    @RequestMapping(value = "/sqm/callback", method = RequestMethod.POST)
    public String sqmCallback(String username, String businessUnit, HttpServletRequest request){
         try {
          
            UserLoginRequestDTO login = new UserLoginRequestDTO();
            login.setLoginId(username);
            login.setBusinessUnit(businessUnit); 
            UserLoginResponseDTO response = null;
            try {
                login.setRemoteHost(request.getRemoteHost());
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SQM_AUTHENTICATED, context.getRealPath(""));
            } catch (Exception e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
                final UserDetails principal = new TipUser(response.getBusinessUnit(), request.getRemoteHost(), username, "none", grantedAuths);  //We do not need to worry about password because user is already authenticated by third party
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, "none", grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
                SecurityContextHolder.getContext().setAuthentication(auth);
            } else { 
                String message = "An unspecified error occured while logging in.";
                if (Objects.nonNull(response)) {
                    message = response.getMessage();
                }
                return response.getMessage();
            }
        } catch (Exception e) {
            System.out.println("username : "+username+", businessUnit :"+businessUnit);
            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return "Failed";
        }
        return "Success";
    }
    
    @RequestMapping(value = "/iframe/getLangProps", method = RequestMethod.PUT)
    public Object iframegetLangProps(@RequestBody getLanguageRequestDTO languageDTO) throws FileNotFoundException, IOException{ 

            String extention = languageDTO.getLanguage();
            String propFile;
            String contextPath = context.getRealPath("");
            logger.info("Language file path: "+contextPath +File.separator+ "WEB-INF"+File.separator+"lang"+File.separator);
            String dir = contextPath + File.separator+"WEB-INF"+File.separator+"lang"+File.separator;

            File dirObj = new File(dir);
            
            File[] fileList = dirObj.listFiles(new FilenameFilter() { 
                     public boolean accept(File dirObj, String filename)
                          { return filename.equals("language.properties."+extention); }
            } );

            if(fileList.length > 0){
                propFile = fileList[0].getName();
            }
            else{
                propFile = "language.properties.en_US";
            }

            File file = new File(dir+propFile);
            Properties properties;
            FileInputStream fileInput = new FileInputStream(file);
            properties = new Properties();
            properties.load(fileInput);
        try {    
            ObjectMapper mapper = new ObjectMapper();
            ArrayNode arrayNode = mapper.createArrayNode();
            String path = file.getAbsolutePath();
            ObjectNode objectNode1 = mapper.createObjectNode();
            Enumeration enuKeys = properties.keys();
            while (enuKeys.hasMoreElements()) {
                 String key = (String) enuKeys.nextElement();
                 String value = properties.getProperty(key);
                 objectNode1.put(key, value);
            }                
		arrayNode.add(objectNode1);
            return arrayNode;
        } catch (Throwable e) {
            System.out.println(languageDTO.toString());
            return "Error";
        }
   }
    //mob: Added logout to cleanup GAudit

    @RequestMapping(value = "/iframe/logout", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogout(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        UserLoginResponseDTO response = null;
        try {
            if (userLoginRequestDTO != null && userLoginRequestDTO.validate()) {
                response = userService.logout(userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""), EnumTypes.APPLICATION_ID.IFRAME.toString());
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
            if (userChangePasswordRequestDTO != null && userChangePasswordRequestDTO.validate()) {
                response = userService.changepassword(userChangePasswordRequestDTO, true);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new UserChangePasswordResponseDTO();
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
        try {
            resp = userService.getBUObj(getBUObjectRequest);
            
        } catch (Exception e) {
            //System.out.println(getBUObjectRequest.toString());
            logger.error(e.getMessage(), e);
            e.printStackTrace();
        }
        return resp;
    }
    
    @RequestMapping(value = "/sqm/getSQMDashboardPreferences", method = RequestMethod.PUT)
    public List<SQMDashboardPrefsDTO> getSQMDashboardPreferences(@RequestBody SQMDashboardPrefsRequestDTO reqDTO){
        String userType = reqDTO.getUserType();
        
        return userService.getSQMDashboardPrefs(userType);
    }
    
    @RequestMapping(value = "/sqm/updateSQMDashboardPreferences", method = RequestMethod.PUT)
    public UserSavedQueryResponseDTO updateSQMDashboardPreferences(@RequestBody SQMDashboardPrefsDTO reqDTO){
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
        try {
            if (request != null && request.validate()){
                response = userService.ifUserHasSkills(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ValidateUserSkillsResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
}



