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
    private ServletContext context;

    public LoginController() {
    }

    @RequestMapping(value = "/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO portalLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {  //mob: Added HttpServletRequest to get client ipAddress
            userLoginRequestDTO.setRemoteHost(request.getRemoteHost());
            UserLoginResponseDTO resp = userService.login(
                    userLoginRequestDTO, true, "", context.getRealPath(""));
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
            userLoginRequestDTO.setRemoteHost(request.getRemoteHost());
            UserLoginResponseDTO resp = userService.login(
                    userLoginRequestDTO, false, "", context.getRealPath(""));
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
    public Object iframegetLangProps(@RequestBody getLanguageRequestDTO languageDTO) throws FileNotFoundException, IOException {

        String extention = languageDTO.getLanguage();
        String propFile;
        String dir = context.getRealPath("") + File.separator + "WEB-INF" + File.separator + "lang" + File.separator;

        File dirObj = new File(dir);

        File[] fileList = dirObj.listFiles(new FilenameFilter() {
            public boolean accept(File dirObj, String filename) {
                return filename.equals("language.properties." + extention);
            }
        });

        if (fileList.length > 0) {
            propFile = fileList[0].getName();
        } else {
            propFile = "language.properties.en_US";
        }

        File file = new File(dir + propFile);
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
            return "Error";
        }
    }

    //mob: Added logout to cleanup GAudit

    @RequestMapping(value = "/iframe/logout", method = RequestMethod.PUT)
    public UserLoginResponseDTO iframeLogout(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request) {
        try {
            UserLoginResponseDTO resp = userService.logout(
                    userLoginRequestDTO, request.getRemoteHost(), context.getRealPath(""));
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
