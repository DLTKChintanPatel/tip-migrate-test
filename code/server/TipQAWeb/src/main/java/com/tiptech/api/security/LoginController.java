// LINT_TAG 719146C5CF41C885DAEA3708C76387F2AAABD9FCF50335144C7DFF98134B117F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.api.security;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SerialNumberRangeResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.service.SerialNumberRangeService;
import com.tiptech.tipqaservices.service.UserService;
import com.tiptech.tipqaweb.security.TipUser;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import static java.util.Objects.isNull;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.context.SecurityContextHolderStrategy;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.bind.annotation.*;

@RestController(value="LoginControllerAPI")
public class LoginController {
    
    final static Logger logger = LogManager.getLogger(LoginController.class);

    @Autowired
    private ServletContext context;
    
    @Autowired
    private UserService userService;

    @Autowired
    private SerialNumberRangeService serialNumberRangeService;

    private SecurityContextRepository securityContextRepository =
            new HttpSessionSecurityContextRepository();

    final SecurityContextHolderStrategy securityContextHolderStrategy = SecurityContextHolder.getContextHolderStrategy();

    @RequestMapping(value = "/api/login", method = RequestMethod.PUT)
    public UserLoginResponseDTO tipqaLogin(@RequestBody UserLoginRequestDTO userLoginRequestDTO, HttpServletRequest request, HttpServletResponse resp) throws Exception, Throwable {
        UserLoginResponseDTO response = new UserLoginResponseDTO();
        try {
            UserLoginRequestDTO login = new UserLoginRequestDTO();
            String username = userLoginRequestDTO.getLoginId();
            String password = userLoginRequestDTO.getPassword();
            logger.info("Username: "+ username + ", Sessionid: "+ request.getSession().getId());
            login.setLoginId(username);
            login.setPassword(password); 
                login.setRemoteHost(request.getRemoteHost());
            //If module id doesn't work in request then default it to SQM for nows
            if(userLoginRequestDTO.getModuleId() != null && "SFE".equals(userLoginRequestDTO.getModuleId())) {
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SFE, context.getRealPath(""), request.getSession().getId());
            } else {
                response = userService.login(login, false, EnumTypes.APPLICATION_ID.SQM, context.getRealPath(""), request.getSession().getId());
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
        }
        logger.info("response: "+ response);
        return response;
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

    @RequestMapping(value = "/api/getSerialNumberRange", method = RequestMethod.PUT)
    public @ResponseBody
    SerialNumberRangeResponseDTO getSerialNumberRange(@RequestBody SerialNumberRangeRequestDTO req){
        SerialNumberRangeResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = serialNumberRangeService.getSerialNumberRange(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SerialNumberRangeResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
}
