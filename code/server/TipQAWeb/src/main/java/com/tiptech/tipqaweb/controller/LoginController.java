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
import com.tiptech.tipqaservices.dto.ChangeBURequestDTO;
import com.tiptech.tipqaservices.dto.ChangeBUResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.service.UserService;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import javax.servlet.http.HttpServletRequest;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;


@RestController
public class LoginController {

    final static Logger logger = LogManager.getLogger(LoginController.class);
    
    @Autowired
    private UserService userService;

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
    
    
    @RequestMapping(value = "/iframe/getLangProps", method = RequestMethod.PUT)
    public Object iframegetLangProps() throws FileNotFoundException, IOException{ 
            String dir = "C:/tomcat8/bin";
            String ext = ".en_EN";
            String propFile;
            
            
            File dirObj = new File(dir);
            
            File[] fileList = dirObj.listFiles(new FilenameFilter() { 
                     public boolean accept(File dirObj, String filename)
                          { return filename.endsWith(ext); }
            } );
            if(fileList.length < 1 )
            {
                Locale locale = Locale.getDefault();
                File[] defaultPropFile = dirObj.listFiles(new FilenameFilter() { 
                     public boolean accept(File dirObj, String filename)
                          { return filename.endsWith(locale.toString()); }
                } );
                propFile = defaultPropFile[0].getName();
            }
            else
            {
                propFile = fileList[0].getName();
            }
            File file = new File(propFile);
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
            e.printStackTrace();
            UserLoginResponseDTO response = new UserLoginResponseDTO();
            response.setMessage("Service failed due to unexpected exception: " + e.getMessage());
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
    public UserChangePasswordResponseDTO portalLogin(@RequestBody UserChangePasswordRequestDTO userChangePasswordRequestDTO) {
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
    public ChangeBUResponseDTO portalLogin(@RequestBody ChangeBURequestDTO changeBURequestDTO) {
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
}
