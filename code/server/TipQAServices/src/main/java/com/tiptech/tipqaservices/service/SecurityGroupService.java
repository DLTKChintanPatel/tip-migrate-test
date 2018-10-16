// LINT_TAG 397FEF9F9195ACBB757DB7F7F8713E7C364DB19C3CDA004522FB80651B70164C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSecToNcType;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.dto.SecGrpToLoginIdListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToLoginIdListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SecGrpToApprDTO;
import com.tiptech.tipqaservices.dto.SecGrpRelListRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelListResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToNcTypeRelDTO;
import com.tiptech.tipqaservices.dto.SecGrpToNcTypeRelResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToNcTypeRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupQueryResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveResponseDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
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
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GApprovalGroupsDAO gApprovalGroupDao;
    
    @Autowired
    private NcTypeDAO ncTypeDao;
    
    @Autowired
    private DateUtils dateUtils;
    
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
    
    public SecGrpToApprRelListResponseDTO getSecToApprRelList(SecGrpRelListRequestDTO request) {
        SecGrpToApprRelListResponseDTO response = new SecGrpToApprRelListResponseDTO();
        List<SecGrpToApprDTO> res = new ArrayList();

        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GSecToApprGrp> secGrpToApprList = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToApprGrp.class);

        for (int i = 0; i < secGrpToApprList.size(); i++) {
            SecGrpToApprDTO obj = new SecGrpToApprDTO();
            BeanUtils.copyProperties(secGrpToApprList.get(i), obj);
            GApprGroups apprGroup = gApprovalGroupDao.getGApprovalGroups(businessUnits, secGrpToApprList.get(i).getApprovalGroup());
            obj.setApprovalGroupDesc(apprGroup.getGroupName());
            res.add(obj);
        }
        response.setSecurityGrpToApprRelList(res);

        return response;
    }

    public SecGrpToApprRelListResponseDTO saveUpdateSecToApprRel(SecGrpToApprRelSaveRequestDTO request) throws Exception {
        SecGrpToApprRelListResponseDTO response = new SecGrpToApprRelListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToApprRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                GApprGroups apprGroup = gApprovalGroupDao.getGApprovalGroups(businessUnits, request.getSecGrpToApprRelList().get(i).getApprovalGroup());
                if (!isNull(apprGroup)) {
                    request.getSecGrpToApprRelList().get(i).setDateModified(dateUtils.getCurrentDBDate());
                    securityDao.saveOrUpdate(request.getSecGrpToApprRelList().get(i));
                } else {
                    response.setMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP");
                }
            } else {
                securityDao.deleteObjectInDb(request.getSecGrpToApprRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.getSecToApprRelList(listRequest);
            }
        }
        return response;
    }
    
    public SecGrpToLoginIdListResponseDTO getSecGrpToLoginIdList(SecGrpToLoginIdListRequestDTO req){
        SecGrpToLoginIdListResponseDTO response = new SecGrpToLoginIdListResponseDTO();
        response.setLoginIdList(securityDao.getSecGrpToLoginIdList(req.getSecurityGroup(), req.getBusinessUnit()));
        return response;
    }
    public SecGrpToNcTypeRelResponseDTO getSecToNcTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToNcTypeRelResponseDTO response = new SecGrpToNcTypeRelResponseDTO();
        List<SecGrpToNcTypeRelDTO> res = new ArrayList();

        List<GSecToNcType> secGrpToNcTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToNcType.class);

        for (int i = 0; i < secGrpToNcTypes.size(); i++) {
            SecGrpToNcTypeRelDTO obj = new SecGrpToNcTypeRelDTO();
            BeanUtils.copyProperties(secGrpToNcTypes.get(i), obj);
            NcType ncType = ncTypeDao.getNcType(secGrpToNcTypes.get(i).getNcType(), 0, request.getBusinessUnit());
            obj.setNcTypeDesc(ncType.getTypeDesc());
            res.add(obj);
        }
        response.setSecurityGrpToNcTypeRelList(res);

        return response;
    }

    public SecGrpToNcTypeRelResponseDTO saveUpdateSecToNcTypeRel(SecGrpToNcTypeRelSaveRequestDTO request) throws Exception {
        SecGrpToNcTypeRelResponseDTO response = new SecGrpToNcTypeRelResponseDTO();
        //There is no NC type in Master Business unit hence just use business unit
        //Need to use businessUnits in other ralations
//        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToNcTypeRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                NcType ncType = ncTypeDao.getNcType( request.getSecGrpToNcTypeRelList().get(i).getNcType(), 0, request.getBusinessUnit());
                if (!isNull(ncType)) {
                    request.getSecGrpToNcTypeRelList().get(i).setDateModified(dateUtils.getCurrentDBDate());
                    securityDao.saveOrUpdate(request.getSecGrpToNcTypeRelList().get(i));
                } else {
                    response.setMessage("ENTER_VALID_NC_TYPE");
                }
            } else {
                securityDao.deleteObjectInDb(request.getSecGrpToNcTypeRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.getSecToNcTypeRelList(listRequest);
            }
        }
        return response;
    }

}
