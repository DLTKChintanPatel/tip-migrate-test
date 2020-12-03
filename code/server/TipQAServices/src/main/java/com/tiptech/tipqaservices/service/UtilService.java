// LINT_TAG C6A47172CDBD2278E6D0964363A9E62A5EF69D35882902EC2603CB73D1BE16E4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.CurrentDateResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.apache.maven.shared.utils.StringUtils;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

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

    public int compareWithDefaultDate(Date dateToBeCompared) throws ParseException {
        SimpleDateFormat sdfo = new SimpleDateFormat("yyyy-MM-dd");
        Date defaultDate = sdfo.parse("1970-01-01");

        return dateToBeCompared.compareTo(defaultDate);
    }

    public String getCurrentLoginId() {
        String loginId;
        try {
            loginId = userInfo.getLoginId();
        } catch (Exception ex) {
            loginId = EnumTypes.LOG_MESSAGE.SYSTEM.getValue();
        }
        return loginId;
    }

    /*
        this method is written to remove image tag from memo text html under issue TWJ-2192
        this is a temporary solution. we need to find a better and permanent solution to include image in the pdf
     */
    public String removeImageTagFromHtml(String htmlText) {
        String regexToRemoveImage = "<img .*?>";
        return isNullorEmpty(htmlText) ? htmlText : htmlText.replaceAll(regexToRemoveImage, "");
    }
}
