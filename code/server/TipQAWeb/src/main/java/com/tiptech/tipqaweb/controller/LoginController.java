package com.tiptech.tipqaweb.controller;

import java.io.File;
import java.io.FilenameFilter;
import java.io.FileInputStream;
import java.util.Enumeration;
import java.util.Properties;
import java.util.Locale;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqaservices.dto.BusinessUnitDTO;
import com.tiptech.tipqaservices.dto.ChangeBURequestDTO;
import com.tiptech.tipqaservices.dto.ChangeBUResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.dto.getBUObjectRequestDTO;
import com.tiptech.tipqaservices.dto.getLanguageRequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBURequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBUResponseDTO;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaweb.security.TipAuthenticationProvider;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Objects;
import java.util.logging.Level;
import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.opensaml.xml.util.XMLHelper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationServiceException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.saml.SAMLCredential;
import org.springframework.security.saml.util.SAMLUtil;
import org.springframework.security.web.authentication.WebAuthenticationDetails;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;


@RestController(value = "LoginController")
public class LoginController {

    final static Logger logger = LogManager.getLogger(LoginController.class);
    
    @Autowired
    private UserService userService;
    
    @Autowired
    ServletContext context;
    
    public LoginController() {
    }
    
    @RequestMapping(value = "/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO portalLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {  //mob: Added HttpServletRequest to get client ipAddress
            UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, true, request.getRemoteHost());
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/iframe/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {  //mob: Added HttpServletRequest to get client ipAddress
            UserLoginResponseDTO resp = userService.login(userLoginRequestDTO, false, request.getRemoteHost());
            return resp;
        } catch (Throwable e) {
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
        //We will get user attributes this way once we complete login page
//        SAMLCredential credential = (SAMLCredential) SecurityContextHolder.getContext().getAuthentication().getCredentials();
//        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
//        logger.info("credential:"+ credential); 
//        logger.info("credential attribute:"+ credential.getAttributes().toString()); 
//        logger.info("credential loginid:"+ credential.getAttributeAsString("loginid"));  
//        logger.info("authentication.getName :"+authentication.getName());
//        try{
//          logger.info("assertion"+ XMLHelper.nodeToString(SAMLUtil.marshallMessage(credential.getAuthenticationAssertion())));
//        }catch(Exception e){
//            e.printStackTrace();
//        }
        
        String securityFilePath = context.getRealPath("");
        logger.info("path: "+securityFilePath);
        File file = new File(securityFilePath+"security.properties");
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
        try{
            SAMLCredential credential = (SAMLCredential)authentication.getCredentials();
            logger.info("credential:"+ credential); 
            logger.info("credential attribute:"+ credential.getAttributes().toString()); 
            logger.info("credential loginid:"+ credential.getAttributeAsString("loginId"));
            requestDTO.setLoginId(credential.getAttributeAsString("loginId"));
        }catch(Exception e){
            logger.info(e.getMessage());
            requestDTO.setLoginId(authentication.getName());
        }       
        try {
                response = userService.login(requestDTO, false, "SFS_AUTHENTICATED");
            } catch (Exception e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
        return response;
    }
    
    @RequestMapping(value = "/sfs/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO sfsLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {        
        UserLoginResponseDTO response = null;
        try {
//         Must be called from request filtered by Spring Security, otherwise SecurityContextHolder is not updated
//             UsernamePasswordAuthenticationToken token = new UsernamePasswordAuthenticationToken(username, password);
//             token.setDetails(new WebAuthenticationDetails(request));
//             TipAuthenticationProvider tipAuthenticationProvider = new TipAuthenticationProvider();
//             Authentication authentication = tipAuthenticationProvider.authenticate(token);
//             logger.info("Logging in with [{}]", authentication.getPrincipal());
//             SecurityContextHolder.getContext().setAuthentication(authentication);
            
            UserLoginRequestDTO login = new UserLoginRequestDTO();
            String username = userLoginRequestDTO.getLoginId();
            String password = userLoginRequestDTO.getPassword();
            logger.info("Username: "+ username);
            logger.info("Password: "+ password);
            logger.info("Sessionid: "+ request.getSession().getId());
            login.setLoginId(username);
            login.setPassword(password); 
            
            try {
                response = userService.login(login, false, "SFS");
            } catch (Exception e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
                final UserDetails principal = new User(username, password, grantedAuths);     //We do not need to worry about password because user is already authenticated by third party
                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
                logger.info("Logging in with [{}]", auth.getPrincipal());
                SecurityContextHolder.getContext().setAuthentication(auth);
            } else { 
                String message = "An unspecified error occured while logging in.";
                if (Objects.nonNull(response)) {
                    message = response.getMessage();
                }
                SecurityContextHolder.getContext().setAuthentication(null);
//                throw new UsernameNotFoundException(message); 
            }
        } catch (UsernameNotFoundException e) {
            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return response;
        }
        logger.info("response: "+ response);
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
                response = userService.login(login, false, "SFS_AUTHENTICATED");
            } catch (Exception e) {
                e.printStackTrace();
                throw new AuthenticationServiceException(e.getMessage());
            }
            if (Objects.nonNull(response) && response.isIsAuthenticated()) {
                final List<GrantedAuthority> grantedAuths = new ArrayList<>();
                grantedAuths.add(new SimpleGrantedAuthority("ROLE_USER"));
//                final UserDetails principal = new User(username, password, grantedAuths);
//                final Authentication auth = new UsernamePasswordAuthenticationToken(principal, password, grantedAuths);
                final UserDetails principal = new User(username, "none", grantedAuths);     //We do not need to worry about password because user is already authenticated by third party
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
            SecurityContextHolder.getContext().setAuthentication(null);
            logger.info("Failure in autoLogin", e);
            return "Failed";
        }
        return "Success";
    }
    @RequestMapping(value = "/iframe/getLangProps", method = RequestMethod.PUT)
    public Object iframegetLangProps(@RequestBody getLanguageRequestDTO languageDTO) throws FileNotFoundException, IOException{ 
            HashMap<String,String> languageMap = new HashMap<String,String>();
            languageMap.put("English", ".en_US");
            languageMap.put("French", ".fr_FR");
            String language = languageDTO.getLanguage();
            if(language.isEmpty())
            {
                Locale lang = Locale.getDefault();
                language = lang.getDisplayLanguage();
            }
            String dir = context.getRealPath("")+"WEB-INF\\lang\\";
            System.out.println(dir);
            final String ext;
            String temp;
            try{
                temp = languageMap.get(language);
            }catch(Exception e){
                Locale extention = Locale.getDefault();
                temp = extention.toString();
            }
        
            ext=temp;
            String propFile;

            File dirObj = new File(dir);
            
            File[] fileList = dirObj.listFiles(new FilenameFilter() { 
                     public boolean accept(File dirObj, String filename)
                          { return filename.endsWith(ext); }
            } );
//            if(fileList.length < 1 )
//            {
//                Locale locale = Locale.getDefault();
//                File[] defaultPropFile = dirObj.listFiles(new FilenameFilter() { 
//                     public boolean accept(File dirObj, String filename)
//                          { return filename.endsWith(locale.toString()); }
//                } );
//                propFile = defaultPropFile[0].getName();
//            }
//            else
//            {
                propFile = fileList[0].getName();
//            }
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
            return "errrorrrrrrr";
        }
   }
    //mob: Added logout to cleanup GAudit
    @RequestMapping(value = "/iframe/logout", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogout(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {
            UserLoginResponseDTO resp = userService.logout(userLoginRequestDTO, request.getRemoteHost());
            return resp;
        } catch (Throwable e) {
            e.printStackTrace();
            logger.error(e.getMessage(), e);
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception: " + e.getMessage());
            return response;
        }
   }
    
    @RequestMapping(value = "/changePassword", method = RequestMethod.PUT)
    public UserChangePasswordResponseDTO changePassword(@RequestBody UserChangePasswordRequestDTO userChangePasswordRequestDTO) {
        try {
            UserChangePasswordResponseDTO resp = userService.changepassword(userChangePasswordRequestDTO, true);
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            UserChangePasswordResponseDTO response = new UserChangePasswordResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/changeBU", method = RequestMethod.PUT)
    public ChangeBUResponseDTO changeBU(@RequestBody ChangeBURequestDTO changeBURequestDTO) {
        try {
            ChangeBUResponseDTO resp = userService.getBU(changeBURequestDTO);
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            ChangeBUResponseDTO response = new ChangeBUResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/setDefaultBU", method = RequestMethod.PUT)
    public setDefaultBUResponseDTO setDeafaultBU(@RequestBody setDefaultBURequestDTO defaultBURequestDTO) {
        try {
            setDefaultBUResponseDTO resp = userService.setDefaultBU(defaultBURequestDTO);
            return resp;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            setDefaultBUResponseDTO response = new setDefaultBUResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/getBUObj", method = RequestMethod.PUT)
    public BusinessUnitDTO getBUObj(@RequestBody getBUObjectRequestDTO getBUObjectRequest) {
        BusinessUnitDTO resp = null;
        try {
            resp = userService.getBUObj(getBUObjectRequest);
            
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            e.printStackTrace();
        }
        return resp;
    }
}
