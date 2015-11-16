package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqaweb.dto.UserLoginResponseDTO;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class UserService {
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    public UserLoginResponseDTO login(String loginId, String password) {
        UserLoginResponseDTO userLoginResponse = new UserLoginResponseDTO();
        
        if (!validate(loginId, password)) {
            // TODO: RJH 
        }
        
        AcIds acIds = businessUnitDAO.getAcIds(loginId);
        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(loginId, acIds.getDfltBusinessUnit());
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(acIds.getDfltBusinessUnit());
        List<GBusinessUnit> childBusinessUnits = businessUnitDAO.getGBusinessUnitChildren(gBusinessUnit.getParentBu());
        List<AcSecurityGroup> securityGroups = securityDAO.getSecurityGroups(loginId,acIds.getDfltBusinessUnit());
        Map consolidatedSecurityGroupMap = consolidateSecurityGroups(securityGroups, gBusinessUnit);
        AcIdSupplierRel acIdSupplierRel = securityDAO.getAcidSupplierRel(loginId, acIds.getDfltBusinessUnit());
        
        List securityGroupList = new ArrayList();
        for (AcSecurityGroup acSecurityGroup: securityGroups){
            securityGroupList.add(acSecurityGroup.getSecurityGroup());
        }
        
        Map menuAccessMap = securityDAO.getMenuAccess(securityGroupList, acIds.getDfltBusinessUnit());
        
        //---------------------------------------
        // These are needed for the ReceivingCorrectiveActionService.
        userLoginResponse.setBusinessUnit(gBusinessUnit.getBusinessUnit());
        userLoginResponse.setMasterBusinessUnit(gBusinessUnit.getParentBu());
        userLoginResponse.setRestrictCustomer(acIdsBum.getRestrictCustomer());
        userLoginResponse.setRestrictSupplier(acIdSupplierRel.getSupplierNumber());
        userLoginResponse.setRestrictSupplierSite(acIdSupplierRel.getSiteCode());
        userLoginResponse.setLoginId(loginId);
        return userLoginResponse;
    }
    
    // The default menu item access is false ("F").
    // If any of the user's security groups allow the user access to an item then we flag that item as true ("T").
    private Map consolidateSecurityGroups(List<AcSecurityGroup> securityGroups, GBusinessUnit gBusinessUnit) {
        Map consolidatedSecurityGroupMap = new HashMap(securityGroups.size());
        List<AcSecurityGroup> consolidatedSecurityGroupList = new ArrayList(securityGroups.size());
        for (AcSecurityGroup acSecurityGroup : securityGroups) {
            if (!consolidatedSecurityGroupMap.containsKey(acSecurityGroup.getAcSecurityGroupPk()) ) {
                AcSecurityGroup consolidatedSecurityGroup = new AcSecurityGroup( acSecurityGroup.getAcSecurityGroupPk(), acSecurityGroup.getSecurityGroup(), acSecurityGroup.getBusinessUnit(), "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", acSecurityGroup.getRStatus(), "F", "F", "F","F","F","F","F","F","F");
                consolidatedSecurityGroupMap.put(acSecurityGroup.getAcSecurityGroupPk(), consolidatedSecurityGroup);
            }
            AcSecurityGroup consolidateSecurityGroup = (AcSecurityGroup)consolidatedSecurityGroupMap.get(acSecurityGroup.getAcSecurityGroupPk());
            if (acSecurityGroup.getAllowAmUseCriteriaStatus().equals("T")) consolidateSecurityGroup.setAllowAmUseCriteriaStatus("T");
            if (acSecurityGroup.getAllowCombAccessToTooltypes().equals("T")) consolidateSecurityGroup.setAllowCombAccessToTooltypes("T");
            if (acSecurityGroup.getAllowDashboardConfig().equals("T")) consolidateSecurityGroup.setAllowDashboardConfig("T");
            if (acSecurityGroup.getAllowDenyAmType().equals("T")) consolidateSecurityGroup.setAllowDenyAmType("T");
            if (acSecurityGroup.getAllowDenyCaType().equals("T")) consolidateSecurityGroup.setAllowDenyCaType("T");
            if (acSecurityGroup.getAllowDenyChType().equals("T")) consolidateSecurityGroup.setAllowDenyChType("T");
            if (acSecurityGroup.getAllowDenyDmType().equals("T")) consolidateSecurityGroup.setAllowDenyDmType("T");
            if (acSecurityGroup.getAllowDenyNcType().equals("T")) consolidateSecurityGroup.setAllowDenyNcType("T");
            if (acSecurityGroup.getAllowDenySprType().equals("T")) consolidateSecurityGroup.setAllowDenySprType("T");
            if (acSecurityGroup.getAllowEnterpriseIdChange().equals("T")) consolidateSecurityGroup.setAllowEnterpriseIdChange("T");
            if (acSecurityGroup.getAllowGtUseCriteriaStatus().equals("T")) consolidateSecurityGroup.setAllowGtUseCriteriaStatus("T");
            if (acSecurityGroup.getAllowIpUseCriteriaStatus().equals("T")) consolidateSecurityGroup.setAllowIpUseCriteriaStatus("T");
            if (acSecurityGroup.getAllowModifyAltOperation().equals("T")) consolidateSecurityGroup.setAllowModifyAltOperation("T");
            if (acSecurityGroup.getAllowPartHoldRelease().equals("T")) consolidateSecurityGroup.setAllowPartHoldRelease("T");
            if (acSecurityGroup.getAllowProprietaryAttachments().equals("T")) consolidateSecurityGroup.setAllowProprietaryAttachments("T");
            if (acSecurityGroup.getAllowQueryLbuCodeMaint().equals("T")) consolidateSecurityGroup.setAllowQueryLbuCodeMaint("T");
            if (acSecurityGroup.getAllowRiUseCriteriaStatus().equals("T")) consolidateSecurityGroup.setAllowRiUseCriteriaStatus("T");
            if (acSecurityGroup.getAllowToReprintSerialnum().equals("T")) consolidateSecurityGroup.setAllowToReprintSerialnum("T");
            if (acSecurityGroup.getAllowWoCloseVerification().equals("T")) consolidateSecurityGroup.setAllowWoCloseVerification("T");
            if (acSecurityGroup.getEnablePartControl().equals("T")) consolidateSecurityGroup.setEnablePartControl("T");
            if (acSecurityGroup.getItarAllowFindPartForm().equals("T")) consolidateSecurityGroup.setItarAllowFindPartForm("T");
            if (acSecurityGroup.getItarAllowFindProcessForm().equals("T")) consolidateSecurityGroup.setItarAllowFindProcessForm("T");
            if (acSecurityGroup.getLimitUserToCurrOp().equals("T")) consolidateSecurityGroup.setLimitUserToCurrOp("T");

            if (gBusinessUnit.getActivateArchiveData().equals("T")) consolidateSecurityGroup.setAllowViewArchive("T");
            
            consolidatedSecurityGroupMap.replace(acSecurityGroup.getAcSecurityGroupPk(), consolidateSecurityGroup);
        }
        return consolidatedSecurityGroupMap;
    }
    //TODO: RJH - Complete this later
    private boolean validate(String user, String password) {
        return true;
    }

}
