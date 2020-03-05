// LINT_TAG DEE613F15F98DB2A1C1FD34DC17E02B1C61888B100E0E7CA9092E52B60CBA749
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.node.ArrayNode;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.CurrentDateResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import javax.servlet.ServletContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.apache.maven.shared.utils.StringUtils;

/**
 *
 * @author Paul
 */
@Service(value = "UtilService")
@Scope("singleton")
public class UtilService {
    
    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private ServletContext context;
       
    public String loginOrGroup(String name, String bu) {
        if ( name == null ) {
            return "";
        }
        StringBuilder fName = new StringBuilder(256);
        if ( name.toUpperCase().equals(name) ) {
            // group name
            List<String> bUnits = new ArrayList<>();
            bUnits.add(bu);
            GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(bUnits, name);
            if ( gApprGroups != null ) {
                fName.append(gApprGroups.getGroupName());
            }
        } else if ( name.toLowerCase().equals(name) ) {
            // login name
            AcIds acIds = userDAO.getAcIds(name);
            if ( acIds != null ) {
                fName.append(acIds.getFirstname());
                if ( fName.length() > 0 ) {
                    fName.append(" ");
                }
                fName.append(acIds.getLastname());
            }
        }
        if ( fName.length() < 1 ) {
            fName.append(name);
        }
        return fName.toString();
    }
    
    public boolean hasSupplierSiteCodeAccess(String supplier, String siteCode) {
        boolean hasAccess = false;
        boolean manageBySiteCode = userInfo.isActivateSupplierBySiteCode();
         
        if ( StringUtils.isEmpty(userInfo.getRestrictSupplier()) || !manageBySiteCode) {
            hasAccess = true;
        }else{
            if ( StringUtils.isEmpty(supplier) || (StringUtils.isEmpty(siteCode) && manageBySiteCode) ) {
                return false;
            }
            Map<String, Set<String>> siteCodesBySupplierNum = userInfo.getSiteCodesBySupplierNum();
            Set<String> supSites = null;
            if ( siteCodesBySupplierNum != null && manageBySiteCode) {
                supSites = siteCodesBySupplierNum.get(supplier);
                if ( supSites != null && supSites.contains(siteCode) ) {
                    hasAccess = true;
                }
            }else{
                hasAccess = true;
            }
        }
        return hasAccess;
    }
    
    public CurrentDateResponseDTO getCurrentDbDate() throws SQLException{
        CurrentDateResponseDTO response = new CurrentDateResponseDTO();
        response.setCurrentDate(dateUtils.getCurrentDBDate());
        return response;
    }
    
    public String getErrorMessage(String errorKey) throws Exception {
        String response = errorKey;
        ArrayNode languageArrayNode = (ArrayNode)PropertyUtil.getAllPropertyObjectsAsJSON(context.getRealPath(""), "en_US");
        if(languageArrayNode.get(0) != null && languageArrayNode.get(0).findValue(errorKey) != null) {
            response = languageArrayNode.get(0).findValue(errorKey).asText();
        }

        return response;
    }
}
