// LINT_TAG 341D2E562802FEBD402211C43530DDC7E45E3A24CAECD432B011844C233A4E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.AuditDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChTypeDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceGeneralDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SprTypeDAO;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.AcItemMasterUiConfig;
import com.tiptech.tipqadatamodel.domain.AcModuleAccess;
import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroupExt;
import com.tiptech.tipqadatamodel.domain.AmPwadmin;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.ApqPwadmin;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.FmePwadmin;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GSecToAmType;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSecToApqType;
import com.tiptech.tipqadatamodel.domain.GSecToCaType;
import com.tiptech.tipqadatamodel.domain.GSecToChType;
import com.tiptech.tipqadatamodel.domain.GSecToCmType;
import com.tiptech.tipqadatamodel.domain.GSecToDisCdRel;
import com.tiptech.tipqadatamodel.domain.GSecToDmType;
import com.tiptech.tipqadatamodel.domain.GSecToFmeType;
import com.tiptech.tipqadatamodel.domain.GSecToNcType;
import com.tiptech.tipqadatamodel.domain.GSecToRskType;
import com.tiptech.tipqadatamodel.domain.GSecToSprType;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcPwadminExt;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RskPwadmin;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.SfePwadmin;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SpcPwadmin;
import com.tiptech.tipqadatamodel.domain.SprType;
import com.tiptech.tipqadatamodel.domain.SrPwadmin;
import com.tiptech.tipqadatamodel.domain.TcmPwadmin;
import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.dto.AcMenuItemDTO;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterUiConfigRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterUiConfigResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToAmTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToAmTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToAmTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToApqTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToApqTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToApqTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCaTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCaTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCaTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToChTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToChTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToChTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCmTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCmTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToCmTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDispCdRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDispCdRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDispCdRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDmTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDmTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToDmTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToFmeTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToFmeTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToFmeTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToLoginIdListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToLoginIdListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToRskTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToRskTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToRskTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToSprTypeRelDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToSprTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.SecGrpToSprTypeRelSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.UpdateItemMasterUiConfigRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GetActiveTypeListRequestDTO;
import com.tiptech.tipqaservices.dto.ObjectListResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpRelListRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelListResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToApprRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToGtTypeRelResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToGtTypeRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecGrpToNcTypeRelDTO;
import com.tiptech.tipqaservices.dto.SecGrpToNcTypeRelResponseDTO;
import com.tiptech.tipqaservices.dto.SecGrpToNcTypeRelSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupQueryResponseDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SecurityGroupSaveResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static java.util.Objects.isNull;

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
    private AuditDAO auditDAO;
    
    @Autowired
    private GtTypeDOA gtTypeDao;
    
    @Autowired
    private GtStockRoomDAO gtStockRoomDao;
    
    @Autowired
    private CaTypeDAO caTypeDAO;
    
    @Autowired
    private ChTypeDAO chTypeDAO;
    
    @Autowired
    private DMTypeDAO dmTypeDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private SprTypeDAO sprTypeDAO;
    
    @Autowired
    private NonconformanceGeneralDAO nonconformanceGeneralDAO;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private RskTypeDAO rskTypeDAO;

    @Autowired
    private FmeTypeDAO fmeTypeDAO;
    
    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private UserService userService;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;

    @Transactional
    public GetItemMasterUiConfigResponseDTO getItemMasterUiConfig(GetItemMasterUiConfigRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        GetItemMasterUiConfigResponseDTO response = new GetItemMasterUiConfigResponseDTO();
        response.setItemMasterUiConfig(securityDao.getItemMasterUiConfig(session, req.getSecurityGroup()));
        return response;
    }

    @Transactional
    public GetItemMasterUiConfigResponseDTO updateItemMasterUiConfig(UpdateItemMasterUiConfigRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        GetItemMasterUiConfigResponseDTO response = new GetItemMasterUiConfigResponseDTO();
        AcItemMasterUiConfig uiConfig = req.getItemMasterUiConfig();
        AcItemMasterUiConfig oldUiConfig = securityDao.getItemMasterUiConfig(session, uiConfig.getSecurityGroup());
        if(!isNull(oldUiConfig)) {
            if(uiConfig.getUiConfigRev() <= oldUiConfig.getUiConfigRev()) {
                uiConfig.setUiConfigRev(oldUiConfig.getUiConfigRev() + 1);
            }
        } else {
            if(uiConfig.getUiConfigRev() < 1) {
                uiConfig.setUiConfigRev(1);
            }
        };
        session.save(uiConfig);
        response.setItemMasterUiConfig(securityDao.getItemMasterUiConfig(session, uiConfig.getSecurityGroup()));

        return response;
    }

    public SecurityGroupQueryResponseDTO getSecurityGroupQueryResult(SecurityGroupFindFormRequestDTO request) {
        SecurityGroupQueryResponseDTO response = new SecurityGroupQueryResponseDTO();
        List<AcSecurityGroupDTO> securityGroups = securityDao.getSecurityGroups(request);
        response.setSecurityGroupList(securityGroups);
        return response;
    }
    
    public SecurityGroupSaveResponseDTO saveOrUpdateSecurityGroup(SecurityGroupSaveRequestDTO request) throws Exception {
        SecurityGroupSaveResponseDTO response = new SecurityGroupSaveResponseDTO();
        AcSecurityGroupDTO securityGroupDto = request.getSecurityGroup();
        AcSecurityGroup securityGroup = securityDao.getSecurityGroup(securityGroupDto.getSecurityGroup(), securityGroupDto.getBusinessUnit());
        AcSecurityGroupExt secGrpExt = null;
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
            boolean updateSecurityGroupViewOnly = false;
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                secGrpExt = securityGroup.getAcSecurityGroupExt();
                Set<String> nullProps = PropertyHelper.getNullPropertyNamesSet(securityGroupDto);
                nullProps.add("acSecurityGroupPk");
                String[] excludedProperties = new String[nullProps.size()];
                excludedProperties = nullProps.toArray(excludedProperties);
                PropertyHelper.copyProperties(securityGroupDto, securityGroup, excludedProperties);

                if ( secGrpExt == null) {
                    secGrpExt = new AcSecurityGroupExt();
                    securityGroup.setAcSecurityGroupExt(secGrpExt);
                    secGrpExt.setAcSecurityGroup(securityGroup);
                    updateSecurityGroupViewOnly = "T".equals(securityGroupDto.getViewOnlySecurityGroup());
                } else if ( "F".equals(secGrpExt.getViewOnlySecurityGroup()) && "T".equals(securityGroupDto.getViewOnlySecurityGroup()) ) {
                    updateSecurityGroupViewOnly = true;
                }
                PropertyHelper.copyProperties(securityGroupDto, secGrpExt, excludedProperties);
                success = securityDao.saveOrUpdate(securityGroup);
//                if (success) {
//                    success = securityDao.saveOrUpdate(secGrpExt);
//                }
            }
            if (success) {
                if(request.isIsNewSecurityGroup()) {
                    this.createPwadminRecords(request.getSecurityGroup().getSecurityGroup(), request.getSecurityGroup().getBusinessUnit());

                }
                if (updateSecurityGroupViewOnly) {
                    this.updateMenuItemAccess(request.getSecurityGroup().getSecurityGroup(), request.getSecurityGroup().getBusinessUnit(), request.isIsNewSecurityGroup());
                }
            }
        }
        return response;
    }

    public void updateMenuItemAccess(String securityGroup, String businessUnit, boolean newSecurityGroup) {
        List<AcMenuItemDTO> menuItemAccessList = new ArrayList<>();
        List<AcModuleAccess> acModuleAccessList = new ArrayList<>();
        if (newSecurityGroup) {
            List<String> allowedModules = securityDAO.getAllModules();
            for (String module : allowedModules) {
                if (!"GT".equals(module)) {
                    menuItemAccessList = securityDAO.getMenuItemAccessList( securityGroup, businessUnit, module, (long)0);
                    acModuleAccessList.addAll(getDefaultVModuleAccessListFromMenuItemAccessList(menuItemAccessList, securityGroup, businessUnit, (long)0));
                }
            }

        } else {
            acModuleAccessList = accessControlDAO.getAcModuleAccessList(securityGroup, businessUnit);
            for (AcModuleAccess acModuleAccess : acModuleAccessList) {
                if ("E".equals(acModuleAccess.getAccessType())) {
                    acModuleAccess.setAccessType("V");
                }
            }
        }
        securityDao.saveOrUpdateModuleAccess(acModuleAccessList);
    }

    public List<AcModuleAccess> getDefaultVModuleAccessListFromMenuItemAccessList(List<AcMenuItemDTO> menuItemAccessList, String securityGroup, String businessUnit, Long acGtsn) {
        List<AcModuleAccess> acModuleAccessList = new ArrayList<>();
        for (AcMenuItemDTO acMenuItemDTO : menuItemAccessList) {
            if (!StringHelper.isNullorEmpty(acMenuItemDTO.getMenuItem())) {
                AcModuleAccess acModuleAccess = new AcModuleAccess();
                acModuleAccess.setSecurityGroup(securityGroup);
                acModuleAccess.setBusinessUnit(businessUnit);
                acModuleAccess.setMenuId(acMenuItemDTO.getMenuId());
                acModuleAccess.setAcGtsn(acGtsn);
                acModuleAccess.setAccessType("V");
                acModuleAccess.setModuleType(acMenuItemDTO.getModuleType());
                acModuleAccessList.add(acModuleAccess);
            }
        }
        return acModuleAccessList;
    }
    
    public void setDeafultPwadmins(CaPwadmin caPwadmin, AcPwadmin acPwadmin, ChPwadmin chPwadmin, IpPwadmin ipPwadmin,
                                   NcPwadmin ncPwadmin, RiPwadmin riPwadmin, SnPwadmin snPwadmin, SpcPwadmin spcPwadmin, SfePwadmin sfePwadmin,
                                   SrPwadmin srPwadmin, TmPwadmin tmPwadmin, AmPwadmin amPwadmin, DmPwadmin dmPwadmin, ApqPwadmin apqPwadmin,
                                   FmePwadmin fmePwadmin, RskPwadmin rskPwadmin, CmPwadmin cmPwadmin, TcmPwadmin tcmPwadmin, String securityGroup, String businessUnit) {
        acPwadmin.update(0, securityGroup, businessUnit, 1, "F", "F", "F", "F", "F", "F","F");
        chPwadmin.update(0, securityGroup, businessUnit, "T", "T", "T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "F", "F", "F", "F");
        ipPwadmin.update(0, securityGroup, "F", "T", "T", "T", "T", businessUnit, "F", "F", "F", "F", "F", "F", "T", "F", "T", "F", "F", "T", "F", "F", "F", "F","F");
        ncPwadmin.update(0, securityGroup, "T", "T", "T", "T", "T", "T", "T", "T", businessUnit, "T", "T", "T", "T", "T", "F", "F", "F", "F", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F", "T", "T", "F", "F", "F", "F", "T", "F", "F", "2", "T", "T", "0", "F", "F", "F", "T", "F", "F", "F", "F", "T", "F", "T", "F", "F", "F", "F");
        riPwadmin.update(0, securityGroup, "F", "T", "T", "T", "T", "T", businessUnit, "F", "T", "T", "F", "F", "F", "F", "T", "F", "T", "F", "F", "T", "F", "F", "F", "F", "F", "F", "T");
        snPwadmin.update(0, securityGroup, "F", "T", businessUnit, "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "T", "T", "T", "T", "T", "T", "T", "F", "F", "T", "F", "T", "T", "T", "F", "F");
        spcPwadmin.update(0, securityGroup, "F", "T", businessUnit, "F");
        sfePwadmin.update(0, securityGroup, "F", "T", businessUnit, "T", "T", "F","F", "F", "F", "F", "F", "F", "F","F", "F", "F", "T", "F", "F");
        srPwadmin.update(0, securityGroup, "F", "T", businessUnit);
        tmPwadmin.update(0, securityGroup, "F", "T", businessUnit, 2, "F", "F", "F", "F", "F");
        amPwadmin.update(0, securityGroup, "F", "T", businessUnit, "F", "F", "F", "F", "F", "T", "F", "F", "T", "T", "F", "F", "F", "F", "F");
        dmPwadmin.update(0, securityGroup, "T", businessUnit, "T", "T", "T", "T", "T", "T", "T", "T", "T", "F", "F", "F", "F", "F", "T", "T", "T");
        caPwadmin.update(0, securityGroup, "T", "T", "T", "T", "T", "T", "T", businessUnit, "T", "F", "T", "T", "F", "F", "T", "F", "T", "T", "F", "F", "T", "T", "T", "T", "F", "F", "F", "T", "F", "F", "F", "T", "F", "T", "T", "T");
        tcmPwadmin.update(securityGroup, businessUnit, 0, 0, "F", "F", "F", "F", "F", "F", "F", "F");
        apqPwadmin.update(0, securityGroup, businessUnit, "F", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "F", "F");
        fmePwadmin.update(0, securityGroup, businessUnit, "F", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "F", "F", "T");
        rskPwadmin.update(0, securityGroup, businessUnit, "F", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T");
        cmPwadmin.update(0, securityGroup, businessUnit, "F", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "T", "F" );

        //setExtension Table properties
        NcPwadminExt ncPwadminExt = new NcPwadminExt();
        BeanUtils.copyProperties(ncPwadmin, ncPwadminExt);
        ncPwadminExt.setNcPwadmin(ncPwadmin);
        ncPwadmin.setNcPwadminExt(ncPwadminExt);

    }
    
    private void createPwadminRecords(String securityGroup, String businessUnit) throws Exception {
        CaPwadmin caPwadmin = new CaPwadmin();
        AcPwadmin acPwadmin = new AcPwadmin();
        ChPwadmin chPwadmin = new ChPwadmin();
        IpPwadmin ipPwadmin = new IpPwadmin();
        NcPwadmin ncPwadmin = new NcPwadmin();
        RiPwadmin riPwadmin = new RiPwadmin();
        SnPwadmin snPwadmin = new SnPwadmin();
        SpcPwadmin spcPwadmin = new SpcPwadmin();
        SfePwadmin sfePwadmin = new SfePwadmin();
        SrPwadmin srPwadmin = new SrPwadmin();
        TmPwadmin tmPwadmin = new TmPwadmin();
        AmPwadmin amPwadmin = new AmPwadmin();
        DmPwadmin dmPwadmin = new DmPwadmin();
        ApqPwadmin apqPwadmin = new ApqPwadmin();
        FmePwadmin fmePwadmin = new FmePwadmin();
        RskPwadmin rskPwadmin = new RskPwadmin();
        CmPwadmin cmPwadmin = new CmPwadmin();
        TcmPwadmin tcmPwadmin = new TcmPwadmin();
        this.setDeafultPwadmins(caPwadmin, acPwadmin, chPwadmin, ipPwadmin, ncPwadmin, riPwadmin, snPwadmin, spcPwadmin, sfePwadmin, srPwadmin, tmPwadmin, amPwadmin, dmPwadmin, apqPwadmin, fmePwadmin, rskPwadmin, cmPwadmin, tcmPwadmin, securityGroup, businessUnit);
        securityDao.saveOrUpdate(caPwadmin);
        securityDao.saveOrUpdate(acPwadmin);
        securityDao.saveOrUpdate(chPwadmin);
        securityDao.saveOrUpdate(ipPwadmin);
        securityDao.saveOrUpdate(ncPwadmin);
        securityDao.saveOrUpdate(riPwadmin);
        securityDao.saveOrUpdate(snPwadmin);
        securityDao.saveOrUpdate(spcPwadmin);
        securityDao.saveOrUpdate(sfePwadmin);
        securityDao.saveOrUpdate(srPwadmin);
        securityDao.saveOrUpdate(tmPwadmin);
        securityDao.saveOrUpdate(amPwadmin);
        securityDao.saveOrUpdate(dmPwadmin);
        securityDao.saveOrUpdate(apqPwadmin);
        securityDao.saveOrUpdate(fmePwadmin);
        securityDao.saveOrUpdate(rskPwadmin);
        securityDao.saveOrUpdate(cmPwadmin);
        securityDao.saveOrUpdate(tcmPwadmin);
    }
    
    public ObjectListResponseDTO getAllActiveTypeList(GetActiveTypeListRequestDTO request) throws ClassNotFoundException {
        ObjectListResponseDTO response = new ObjectListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        String classPrefix = "com.tiptech.tipqadatamodel.domain.";
        Class className = Class.forName(classPrefix + request.getTypeIdentifier());
        List<Object> objectList = securityDao.getActiveTypeList(businessUnits, className);
        response.setObjectList(objectList);
        return response;
    }
    
    public SecGrpToApprRelListResponseDTO getSecToApprRelList(SecGrpRelListRequestDTO request) {
        SecGrpToApprRelListResponseDTO response = new SecGrpToApprRelListResponseDTO();
        List<SecGrpToApprDTO> res = new ArrayList();
        List<GSecToApprGrp> secGrpToApprList = new ArrayList();

        if (!isNull(request.getSecurityGroupList()) && request.getSecurityGroupList().size() > 0) {
            secGrpToApprList = securityDao.getSecGrpRelList(request.getSecurityGroupList(), request.getBusinessUnit(), GSecToApprGrp.class);
        } else {
            secGrpToApprList = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToApprGrp.class);
        }

        for (int i = 0; i < secGrpToApprList.size(); i++) {
            SecGrpToApprDTO obj = new SecGrpToApprDTO();
            BeanUtils.copyProperties(secGrpToApprList.get(i), obj);
            GApprGroups apprGroup = gApprovalGroupDao.getGApprovalGroups(Collections.singletonList(secGrpToApprList.get(i).getOrigBusinessUnit()),
                    secGrpToApprList.get(i).getApprovalGroup(), "A");
            if(apprGroup == null) {
                continue;
            }
            obj.setApprovalGroupDesc(apprGroup.getGroupName());
            res.add(obj);
        }
        response.setSecurityGrpToApprRelList(res);

        return response;
    }

    public SecGrpToApprRelListResponseDTO saveUpdateSecToApprRel(SecGrpToApprRelSaveRequestDTO request) throws Exception {
        SecGrpToApprRelListResponseDTO response = new SecGrpToApprRelListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToApprRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                GApprGroups apprGroup = gApprovalGroupDao.getGApprovalGroups(businessUnits, request.getSecGrpToApprRelList().get(i).getApprovalGroup());
                if (!isNull(apprGroup)) {
                    request.getSecGrpToApprRelList().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    request.getSecGrpToApprRelList().get(i).setOrigBusinessUnit(apprGroup.getBusinessUnit());
                    securityDao.saveOrUpdate(request.getSecGrpToApprRelList().get(i));
                } else {
                    response.setMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP");
                }
            } else {
                securityDao.deleteObject(request.getSecGrpToApprRelList().get(i));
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

        for(Iterator<GSecToNcType> iterator = secGrpToNcTypes.iterator(); iterator.hasNext(); ){
            SecGrpToNcTypeRelDTO obj = new SecGrpToNcTypeRelDTO();
            GSecToNcType currentRelation = iterator.next();
            BeanUtils.copyProperties(currentRelation, obj);
            NcType ncType = ncTypeDao.getNcType(currentRelation.getNcType(), 0, request.getBusinessUnit());
            if( ncType != null ) {
                obj.setNcTypeDesc(ncType.getTypeDesc());
                res.add(obj);
            } else {
               iterator.remove(); 
            }
        }
        response.setSecurityGrpToNcTypeRelList(res);

        return response;
    }

    public SecGrpToNcTypeRelResponseDTO saveUpdateSecToNcTypeRel(SecGrpToNcTypeRelSaveRequestDTO request) throws Exception {
        SecGrpToNcTypeRelResponseDTO response = new SecGrpToNcTypeRelResponseDTO();
        //There is no NC type in Master Business unit hence just use business unit
        //Need to use businessUnits in other ralations
//        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToNcTypeRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                NcType ncType = ncTypeDao.getNcType( request.getSecGrpToNcTypeRelList().get(i).getNcType(), 0, request.getBusinessUnit());
                if (!isNull(ncType)) {
                    request.getSecGrpToNcTypeRelList().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    request.getSecGrpToNcTypeRelList().get(i).setOrigBusinessUnit(ncType.getBusinessUnit());
                    securityDao.saveOrUpdate(request.getSecGrpToNcTypeRelList().get(i));
                } else {
                    response.setMessage("ENTER_VALID_NC_TYPE");
                }
            } else {
                securityDao.deleteObject(request.getSecGrpToNcTypeRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.getSecToNcTypeRelList(listRequest);
                // Update allow/deny map so user does not have to logout for changes to be in effect
                Map<String, List<String>> allowDenyMap = userService.getAllowDenyMap(request.getBusinessUnit(), businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit()), userInfo.getSecurityGroups());
                userInfo.setAllowDenyMap(allowDenyMap);
            }
        }
        return response;
    }
    
    public SecGrpToGtTypeRelResponseDTO getSecToGtTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToGtTypeRelResponseDTO response = new SecGrpToGtTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<AcGtAccess> secGrpToGtTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), AcGtAccess.class);
        for(Iterator<AcGtAccess> iterator = secGrpToGtTypes.iterator(); iterator.hasNext(); ){
            AcGtAccess currentRelation = iterator.next();
            GtType gtType = gtTypeDao.getGtType(currentRelation.getGtype(), request.getBusinessUnit(), businessUnits);
            GtStockRoom stockRoom = gtStockRoomDao.getStockRoom(currentRelation.getStockRoom(),"A", request.getBusinessUnit(), businessUnits);
            if( gtType == null || stockRoom == null ) {
               iterator.remove(); 
            }
            else{
                currentRelation.setStockRoomDesc(!isNull(stockRoom) ? stockRoom.getStockRoomDesc() : "");
                currentRelation.setGtTypeDesc(!isNull(gtType) ? gtType.getGtypeDesc() : "");
            }
        }
        response.setSecurityGrpToGtTypeRelList(secGrpToGtTypes);
        //added for gt transactions - we need to be looking at all security groups not the first added
        List<AcGtAccess> secGrpToGtTypesAll = securityDao.getSecGrpRelList(request.getSecurityGroupList(), request.getBusinessUnit(), AcGtAccess.class);
        for(Iterator<AcGtAccess> iteratorAll = secGrpToGtTypesAll.iterator(); iteratorAll.hasNext(); ){
            AcGtAccess currentRelation = iteratorAll.next();
            GtType gtType = gtTypeDao.getGtType(currentRelation.getGtype(), request.getBusinessUnit(), businessUnits);
            GtStockRoom stockRoom = gtStockRoomDao.getStockRoom(currentRelation.getStockRoom(),"A", request.getBusinessUnit(), businessUnits);
            if( gtType == null || stockRoom == null ) {
               iteratorAll.remove(); 
            }
            else{
                currentRelation.setStockRoomDesc(!isNull(stockRoom) ? stockRoom.getStockRoomDesc() : "");
                currentRelation.setGtTypeDesc(!isNull(gtType) ? gtType.getGtypeDesc() : "");
            }
        }
        response.setSecurityGrpToGtTypeRelListAllGroups(secGrpToGtTypesAll);
        return response;
    }
    
    public SecGrpToGtTypeRelResponseDTO saveUpdateSecToGtTypeRel(SecGrpToGtTypeRelSaveRequestDTO request) throws Exception {
        SecGrpToGtTypeRelResponseDTO response = new SecGrpToGtTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        AcSecurityGroup securityGroup = securityDao.getSecurityGroup(request.getSecurityGroup(), request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToGtTypeRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                GtType gtType = gtTypeDao.getGtType(request.getSecGrpToGtTypeRelList().get(i).getGtype(), request.getBusinessUnit(), businessUnits);
                GtStockRoom stockRoom = gtStockRoomDao.getStockRoom(request.getSecGrpToGtTypeRelList().get(i).getStockRoom(),"A", request.getBusinessUnit(), businessUnits);
                if (!isNull(gtType) && !isNull(stockRoom)) {
                    request.getSecGrpToGtTypeRelList().get(i).setWhoModified(userInfo.getLoginId());
                    request.getSecGrpToGtTypeRelList().get(i).setOrigBusinessUnit(gtType.getBusinessUnit());
                    boolean isNew = request.getSecGrpToGtTypeRelList().get(i).getAcGtAccessPk() == 0;
                    gtTypeDao.saveOrUpdateAcGtAccess(request.getSecGrpToGtTypeRelList().get(i));
                    if (isNew && "T".equals(securityGroup.getAcSecurityGroupExt().getViewOnlySecurityGroup())) {
                        updateGTMenuItemAccess(request.getSecGrpToGtTypeRelList().get(i));
                    }
                } else {
                    if(isNull(gtType)) {
                        response.setMessage("WARN_ENTER_VALID_GT_TYPE");
                    } else {
                        response.setMessage("WARN_ENTER_VALID_STOCK_ROOM");
                    }
                }
            } else {
                securityDao.deleteObject(request.getSecGrpToGtTypeRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                listRequest.setSecurityGroupList(request.getSecurityGroupList());
                response = this.getSecToGtTypeRelList(listRequest);
            }
        }
        return response;
    }

    public void updateGTMenuItemAccess(AcGtAccess acGtAccess) {
        List<AcMenuItemDTO> menuItemAccessList = securityDAO.getMenuItemAccessList( acGtAccess.getSecurityGroup(), acGtAccess.getBusinessUnit(), "GT", acGtAccess.getAcGtsn());
        List<AcModuleAccess> acModuleAccessList = getDefaultVModuleAccessListFromMenuItemAccessList(menuItemAccessList, acGtAccess.getSecurityGroup(), acGtAccess.getBusinessUnit(), acGtAccess.getAcGtsn());
        securityDao.saveOrUpdateModuleAccess(acModuleAccessList);
    }
    
    public SecGrpToAmTypeRelResponseDTO getSecToAmTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToAmTypeRelResponseDTO response = new SecGrpToAmTypeRelResponseDTO();
        List<SecGrpToAmTypeRelDTO> res = new ArrayList();
        List<GSecToAmType> secGrpToAmTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToAmType.class);

        for(Iterator<GSecToAmType> iterator = secGrpToAmTypes.iterator(); iterator.hasNext(); ){
            SecGrpToAmTypeRelDTO obj = new SecGrpToAmTypeRelDTO();
            GSecToAmType currentRelation = iterator.next();
            BeanUtils.copyProperties(currentRelation, obj);
            AmType amType = auditDAO.getAmTypeHist(currentRelation.getAuditTypeCode(), currentRelation.getOrigBusinessUnit()).get(0);
            if( amType != null ) {
                obj.setAmTypeDesc(amType.getTypeDesc());
                res.add(obj);
            } else {
               iterator.remove(); 
            }
        }
        
        response.setSecurityGrpToAmTypeRelList(res);

        return response;
    }
    
    public SecGrpToAmTypeRelResponseDTO saveUpdateSecToAmTypeRel(SecGrpToAmTypeRelSaveRequestDTO request) throws Exception {
        SecGrpToAmTypeRelResponseDTO response = new SecGrpToAmTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToAmTypeRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                AmType amType = auditDAO.getAmType(request.getSecGrpToAmTypeRelList().get(i).getAuditTypeCode(), 0, businessUnits);
                if (!isNull(amType)) {
                    request.getSecGrpToAmTypeRelList().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    request.getSecGrpToAmTypeRelList().get(i).setOrigBusinessUnit(amType.getBusinessUnit());
                    securityDao.saveOrUpdate(request.getSecGrpToAmTypeRelList().get(i));
                } else {
                    response.setMessage("ENTER_VALID_AM_TYPE");
                }
            } else {
                securityDao.deleteObject(request.getSecGrpToAmTypeRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.getSecToAmTypeRelList(listRequest);
            }
        }
        return response;
    }
    
    public SecGrpToCaTypeRelResponseDTO getSecToCaTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToCaTypeRelResponseDTO response = new SecGrpToCaTypeRelResponseDTO();
        List<SecGrpToCaTypeRelDTO> res = new ArrayList();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GSecToCaType> secGrpToCaTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToCaType.class);

        for(Iterator<GSecToCaType> iterator = secGrpToCaTypes.iterator(); iterator.hasNext(); ){
            SecGrpToCaTypeRelDTO obj = new SecGrpToCaTypeRelDTO();
            GSecToCaType currentRelation = iterator.next();
            BeanUtils.copyProperties(currentRelation, obj);
            CaType caType = caTypeDAO.getCaType(businessUnits, currentRelation.getCaType());
            if( caType != null ) {
                obj.setCaTypeDesc(caType.getTypeDesc());
                res.add(obj);
            } else {
               iterator.remove(); 
            }
        }
        
        response.setSecurityGrpToCaTypeRelList(res);

        return response;
    }

    public SecGrpToCaTypeRelResponseDTO saveUpdateSecToCaTypeRel(SecGrpToCaTypeRelSaveRequestDTO request) throws Exception {
        SecGrpToCaTypeRelResponseDTO response = new SecGrpToCaTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToCaTypeRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                CaType caType = caTypeDAO.getCaType(businessUnits, request.getSecGrpToCaTypeRelList().get(i).getCaType());
                if (!isNull(caType)) {
                    request.getSecGrpToCaTypeRelList().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    request.getSecGrpToCaTypeRelList().get(i).setOrigBusinessUnit(caType.getBusinessUnit());
                    securityDao.saveOrUpdate(request.getSecGrpToCaTypeRelList().get(i));
                } else {
                    response.setMessage("ENTER_VALID_CA_TYPE");
                }
            } else {
                securityDao.deleteObject(request.getSecGrpToCaTypeRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.getSecToCaTypeRelList(listRequest);
            }
        }
        return response;
    }
    
    public SecGrpToChTypeRelResponseDTO getSecToChTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToChTypeRelResponseDTO response = new SecGrpToChTypeRelResponseDTO();
        List<SecGrpToChTypeRelDTO> res = new ArrayList();
        List<GSecToChType> secGrpToChTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToChType.class);

        for(Iterator<GSecToChType> iterator = secGrpToChTypes.iterator(); iterator.hasNext(); ){
            SecGrpToChTypeRelDTO obj = new SecGrpToChTypeRelDTO();
            GSecToChType currentRelation = iterator.next();
            BeanUtils.copyProperties(currentRelation, obj);
            ChType chType = chTypeDAO.getChTypeHistory(currentRelation.getChType(), 
                    Collections.singletonList(currentRelation.getOrigBusinessUnit())).get(0);
            if( chType != null ) {
                obj.setChTypeDesc(chType.getTypeDesc());
                res.add(obj);
            } else {
               iterator.remove(); 
            }
        }
        response.setSecurityGrpToChTypeRelList(res);

        return response;
    }
    
    public SecGrpToChTypeRelResponseDTO saveUpdateSecToChTypeRel(SecGrpToChTypeRelSaveRequestDTO request) throws Exception {
        SecGrpToChTypeRelResponseDTO response = new SecGrpToChTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToChTypeRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                ChType chType = chTypeDAO.getChType(request.getSecGrpToChTypeRelList().get(i).getChType(), 0, businessUnits);
                if (!isNull(chType)) {
                    request.getSecGrpToChTypeRelList().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    request.getSecGrpToChTypeRelList().get(i).setOrigBusinessUnit(chType.getBusinessUnit());
                    securityDao.saveOrUpdate(request.getSecGrpToChTypeRelList().get(i));
                } else {
                    response.setMessage("ENTER_VALID_CH_TYPE");
                }
            } else {
                securityDao.deleteObject(request.getSecGrpToChTypeRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.getSecToChTypeRelList(listRequest);
            }
        }
        return response;
    }
    
    public SecGrpToDmTypeRelResponseDTO getSecToDmTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToDmTypeRelResponseDTO response = new SecGrpToDmTypeRelResponseDTO();
        List<SecGrpToDmTypeRelDTO> res = new ArrayList();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GSecToDmType> secGrpToDmTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToDmType.class);

        for(Iterator<GSecToDmType> iterator = secGrpToDmTypes.iterator(); iterator.hasNext(); ){
            SecGrpToDmTypeRelDTO obj = new SecGrpToDmTypeRelDTO();
            GSecToDmType currentRelation = iterator.next();
            BeanUtils.copyProperties(currentRelation, obj);
            DmType dmType = dmTypeDAO.getDmType(businessUnits, currentRelation.getDmTypeCode());
            if( dmType != null ) {
                obj.setDmTypeDesc(dmType.getTypeDesc());
                res.add(obj);
            } else {
               iterator.remove(); 
            }
        }
        response.setSecurityGrpToDmTypeRelList(res);

        return response;
    }
    
    public SecGrpToDmTypeRelResponseDTO saveUpdateSecToDmTypeRel(SecGrpToDmTypeRelSaveRequestDTO request) throws Exception {
        SecGrpToDmTypeRelResponseDTO response = new SecGrpToDmTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToDmTypeRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                DmType dmType = dmTypeDAO.getDmType(businessUnits, request.getSecGrpToDmTypeRelList().get(i).getDmTypeCode());
                if (!isNull(dmType)) {
                    request.getSecGrpToDmTypeRelList().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    request.getSecGrpToDmTypeRelList().get(i).setOrigBusinessUnit(dmType.getBusinessUnit());
                    securityDao.saveOrUpdate(request.getSecGrpToDmTypeRelList().get(i));
                } else {
                    response.setMessage("ENTER_VALID_DM_TYPE");
                }
            } else {
                securityDao.deleteObject(request.getSecGrpToDmTypeRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.getSecToDmTypeRelList(listRequest);
            }
        }
        return response;
    }
    
    public SecGrpToSprTypeRelResponseDTO getSecToSprTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToSprTypeRelResponseDTO response = new SecGrpToSprTypeRelResponseDTO();
        List<SecGrpToSprTypeRelDTO> res = new ArrayList();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GSecToSprType> secGrpToSprTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToSprType.class);

        for(Iterator<GSecToSprType> iterator = secGrpToSprTypes.iterator(); iterator.hasNext(); ){
            SecGrpToSprTypeRelDTO obj = new SecGrpToSprTypeRelDTO();
            GSecToSprType currentRelation = iterator.next();
            BeanUtils.copyProperties(currentRelation, obj);
            SprType sprType = sprTypeDAO.getSprType(currentRelation.getSprType(), businessUnits);
            if( sprType != null ) {
                obj.setSprTypeDesc(sprType.getTypeDesc());
                res.add(obj);
            } else {
               iterator.remove(); 
            }
        }
        
        response.setSecurityGrpToSprTypeRelList(res);

        return response;
    }
    
    public SecGrpToSprTypeRelResponseDTO saveUpdateSecToSprTypeRel(SecGrpToSprTypeRelSaveRequestDTO request) throws Exception {
        SecGrpToSprTypeRelResponseDTO response = new SecGrpToSprTypeRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToSprTypeRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                SprType SprType = sprTypeDAO.getSprType(request.getSecGrpToSprTypeRelList().get(i).getSprType(),businessUnits);
                if (!isNull(SprType)) {
                    request.getSecGrpToSprTypeRelList().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    securityDao.saveOrUpdate(request.getSecGrpToSprTypeRelList().get(i));
                } else {
                    response.setMessage("ENTER_VALID_SPR_TYPE");
}
            } else {
                securityDao.deleteObject(request.getSecGrpToSprTypeRelList().get(i));
            }  
            if(StringHelper.isNullorEmpty(response.getMessage())) {
                SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
                listRequest.setSecurityGroup(request.getSecurityGroup());
                listRequest.setBusinessUnit(request.getBusinessUnit());
                response = this.getSecToSprTypeRelList(listRequest);
            }
        }
        return response;
    }
    
    public SecGrpToDispCdRelResponseDTO getSecToDispCdRelList(SecGrpRelListRequestDTO request) {
        SecGrpToDispCdRelResponseDTO response = new SecGrpToDispCdRelResponseDTO();
        List<GSecToDisCdRel> secGrpToDispCds = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToDisCdRel.class);
        List<SecGrpToDispCdRelDTO> res = filterSecurityGroupToDispCodeRel(secGrpToDispCds);
        response.setSecurityGrpToDispCdRelList(res);

        return response;
    }
    
    public SecGrpToDispCdRelResponseDTO saveUpdateSecToDispCdRel(SecGrpToDispCdRelSaveRequestDTO request) throws Exception {
        SecGrpToDispCdRelResponseDTO response = new SecGrpToDispCdRelResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (int i = 0; i < request.getSecGrpToDispCdRelList().size(); i++) {
            if(!request.isIsDeleting()) {
                GDispCodes gDispCodes = dispositionCodesDAO.getDisposition(request.getSecGrpToDispCdRelList().get(i).getDisCode(), businessUnits);
                if (!isNull(gDispCodes)) {
                    request.getSecGrpToDispCdRelList().get(i).setDateModified(dateUtils.getCurrentUTCDate());
                    request.getSecGrpToDispCdRelList().get(i).setOrigBusinessUnit(gDispCodes.getBusinessUnit());
                    securityDao.saveOrUpdate(request.getSecGrpToDispCdRelList().get(i));
                } else {
                    response.setMessage("ENTER_VALID_DISP_CD");
                }
            } else {
                securityDao.deleteObject(request.getSecGrpToDispCdRelList().get(i));
            }
        }
        if(StringHelper.isNullorEmpty(response.getMessage())) {
            SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
            listRequest.setSecurityGroup(request.getSecurityGroup());
            listRequest.setBusinessUnit(request.getBusinessUnit());
            response = this.getSecToDispCdRelList(listRequest);
        }
        return response;
    }

    public SecGrpToApqTypeRelResponseDTO saveUpdateSecToApqTypeRel(SecGrpToApqTypeRelSaveRequestDTO request) {
        Date now = dateUtils.getCurrentUTCDate();
        SecGrpToApqTypeRelResponseDTO response = new SecGrpToApqTypeRelResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (GSecToApqType gSecToApqType : request.getSecGrpToApqTypeRelList()) {
            if (!request.isIsDeleting()) {
                ApqType apqType = apqTypeDAO.getApqType(gSecToApqType.getApqType(), businessUnitList);
                if (!isNull(apqType)) {
                    gSecToApqType.setDateModified(now);
                    gSecToApqType.setWhoModified(this.userInfo.getLoginId());
                    gSecToApqType.setOrigBusinessUnit(apqType.getBusinessUnit());
                    securityDao.saveOrUpdate(gSecToApqType);
                } else {
                    response.setMessage("ENTER_VALID_APQ_TYPE");
                }
            } else {
                securityDao.deleteObject(gSecToApqType);
            }
        }
        if (StringHelper.isNullorEmpty(response.getMessage())) {
            SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
            listRequest.setSecurityGroup(request.getSecurityGroup());
            listRequest.setBusinessUnit(request.getBusinessUnit());
            response = this.getSecToApqTypeRelList(listRequest);
        }
        return response;
    }

    public SecGrpToApqTypeRelResponseDTO getSecToApqTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToApqTypeRelResponseDTO response = new SecGrpToApqTypeRelResponseDTO();
        List<SecGrpToApqTypeRelDTO> res = new ArrayList();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GSecToApqType> secGrpToApqTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToApqType.class);
        for (GSecToApqType gSecToApqType : secGrpToApqTypes) {
            SecGrpToApqTypeRelDTO obj = new SecGrpToApqTypeRelDTO();
            ApqType apqType = apqType = apqTypeDAO.getApqType(gSecToApqType.getApqType(), businessUnitList);
            BeanUtils.copyProperties(gSecToApqType, obj);
            if (!isNull(apqType)) {
                obj.setApqTypeDesc(apqType.getTypeDesc());
                res.add(obj);
            }
        }
        response.setSecurityGrpToApqTypeRelList(res);
        return response;
    }

    public SecGrpToRskTypeRelResponseDTO getSecToRskTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToRskTypeRelResponseDTO response = new SecGrpToRskTypeRelResponseDTO();
        List<SecGrpToRskTypeRelDTO> res = new ArrayList();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GSecToRskType> secGrpToRskTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToRskType.class);
        for (GSecToRskType gSecToRskType : secGrpToRskTypes) {
            SecGrpToRskTypeRelDTO obj = new SecGrpToRskTypeRelDTO();
            RskType rskType = rskType = rskTypeDAO.getRskType(gSecToRskType.getRskType(), businessUnitList);
            BeanUtils.copyProperties(gSecToRskType, obj);
            if (!isNull(rskType)) {
                obj.setRskTypeDesc(rskType.getTypeDesc());
                res.add(obj);
            }
        }
        response.setSecurityGrpToRskTypeRelList(res);
        return response;
    }

    public SecGrpToRskTypeRelResponseDTO saveUpdateSecToRskTypeRel(SecGrpToRskTypeRelSaveRequestDTO request) {
        Date now = dateUtils.getCurrentUTCDate();
        SecGrpToRskTypeRelResponseDTO response = new SecGrpToRskTypeRelResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (GSecToRskType gSecToRskType : request.getSecGrpToRskTypeRelList()) {
            if (!request.isIsDeleting()) {
                RskType rskType = rskTypeDAO.getRskType(gSecToRskType.getRskType(), businessUnitList);
                if (!isNull(rskType)) {
                    gSecToRskType.setDateModified(now);
                    gSecToRskType.setWhoModified(this.userInfo.getLoginId());
                    gSecToRskType.setOrigBusinessUnit(rskType.getBusinessUnit());
                    securityDao.saveOrUpdate(gSecToRskType);
                } else {
                    response.setMessage("ENTER_VALID_RSK_TYPE");
                }
            } else {
                securityDao.deleteObject(gSecToRskType);
            }
        }
        if (StringHelper.isNullorEmpty(response.getMessage())) {
            SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
            listRequest.setSecurityGroup(request.getSecurityGroup());
            listRequest.setBusinessUnit(request.getBusinessUnit());
            response = this.getSecToRskTypeRelList(listRequest);
        }
        return response;
    }

    public SecGrpToCmTypeRelResponseDTO getSecToCmTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToCmTypeRelResponseDTO response = new SecGrpToCmTypeRelResponseDTO();
        List<SecGrpToCmTypeRelDTO> res = new ArrayList();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GSecToCmType> secGrpToCmTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToCmType.class);
        for (GSecToCmType gSecToCmType : secGrpToCmTypes) {
            SecGrpToCmTypeRelDTO obj = new SecGrpToCmTypeRelDTO();
            CmType cmType = cmTypeDAO.getCmType(gSecToCmType.getCmType(), businessUnitList);
            BeanUtils.copyProperties(gSecToCmType, obj);
            if (!isNull(cmType)) {
                obj.setCmTypeDesc(cmType.getTypeDesc());
                res.add(obj);
            }
        }
        response.setSecurityGrpToCmTypeRelList(res);
        return response;
    }

    public SecGrpToCmTypeRelResponseDTO saveUpdateSecToCmTypeRel(SecGrpToCmTypeRelSaveRequestDTO request) {
        Date now = dateUtils.getCurrentUTCDate();
        SecGrpToCmTypeRelResponseDTO response = new SecGrpToCmTypeRelResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (GSecToCmType gSecToCmType : request.getSecGrpToCmTypeRelList()) {
            if (!request.isIsDeleting()) {
                CmType cmType = cmTypeDAO.getCmType(gSecToCmType.getCmType(), businessUnitList);
                if (!isNull(cmType)) {
                    gSecToCmType.setDateModified(now);
                    gSecToCmType.setWhoModified(this.userInfo.getLoginId());
                    gSecToCmType.setOrigBusinessUnit(cmType.getBusinessUnit());
                    securityDao.saveOrUpdate(gSecToCmType);
                } else {
                    response.setMessage("ENTER_VALID_CM_TYPE");
                }
            } else {
                securityDao.deleteObject(gSecToCmType);
            }
        }
        if (StringHelper.isNullorEmpty(response.getMessage())) {
            SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
            listRequest.setSecurityGroup(request.getSecurityGroup());
            listRequest.setBusinessUnit(request.getBusinessUnit());
            response = this.getSecToCmTypeRelList(listRequest);
        }
        return response;
    }

    public SecGrpToFmeTypeRelResponseDTO saveUpdateSecToFmeTypeRel(SecGrpToFmeTypeRelSaveRequestDTO request) {
        Date now = dateUtils.getCurrentUTCDate();
        SecGrpToFmeTypeRelResponseDTO response = new SecGrpToFmeTypeRelResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        for (GSecToFmeType gSecToFmeType : request.getSecGrpToFmeTypeRelList()) {
            if (!request.isIsDeleting()) {
                FmeType fmeType = fmeTypeDAO.getFmeType(gSecToFmeType.getFmeType(), businessUnitList);
                if (!isNull(fmeType)) {
                    gSecToFmeType.setDateModified(now);
                    gSecToFmeType.setWhoModified(this.userInfo.getLoginId());
                    gSecToFmeType.setOrigBusinessUnit(fmeType.getBusinessUnit());
                    securityDao.saveOrUpdate(gSecToFmeType);
                } else {
                    response.setMessage("ENTER_VALID_FME_TYPE");
                }
            } else {
                securityDao.deleteObject(gSecToFmeType);
            }
        }
        if (StringHelper.isNullorEmpty(response.getMessage())) {
            SecGrpRelListRequestDTO listRequest = new SecGrpRelListRequestDTO();
            listRequest.setSecurityGroup(request.getSecurityGroup());
            listRequest.setBusinessUnit(request.getBusinessUnit());
            response = this.getSecToFmeTypeRelList(listRequest);
        }
        return response;
    }

    public SecGrpToFmeTypeRelResponseDTO getSecToFmeTypeRelList(SecGrpRelListRequestDTO request) {
        SecGrpToFmeTypeRelResponseDTO response = new SecGrpToFmeTypeRelResponseDTO();
        List<SecGrpToFmeTypeRelDTO> res = new ArrayList();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GSecToFmeType> secGrpToFmeTypes = securityDao.getSecGrpRelList(request.getSecurityGroup(), request.getBusinessUnit(), GSecToFmeType.class);
        for (GSecToFmeType gSecToFmeType : secGrpToFmeTypes) {
            SecGrpToFmeTypeRelDTO obj = new SecGrpToFmeTypeRelDTO();
            FmeType fmeType = fmeType = fmeTypeDAO.getFmeType(gSecToFmeType.getFmeType(), businessUnitList);
            BeanUtils.copyProperties(gSecToFmeType, obj);
            if (!isNull(fmeType)) {
                obj.setFmeTypeDesc(fmeType.getTypeDesc());
                res.add(obj);
            }
        }
        response.setSecurityGrpToFmeTypeRelList(res);
        return response;
    }

    public List<SecGrpToDispCdRelDTO> filterSecurityGroupToDispCodeRel(List<GSecToDisCdRel> secGrpToDispCds) {
        List<SecGrpToDispCdRelDTO> secGrpToDisCdRels = new ArrayList<>();
        for (GSecToDisCdRel currentRelation : secGrpToDispCds) {
            SecGrpToDispCdRelDTO obj = new SecGrpToDispCdRelDTO();
            BeanUtils.copyProperties(currentRelation, obj);
            GDispCodes gDispCodes = nonconformanceGeneralDAO.getDispCode(Collections.singletonList(currentRelation.getOrigBusinessUnit()), currentRelation.getDisCode());
            if (gDispCodes != null) {
                obj.setDispCdDesc(gDispCodes.getDisLongDesc());
                secGrpToDisCdRels.add(obj);
            }
        }
        return secGrpToDisCdRels;
    }
}
