// LINT_TAG B37840763C08ACE82562B3358CF5A7FD5CA64DC98F2CC3777CF903B1389AF1EA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SecurityGroupQueryResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveResponseDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "SecurityGroupService")
@Scope("singleton")
public class SecurityGroupService {
    
    final static Logger logger = LogManager.getLogger(SecurityGroupService.class);
    
    @Autowired
    private SecurityDAO securityDao;
    
    public SecurityGroupQueryResponseDTO getSecurityGroupQueryResult(SecurityGroupFindFormRequestDTO request) {
        SecurityGroupQueryResponseDTO response = new SecurityGroupQueryResponseDTO();
        List<AcSecurityGroup> securityGroups = securityDao.getSecurityGroups(request);
        response.setSecurityGroupList(securityGroups);
        return response;
    }
    
    public SecurityGroupSaveResponseDTO saveOrUpdateSecurityGroup(SecurityGroupSaveRequestDTO request) throws Exception {
        SecurityGroupSaveResponseDTO response = new SecurityGroupSaveResponseDTO();
        AcSecurityGroup securityGroupDto = request.getSecurityGroup();
        AcSecurityGroup securityGroup = securityDao.getSecurityGroup(securityGroupDto.getSecurityGroup(), securityGroupDto.getBusinessUnit());
        boolean success = false;
        if(securityGroup != null && request.isIsNewSecurityGroup()) {
            if(securityGroup.getRStatus().equals("I")) {
                response.setMessage("INACTIVE_SECURITY_GROUP_EXIST");
            } else {
                response.setMessage("ACTIVE_SECURITY_GROUP_EXIST");
            }
        } else {
            if(request.isIsNewSecurityGroup()) {//create
                securityGroup = new AcSecurityGroup();
            } else if( !request.isIsNewSecurityGroup() && securityGroup == null ){
                response.setMessage("SECURITY_GROUP_NOT_FOUND");
            }
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                String[] excludedProperties = {"acSecurityGroupPk"};   
                BeanUtils.copyProperties(securityGroupDto, securityGroup, excludedProperties);
                success = securityDao.saveOrUpdateObjectInDb(securityGroup);
            }
            if( success && request.isIsNewSecurityGroup()) {
                this.createPwadminRecords(request.getSecurityGroup().getSecurityGroup(), request.getSecurityGroup().getBusinessUnit());
            }
        }
        return response;
    }
    
    private void createPwadminRecords(String securityGroup, String businessUnit) throws Exception {
        CaPwadmin caPwadmin = new CaPwadmin(0, securityGroup, "T", "T", "T", "T", "T", "T", "T", businessUnit, "T", "F", "T", "T", "F", "F", "T", "F", "T", "T", "F", "F", "T", "T", "T", "T", "F", "F", "F", "T", "F", "F", "F", "T", "F", "T", "T", "T");
        AcPwadmin acPwadmin = new AcPwadmin(0, securityGroup, businessUnit, 1, "F");
        ChPwadmin chPwadmin = new ChPwadmin(0, securityGroup, businessUnit, "T", "T", "T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "F", "F", "F", "F");
        IpPwadmin ipPwadmin = new IpPwadmin(0, securityGroup, "F", "T", "T", "T", "T", businessUnit, "F", "F", "F", "F", "F", "F", "T", "F", "T", "F", "F", "T", "F", "F");
        NcPwadmin ncPwadmin = new NcPwadmin(0, securityGroup, "T", "T", "T", "T", "T", "T", "T", "T", businessUnit, "T", "T", "T", "T", "T", "F", "F", "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "T", "T", "F", "F", "F", "F", "T", "F", "F", "2", "T", "T", "0", "F", "F", "F", "T", "F", "F", "F", "F", "T", "F", "T", "F", "F", "F");
        RiPwadmin riPwadmin = new RiPwadmin(0, securityGroup, "F", "T", "T", "T", "T", "T", businessUnit, "F", "T", "T", "F", "F", "F", "F", "T", "F", "T", "F", "F", "T", "F", "F", "F");
        SnPwadmin snPwadmin = new SnPwadmin(0, securityGroup, "F", "T", businessUnit, "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "T", "T", "T", "T", "T", "T", "T", "F", "F", "T", "F", "T", "T", "T", "F");
        SpcPwadmin spcPwadmin = new SpcPwadmin(0, securityGroup, "F", "T", businessUnit, "F");
        SfePwadmin sfePwadmin = new SfePwadmin(0, securityGroup, "F", "T", businessUnit, "T", "T", "F","F", "F", "F", "F", "F");
        SrPwadmin srPwadmin = new SrPwadmin(0, securityGroup, "F", "T", businessUnit);
        TmPwadmin tmPwadmin = new TmPwadmin(0, securityGroup, "F", "T", businessUnit, 2, "F", "F", "F", "F", "F");
        AmPwadmin amPwadmin = new AmPwadmin(0, securityGroup, "F", "T", businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "T", "T", "F", "F", "F", "F");
        DmPwadmin dmPwadmin = new DmPwadmin(0, securityGroup, "T", businessUnit, "T", "T", "T", "T", "T", "T", "T", "T", "T", "F", "F", "F", "F", "F", "T", "T", "T");
        securityDao.saveOrUpdateObjectInDb(caPwadmin);
        securityDao.saveOrUpdateObjectInDb(acPwadmin);
        securityDao.saveOrUpdateObjectInDb(chPwadmin);
        securityDao.saveOrUpdateObjectInDb(ipPwadmin);
        securityDao.saveOrUpdateObjectInDb(ncPwadmin);
        securityDao.saveOrUpdateObjectInDb(riPwadmin);
        securityDao.saveOrUpdateObjectInDb(snPwadmin);
        securityDao.saveOrUpdateObjectInDb(spcPwadmin);
        securityDao.saveOrUpdateObjectInDb(sfePwadmin);
        securityDao.saveOrUpdateObjectInDb(srPwadmin);
        securityDao.saveOrUpdateObjectInDb(tmPwadmin);
        securityDao.saveOrUpdateObjectInDb(amPwadmin);
        securityDao.saveOrUpdateObjectInDb(dmPwadmin);
    }

}
