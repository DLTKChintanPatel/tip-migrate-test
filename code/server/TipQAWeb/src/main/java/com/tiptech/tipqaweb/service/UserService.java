package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class UserService {
    // TODO: RJH - Add not-found logic and exception handling.
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    public Map login(String loginId, String password) {
        Map userMap = new HashMap();
        
        if (!validate(loginId, password)) {
            userMap.put("message", "Some login error message");
            return userMap;
        }
        
        AcIds acIds = businessUnitDAO.getAcIds(loginId);
        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, acIds.getDfltBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(acIds.getDfltBusinessUnit());
        List securityGroups = securityDAO.getSecurityGroups(loginId,acIds.getDfltBusinessUnit());
        
        userMap.put("acids", acIds);
        userMap.put("acIdsBum", acIdsBum);
        userMap.put("gBusinessUnit", gBusinessUnit);
        userMap.put("securityGroups", securityGroups);
        return userMap;
    }
    
    //TODO: RJH - Complete this later
    private boolean validate(String user, String password) {
        return true;
    }

}
